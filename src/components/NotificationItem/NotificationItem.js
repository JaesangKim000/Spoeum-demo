import React from 'react'
import styles from './NotificationItem.module.scss'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const NotificationItem = ({ data, onDisabledChange }) => {
	const API_BASE_URL = process.env.REACT_APP_API_ENDPOINT
	const navigate = useNavigate()
	const [processedData, setProcessedData] = useState(data)

	const saveOfferIdInSessionStorage = (offerId) => {
		sessionStorage.setItem('suggestManagementTargetOfferId', offerId)
	}

	const renewIsVisited = async (offerId) => {
		try {
			const response = await axios.patch(`${API_BASE_URL}/contract/${offerId}/visit`, {
				headers: {
					'Content-Type': 'application/json',
				},
			})
		} catch {
			console.error('isVisited 갱신에 실패하였습니다.')
		}
	}

	// useEffect(() => {
	// 	console.log('data:', data)
	// }, [data])

	useEffect(() => {
		console.log('processedData:', processedData)
	}, [processedData])

	const autoReadNotification = async () => {
		try {
			const response = await axios.post(
				`${API_BASE_URL}/notifications/${processedData.id}/read`,
				{},
				{
					headers: {
						Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
					},
				},
			)
			console.log('response:', response)
		} catch {
			console.error('알림 읽음 처리에 실패하였습니다.')
		}
	}

	const handleDetailNavigation = () => {
		// 제안관리
		if (data.type === 'offer_management') {
			renewIsVisited(processedData.related_id)
			saveOfferIdInSessionStorage(processedData.related_id)
			autoReadNotification()
			navigate('/test/SuggestManagementDetailView')
		}
	}

	useEffect(() => {
		const processNotification = async () => {
			// 제안관리 처리
			if (data.type === 'offer_management') {
				try {
					const response = await axios.get(
						`${API_BASE_URL}/contract/offer/${data.related_id}`,
					)
					// console.log('response test:', response.data)
					// 알림은 읽지 않았지만 이미 방문했던 제안서의 경우 더 이상 클릭할 수 없도록 처리 + 자동 알림 읽음 처리
					if (response.data?.offer?.is_visited) {
						// console.log(
						// 	'response.data.offer.is_visited:',
						// 	response.data.offer.is_visited,
						// )
						const processedData = {
							...data,
							disabled: true,
						}
						setProcessedData(processedData)
						// 부모 컴포넌트에 disabled 상태 변경 알림
						if (onDisabledChange) {
							onDisabledChange(data.id, true)
						}
						autoReadNotification()
					}
					// 제안이 도착했지만 이미 협상상태가 지난 제안 or 제안서가 계약으로 넘어갔거나 취소된 경우 더 이상 클릭할 수 없도록 처리 + 자동 알림 읽음 처리
					else if (
						processedData?.title?.includes('제안이 도착') &&
						!(
							response.data?.offer?.contract_status === 'PRE' ||
							response.data?.offer?.contract_status === 'PROCEEDING'
						)
					) {
						const processedData = {
							...data,
							disabled: true,
						}
						setProcessedData(processedData)
						// 부모 컴포넌트에 disabled 상태 변경 알림
						if (onDisabledChange) {
							onDisabledChange(data.id, true)
						}
						autoReadNotification()
					}
				} catch {
					console.error('offer 정보 조회에 실패하였습니다.')
				}
			}
			// setData(processedData)
		}
		processNotification()
	}, [])

	// useEffect(() => {
	// 	console.log('processedData:', processedData)
	// }, [processedData])

	return (
		<div
			className={`${styles.notificationItemContainer} ${
				processedData?.disabled ? styles.disabled : ''
			}`}>
			<div className={styles.notificationItemHeader}>{processedData.title}</div>
			<div className={styles.notificationItemContentLayer}>
				<div
					className={`${styles.notificationContentDetail} ${
						processedData?.disabled ? styles.disabled : ''
					}`}>
					{processedData.content}
				</div>
				<span className={styles.navigation} onClick={handleDetailNavigation}>
					자세히보기
				</span>
			</div>
		</div>
	)
}

export default NotificationItem
