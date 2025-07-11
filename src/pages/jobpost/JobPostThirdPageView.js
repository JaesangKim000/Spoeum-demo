import React from 'react'
import styles from './JobPostThirdPageView.module.scss'
import { useState, useEffect } from 'react'
import { useAuthStatus } from '../../utils'
import axios from 'axios'

const JobPostThirdPageView = () => {
	const [authStatus] = useAuthStatus()
	const [userAssociation, setUserAssociation] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	useEffect(() => {
		const fetchData = async () => {
			// 인증 상태가 로드되었고 사용자가 인증된 경우에만 요청
			if (authStatus.state === 'loaded' && authStatus.isAuthentication && authStatus.user) {
				const userId = authStatus.user.id

				if (userId) {
					setLoading(true)
					setError(null)

					try {
						// API 엔드포인트는 실제 백엔드 구조에 맞게 수정하세요
						const response = await axios.get(
							`${process.env.REACT_APP_API_ENDPOINT}/users/player/email?userId=${userId}`,
						)

						setUserAssociation(response.data.playerType)
					} catch (err) {
						console.error('데이터 가져오기 실패:', err)
						console.error(
							'에러 메시지:',
							err.message || '데이터를 가져오는데 실패했습니다.',
						)
					} finally {
						setLoading(false)
					}
				}
			} else if (authStatus.state === 'loaded' && !authStatus.isAuthentication) {
				console.log('사용자가 로그인되지 않았습니다.')
			}
		}

		fetchData()
	}, [authStatus])

	return (
		<div className={styles.jobPostThirdPageContainer}>
			<div className={styles.title}>공고 작성</div>
			<div className={styles.progressBar}></div>
			<div className={styles.tourInformationDisplayWrapper}>
				<span className={styles.tourInformationDisplayWrapperTitle}>
					계약 기간 및 대회정보를 확인해주세요
				</span>
				<div className={styles.tourInformationContainer}>
					{authStatus.state === 'loaded' && authStatus.isAuthentication && (
						<>
							{userAssociation && (
								<div className={styles.userAssociation}>{userAssociation}</div>
							)}
						</>
					)}
				</div>
			</div>
		</div>
	)
}
export default JobPostThirdPageView
