import React, { useState, useEffect, useMemo, useCallback } from 'react'
import axios from 'axios'
import styles from './SuggestManagementDetailView.module.scss'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import OfferModal from './OfferModal'
import { useRef } from 'react'
import RefuseModal from './RefuseModal'
import { useAuthStatus } from '../../utils'
import { ArrowsRightLeftIcon } from '@heroicons/react/24/solid'
import HistoryModal from './HistoryModal'

export const SuggestManagementDetailView = React.memo(() => {
	const [suggestManagementDetail, setSuggestManagementDetail] = useState(null)
	const [itemStatus, setItemStatus] = useState(null)
	const [isFavorite, setIsFavorite] = useState(false)
	const [profileDetail, setProfileDetail] = useState('') // 추가
	const [offerModalOpen, setOfferModalOpen] = useState(false)
	const navigate = useNavigate()
	const [tabStatus, setTabStatus] = useState('offerContract')
	const [category, setCategory] = useState([])
	const [contractStartDate, setContractStartDate] = useState(null)
	const [contractEndDate, setContractEndDate] = useState(null)
	const [isOverseasTourIncluded, setIsOverseasTourIncluded] = useState(false)
	const [domesticOverseasSwapContent, setDomesticOverseasSwapContent] = useState(true)
	const [refuseModalOpen, setRefuseModalOpen] = useState(false)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [authStatus] = useAuthStatus()
	const [whichToLook, setWhichToLook] = useState(null)
	const [offerHistory, setOfferHistory] = useState(null)
	const [isFirstOffer, setIsFirstOffer] = useState(false)
	const [latestRenegotiation, setLatestRenegotiation] = useState(null)
	const [haveToIndicateChanges, setHaveToIndicateChanges] = useState(false)
	const offerModalRef = useRef(null)
	const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false)
	const [isHistoryModalDragging, setIsHistoryModalDragging] = useState(false)
	const [historyModalDragOffset, setHistoryModalDragOffset] = useState({ x: 0, y: 0 })
	const [historyModalPosition, setHistoryModalPosition] = useState({ x: 0, y: 0 })
	const [historyModalHasBeenDragged, setHistoryModalHasBeenDragged] = useState(false)

	// ESC 키로 모달 닫기
	const handleKeyDown = useCallback(
		(e) => {
			if (e.key === 'Escape') {
				if (isHistoryModalOpen) {
					setIsHistoryModalOpen(false)
				}
				if (offerModalOpen) {
					setOfferModalOpen(false)
				}
			}
		},
		[isHistoryModalOpen, offerModalOpen],
	)

	console.log(suggestManagementDetail)

	// 투어 데이터에서 해외 투어 포함 여부 계산을 useMemo로 최적화
	const overseasTourIncluded = useMemo(() => {
		if (!suggestManagementDetail?.tour?.length) return false
		return suggestManagementDetail.tour.some(
			(tour) => tour.tour.region === 'INTERNATIONAL' || tour.tour.region === 'BOTH',
		)
	}, [suggestManagementDetail?.tour])

	// 투어 카테고리 계산을 useMemo로 최적화
	const tourCategories = useMemo(() => {
		if (!suggestManagementDetail?.tour?.length) return []
		const types = [
			...new Set(suggestManagementDetail.tour.map((tour) => tour.tour.tourCategory)),
		]
		return types
	}, [suggestManagementDetail?.tour])

	// 계약 기간 계산을 useMemo로 최적화
	const contractPeriods = useMemo(() => {
		if (!suggestManagementDetail?.tour?.length) return { startDate: null, endDate: null }

		const earliestStartDate = suggestManagementDetail.tour.reduce((earliest, tour) => {
			return tour.tour.started_at < earliest ? tour.tour.started_at : earliest
		}, suggestManagementDetail.tour[0].tour.started_at)

		const latestEndDate = suggestManagementDetail.tour.reduce((latest, tour) => {
			return tour.tour.ended_at > latest ? tour.tour.ended_at : latest
		}, suggestManagementDetail.tour[0].tour.ended_at)

		return { startDate: earliestStartDate, endDate: latestEndDate }
	}, [suggestManagementDetail?.tour])

	// 프로필 상세 정보 계산을 useMemo로 최적화 (async 제거하고 useEffect로 처리)
	const profileDetailInfo = useMemo(() => {
		let whichToLook
		if (authStatus?.user?.id === suggestManagementDetail?.user?.id) {
			whichToLook = suggestManagementDetail?.targetUser
		} else {
			whichToLook = suggestManagementDetail?.user
		}

		if (!whichToLook) return ''
		setWhichToLook(whichToLook)

		let profileDetail = ''
		const name = whichToLook.name
		profileDetail += ` / ${name}`

		return profileDetail
	}, [suggestManagementDetail?.user, authStatus?.user?.id])

	// 프로필 상세 정보를 위한 별도 useEffect
	useEffect(() => {
		const determineProfileDetail = async () => {
			let whichToLook
			if (authStatus?.user?.id === suggestManagementDetail?.user?.id) {
				whichToLook = suggestManagementDetail?.targetUser
			} else {
				//받는 제안
				whichToLook = suggestManagementDetail?.user
				// 제안을 받은 사람만 변경사항을 확인해야 함 (보낸 사람은 확인할 필요 없음)
				if (
					!isFirstOffer &&
					authStatus?.user?.id === suggestManagementDetail?.offer?.target_user_id
				) {
					setHaveToIndicateChanges(true)
					console.log('haveToIndicateChanges:', haveToIndicateChanges)
				}
			}

			if (!whichToLook) return

			let profileDetail = profileDetailInfo
			console.log('profileDetail:', profileDetail)
			let tourCaddieInfo = null
			let careerYear = null

			if (whichToLook.user_type === 'tourCaddie') {
				try {
					const all_tourCaddieInfo = await axios.get(`${API_ENDPOINT}/users/tourcaddie`)
					tourCaddieInfo = all_tourCaddieInfo.data.find(
						(tourCaddie) => tourCaddie.id === whichToLook.id,
					)
					profileDetail = '투어' + profileDetail

					if (tourCaddieInfo?.user_tour_caddie?.career_level === 'OVER_TEN') {
						careerYear = '10년 이상'
					} else if (tourCaddieInfo?.user_tour_caddie?.career_level === 'ONE_TO_THREE') {
						careerYear = '1년 ~ 3년차'
					} else if (tourCaddieInfo?.user_tour_caddie?.career_level === 'FOUR_TO_SIX') {
						careerYear = '4년 ~ 6년차'
					} else if (tourCaddieInfo?.user_tour_caddie?.career_level === 'SEVEN_TO_TEN') {
						careerYear = '7년 ~ 10년차'
					} else if (tourCaddieInfo?.user_tour_caddie?.career_level === 'NEWBIE') {
						careerYear = '신입'
					}
					if (careerYear) profileDetail += ` / ${careerYear}`
					const association = tourCaddieInfo?.user_tour_caddie?.agency_name
					if (association) profileDetail += ` / ${association}`
				} catch (error) {
					console.log('error:', error)
				}
			} else {
				profileDetail = '프로' + profileDetail
				console.log('profileDetail2:', profileDetail)
			}

			setProfileDetail(profileDetail)
		}

		determineProfileDetail()
	}, [
		suggestManagementDetail?.user,
		API_ENDPOINT,
		profileDetailInfo,
		isFirstOffer,
		latestRenegotiation,
	])

	// 아이템 상태 계산을 useMemo로 최적화
	const currentItemStatus = useMemo(() => {
		if (!suggestManagementDetail?.offer?.contract_status) return null

		const statusMap = {
			PRE: '대기중',
			PROCEEDING: '협상중',
			REJECT: '거절한 제안',
			REJECTED: '거절된 제안',
			OUTDATED: '기간만료',
		}

		return statusMap[suggestManagementDetail.offer.contract_status] || null
	}, [suggestManagementDetail?.offer?.contract_status])

	// 메인 데이터 fetch를 useCallback으로 최적화
	const fetchSuggestManagementDetail = useCallback(async () => {
		try {
			const offerId = sessionStorage.getItem('suggestManagementTargetOfferId')
			const response = await axios.get(`${API_ENDPOINT}/contract/offer/${offerId}`)
			console.log('response:', response.data)
			setSuggestManagementDetail(response.data)

			const responseForOfferHistory = await axios.get(
				`${API_ENDPOINT}/contract/offer/${offerId}/history`,
			)

			setOfferHistory(responseForOfferHistory.data)
			setIsFirstOffer(responseForOfferHistory.data.length === 1)
			if (responseForOfferHistory.data.length > 1) {
				responseForOfferHistory.data.sort(
					(a, b) => new Date(b.createdAt) - new Date(a.createdAt),
				)
			}
			console.log('offerHistory:', responseForOfferHistory.data)
			setLatestRenegotiation(responseForOfferHistory.data[0])
			console.log('latestRenegotiation:', latestRenegotiation)
		} catch (error) {
			console.error('제안 관리 상세 정보 가져오기 실패:', error)
		}
	}, [API_ENDPOINT])

	// 초기 데이터 로드
	useEffect(() => {
		fetchSuggestManagementDetail()
	}, [fetchSuggestManagementDetail])

	// ESC 키 이벤트 리스너 추가
	useEffect(() => {
		document.addEventListener('keydown', handleKeyDown)
		return () => {
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [handleKeyDown])

	// 계산된 값들을 상태에 반영
	useEffect(() => {
		setIsOverseasTourIncluded(overseasTourIncluded)
	}, [overseasTourIncluded])

	useEffect(() => {
		setCategory(tourCategories)
	}, [tourCategories])

	useEffect(() => {
		setContractStartDate(contractPeriods.startDate)
		setContractEndDate(contractPeriods.endDate)
	}, [contractPeriods])

	// 이 useEffect는 제거됨 - profileDetailInfo는 이제 동기적으로 처리됨

	useEffect(() => {
		setItemStatus(currentItemStatus)
	}, [currentItemStatus])

	// 디버깅용 로그 제거 (성능 최적화)
	// useEffect(() => {
	// 	console.log('suggestManagementDetail:', suggestManagementDetail)
	// }, [suggestManagementDetail])

	const modalRef = useRef(null)
	const historyModalRef = useRef(null)
	const [isDragging, setIsDragging] = useState(false)
	const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
	const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
	const [hasBeenDragged, setHasBeenDragged] = useState(false)

	// 마우스 이벤트 핸들러들을 useCallback으로 최적화
	const handleMouseDown = useCallback((e) => {
		if (offerModalRef.current) {
			const rect = offerModalRef.current.getBoundingClientRect()
			setDragOffset({
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
			})
			setIsDragging(true)
		}
	}, [])

	const handleHistoryModalMouseDown = useCallback((e) => {
		if (historyModalRef.current) {
			const rect = historyModalRef.current.getBoundingClientRect()
			setHistoryModalDragOffset({
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
			})
			setIsHistoryModalDragging(true)
		}
	}, [])

	const handleMouseMove = useCallback(
		(e) => {
			if (isDragging && offerModalRef.current) {
				const newX = e.clientX - dragOffset.x
				const newY = e.clientY - dragOffset.y

				// 화면 경계 체크
				const maxX = window.innerWidth - offerModalRef.current.offsetWidth
				const maxY = window.innerHeight - offerModalRef.current.offsetHeight

				const clampedX = Math.max(0, Math.min(newX, maxX))
				const clampedY = Math.max(0, Math.min(newY, maxY))

				offerModalRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`

				// 위치 업데이트
				setModalPosition({ x: clampedX, y: clampedY })
				setHasBeenDragged(true)
			}
		},
		[isDragging, dragOffset],
	)

	const handleHistoryModalMouseMove = useCallback(
		(e) => {
			if (isHistoryModalDragging && historyModalRef.current) {
				const newX = e.clientX - historyModalDragOffset.x
				const newY = e.clientY - historyModalDragOffset.y

				// 화면 경계 체크
				const maxX = window.innerWidth - historyModalRef.current.offsetWidth
				const maxY = window.innerHeight - historyModalRef.current.offsetHeight

				const clampedX = Math.max(0, Math.min(newX, maxX))
				const clampedY = Math.max(0, Math.min(newY, maxY))

				historyModalRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`

				// 위치 업데이트
				setHistoryModalPosition({ x: clampedX, y: clampedY })
				setHistoryModalHasBeenDragged(true)
			}
		},
		[isHistoryModalDragging, historyModalDragOffset],
	)

	const handleMouseUp = useCallback(() => {
		setIsDragging(false)
		setIsHistoryModalDragging(false)
	}, [])

	useEffect(() => {
		if (isDragging || isHistoryModalDragging) {
			document.addEventListener(
				'mousemove',
				isDragging ? handleMouseMove : handleHistoryModalMouseMove,
			)
			document.addEventListener('mouseup', handleMouseUp)
			return () => {
				document.removeEventListener(
					'mousemove',
					isDragging ? handleMouseMove : handleHistoryModalMouseMove,
				)
				document.removeEventListener('mouseup', handleMouseUp)
			}
		}
	}, [isDragging, isHistoryModalDragging, dragOffset, historyModalDragOffset])

	// 모달이 열릴 때 위치 설정
	useEffect(() => {
		if (offerModalOpen && offerModalRef.current) {
			let targetX, targetY

			if (hasBeenDragged) {
				// 이전에 드래그한 위치가 있으면 그 위치 사용
				targetX = modalPosition.x
				targetY = modalPosition.y
			} else {
				// 처음 열리는 경우 화면 중앙에 위치
				const modalWidth = 360
				const modalHeight = 640
				targetX = (window.innerWidth - modalWidth) / 2
				targetY = (window.innerHeight - modalHeight) / 2
			}

			offerModalRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
		}
	}, [offerModalOpen, hasBeenDragged, modalPosition])

	// 히스토리 모달이 열릴 때 위치 설정
	useEffect(() => {
		if (isHistoryModalOpen && historyModalRef.current) {
			let targetX, targetY

			if (historyModalHasBeenDragged) {
				// 이전에 드래그한 위치가 있으면 그 위치 사용
				targetX = historyModalPosition.x
				targetY = historyModalPosition.y
			} else {
				// 처음 열리는 경우 왼쪽 30%, 위쪽 50% 위치
				const modalWidth = 400
				const modalHeight = 500
				targetX = window.innerWidth * 0.3 - modalWidth / 2
				targetY = window.innerHeight * 0.5 - modalHeight / 2
			}

			historyModalRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
		}
	}, [isHistoryModalOpen, historyModalHasBeenDragged, historyModalPosition])

	// 페이지를 벗어날 때 모달 위치 초기화
	useEffect(() => {
		return () => {
			setHasBeenDragged(false)
			setModalPosition({ x: 0, y: 0 })
			setHistoryModalHasBeenDragged(false)
			setHistoryModalPosition({ x: 0, y: 0 })
		}
	}, [])

	// 유틸리티 함수들을 useCallback으로 최적화
	const formatYear = useCallback((dateString) => {
		if (!dateString) return ''
		// YYYY-MM-DD 형식에서 YYYY를 YY로 변환 (앞 두 글자 제거)
		return dateString.replace(/^\d{2}(\d{2}-)/, '$1')
	}, [])

	const formatNumber = useCallback((num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}, [])

	const sortTourByDate = (tour) => {
		if (!tour || !Array.isArray(tour)) {
			return []
		}
		return tour.sort((a, b) => {
			const startDateA = new Date(a.tour.started_at)
			const startDateB = new Date(b.tour.started_at)

			// 시작 날짜가 다르면 시작 날짜로 정렬 (빠른 순)
			if (startDateA.getTime() !== startDateB.getTime()) {
				return startDateA - startDateB
			}

			// 시작 날짜가 같으면 끝나는 날짜로 정렬 (빨리 끝나는 순)
			const endDateA = new Date(a.tour.ended_at)
			const endDateB = new Date(b.tour.ended_at)
			return endDateA - endDateB
		})
	}

	const sortIncentiveSettings = useCallback((incentiveSettings) => {
		if (!incentiveSettings || !Array.isArray(incentiveSettings)) {
			return []
		}

		const sorted = incentiveSettings.sort((a, b) => {
			// startRank가 null이나 undefined인 경우 처리
			const aRank = a.startRank || 999
			const bRank = b.startRank || 999
			return aRank - bRank
		})

		return sorted
	}, [])

	useEffect(() => {
		console.log('authStatus:', authStatus)
	}, [authStatus])

	const handleCaddieAccept = async () => {
		try {
			const response = await axios.post(
				`${API_ENDPOINT}/contract/offer/accept/${suggestManagementDetail.offer.id}`,
				{},
				{
					headers: {
						Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
					},
				},
			)
			console.log('response:', response.data)
			if (response.status >= 200 && response.status < 300) {
				console.log('제안 수락 성공')
				navigate(-1)
			} else {
				console.log('제안 수락 실패')
			}
		} catch (error) {
			console.error('제안 수락 실패:', error)
		}
	}

	const handleRefuse = async () => {
		console.log('handleRefuse')
		try {
			const response = await axios.patch(
				`${API_ENDPOINT}/contract/offer/update/${suggestManagementDetail.offer.id}/REJECT`,
				{},
				{
					headers: {
						Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
					},
				},
			)
			console.log('response:', response.data)

			// API 호출 성공 후 서버에서 최신 데이터를 다시 가져옴
			await fetchSuggestManagementDetail()
		} catch (error) {
			console.error('제안 거절 실패:', error)
		}
		setRefuseModalOpen(false)
	}

	// displayIcon 렌더링을 useMemo로 최적화
	const displayIconContent = useMemo(() => {
		if (!suggestManagementDetail) return null

		return (
			<>
				{suggestManagementDetail?.offer?.contract_type === 'single' && (
					<div className={styles.displayIcon}>단기 계약(1경기)</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'long_term' && (
					<div className={styles.displayIcon}>
						장기 계약({suggestManagementDetail.tour.length}경기)
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'year_first_half' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(상반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'year_second_half' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(하반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'both' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(상반기/하반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.domesticContract !== null && (
					<React.Fragment>
						<div className={styles.displayIcon}>
							{suggestManagementDetail?.domesticContract.payrollCycles ===
							'weekly' ? (
								<div>주급</div>
							) : (
								<div>일시불제</div>
							)}
						</div>
						<div className={styles.displayIcon}>
							{suggestManagementDetail?.domesticContract.weeklySalaryCutThrough.toLocaleString() +
								' 원'}
						</div>
					</React.Fragment>
				)}
				{suggestManagementDetail?.domesticContract === null &&
					suggestManagementDetail?.overseasContract !== null && (
						<React.Fragment>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.overseasContract.payrollCycles ===
								'weekly' ? (
									<div>주급</div>
								) : (
									<div>일시불제</div>
								)}
							</div>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.overseasContract.weeklySalaryCutThrough.toLocaleString() +
									' 원'}
							</div>
						</React.Fragment>
					)}
				{suggestManagementDetail?.domesticContract === null &&
					suggestManagementDetail?.overseasContract === null && (
						<React.Fragment>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.termContract.payrollCycles ===
								'weekly' ? (
									<div>주급</div>
								) : (
									<div>일시불제</div>
								)}
							</div>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.termContract.salaryAmountForPeriod.toLocaleString() +
									' 원'}
							</div>
						</React.Fragment>
					)}
			</>
		)
	}, [suggestManagementDetail])

	return (
		<div className={styles.suggestManagementDetailViewContainer}>
			{isHistoryModalOpen && (
				<div
					style={{
						position: 'fixed',
						top: 0,
						left: 0,
						width: '100%',
						height: '100%',
						zIndex: 999,
					}}
					onClick={() => setIsHistoryModalOpen(false)}>
					<div
						ref={historyModalRef}
						style={{
							width: 'fit-content',
							height: 'fit-content',
							position: 'fixed',
							top: 0,
							left: 0,
							zIndex: 1000,
							cursor: isHistoryModalDragging ? 'grabbing' : 'grab',
						}}
						onMouseDown={handleHistoryModalMouseDown}
						onClick={(e) => e.stopPropagation()}>
						<HistoryModal
							onClose={() => setIsHistoryModalOpen(false)}
							offerHistory={offerHistory}
						/>
					</div>
				</div>
			)}
			<div className={styles.backButton} onClick={() => navigate(-1)}>
				<ArrowLeftIcon className={styles.backButtonIcon} />
				뒤로
			</div>
			<div className={styles.suggestManagementDetailCardContainer}>
				<div className={styles.suggestManagementDetailCardHeader}>
					<div className={styles.suggestManagementDetailCardHeaderContent}>
						<div className={styles.creationDate}>
							{suggestManagementDetail?.offer?.created_at.slice(0, 10)}
						</div>
						<div className={styles.headerStatus}>
							{!isFirstOffer && (
								<div
									className={styles.historyStatus}
									onClick={() => setIsHistoryModalOpen(true)}>
									<ArrowsRightLeftIcon className={styles.historyStatusIcon} />
									{offerHistory?.length}
								</div>
							)}
							{itemStatus !== '거절된 제안' && (
								<div className={styles.itemStatus}>{itemStatus}</div>
							)}
							{itemStatus === '거절된 제안' && (
								<div className={styles.itemStatus + ' ' + styles.itemStatusRefuse}>
									{itemStatus}
								</div>
							)}
							<div className={styles.favorite}>
								{isFavorite ? (
									<StarIconSolid
										className={
											styles.favoriteIcon + ' ' + styles.favoriteIconSolid
										}
										onClick={() => setIsFavorite(!isFavorite)}
									/>
								) : (
									<StarIconOutline
										className={styles.favoriteIcon}
										onClick={() => setIsFavorite(!isFavorite)}
									/>
								)}
							</div>
						</div>
					</div>
				</div>
				<div className={styles.suggestManagementDetailCardMainContainer}>
					<div className={styles.profileDetail}>프로필 상세</div>
					<div className={styles.mainContent}>
						<div className={styles.profileImageArea}>
							<img
								src={whichToLook?.profile_type}
								alt="profileImage"
								className={styles.profileImage}
							/>
						</div>
						<div className={styles.profileDetailArea}>{profileDetail}</div>
					</div>
					<div className={styles.displayIconContainer}>{displayIconContent}</div>
				</div>
				{authStatus?.user?.id === suggestManagementDetail?.offer?.user_id ? (
					<div
						className={`${styles.indicateSended} ${
							itemStatus === '거절한 제안' ||
							itemStatus === '거절된 제안' ||
							itemStatus === '기간만료'
								? styles.none
								: ''
						}`}>
						제안 발송 완료
					</div>
				) : (
					!(
						itemStatus === '거절한 제안' ||
						itemStatus === '거절된 제안' ||
						itemStatus === '기간만료'
					) && (
						<div className={styles.tabContainer}>
							<div
								className={
									tabStatus === 'offerContract'
										? styles.tabItem + ' ' + styles.tabItemActive
										: styles.tabItem
								}
								onClick={() => {
									setTabStatus('offerContract')
									if (authStatus?.user?.userType === 'tourPro') {
										setOfferModalOpen(true)
									} else {
										handleCaddieAccept()
									}
								}}>
								{authStatus?.user?.userType === 'tourPro'
									? '계약 제안하기'
									: '제안 수락하기'}
							</div>
							<div
								className={
									tabStatus === 'reNegotiation'
										? styles.tabItem + ' ' + styles.tabItemActive
										: styles.tabItem
								}
								onClick={() => {
									setTabStatus('reNegotiation')
									sessionStorage.setItem(
										'dataForReNegotiation',
										JSON.stringify(suggestManagementDetail),
									)
									navigate('/test/ReNegotiationView')
								}}>
								조건 재협상하기
							</div>
							<div
								className={
									tabStatus === 'refuse'
										? styles.tabItem + ' ' + styles.tabItemActive
										: styles.tabItem
								}
								onClick={() => setRefuseModalOpen(true)}>
								거절하기
							</div>
						</div>
					)
				)}
			</div>
			{refuseModalOpen && (
				<RefuseModal onClose={() => setRefuseModalOpen(false)} onRefuse={handleRefuse} />
			)}
			<div className={styles.senderHello}>
				{authStatus?.user?.id === suggestManagementDetail?.offer?.target_user_id
					? suggestManagementDetail?.offer?.message
					: authStatus?.user?.id === suggestManagementDetail?.offer?.user_id
						? suggestManagementDetail?.offer?.message
						: '-'}
			</div>
			<div className={styles.basicContractInfoHeader}>기본 계약정보</div>
			<div className={styles.basicContractInfoTourType}>
				<div className={styles.basicLabel}>투어종류</div>
				<div className={styles.basicContent}>
					{category?.length === 1 ? category[0] : category?.join(' , ')}
					{/* {category?.length === 0 && '미정'} */}
				</div>
			</div>
			<div className={styles.basicContractInfoContractType}>
				<div className={styles.basicLabel}>계약유형</div>
				<div className={styles.basicContent}>
					{suggestManagementDetail?.offer?.contract_type === 'single'
						? '단기계약'
						: suggestManagementDetail?.offer?.contract_type === 'long_term'
							? '장기계약'
							: '기간계약'}
				</div>
			</div>
			<div
				className={
					// suggestManagementDetail?.termContract !== null
					// 	? styles.generalContractPeriodContainer
					// 	: styles.nonGeneralContractPeriodContainer
					styles.periodContainer
				}>
				<div className={styles.periodLabel}>계약기간</div>
				<div className={styles.periodContent}>
					{suggestManagementDetail?.termContract !== null &&
					suggestManagementDetail?.offer?.contract_type === 'both'
						? '상반기 / 하반기'
						: suggestManagementDetail?.offer?.contract_type === 'year_first_half'
							? '상반기'
							: suggestManagementDetail?.offer?.contract_type === 'year_second_half'
								? '하반기'
								: ''}
					{suggestManagementDetail?.termContract === null &&
						suggestManagementDetail?.tour?.length > 0 && (
							<>
								{formatYear(contractStartDate).slice(0, 8)} ~{' '}
								{formatYear(contractEndDate).slice(0, 8)}
							</>
						)}
				</div>
			</div>
			<div className={styles.tourListContainer}>
				<div className={styles.tourListLabel}>대회목록</div>
				<div className={styles.tourListContent}>
					{(!suggestManagementDetail?.tour ||
						suggestManagementDetail?.tour.length === 0) &&
						'미정'}
					{suggestManagementDetail?.tour?.length > 0 &&
						sortTourByDate(suggestManagementDetail?.tour).map((tour, index) => (
							<div key={index} className={styles.tourListItemContainer}>
								<div className={styles.tourListItemIndex}>({index + 1})</div>
								<div className={styles.tourListItemMain}>
									<div className={styles.tourName}>{tour.tour.name}</div>
									<div className={styles.tourDate}>
										{formatYear(tour.tour.started_at).slice(0, 8)} ~{' '}
										{formatYear(tour.tour.ended_at).slice(0, 8)}
									</div>
								</div>
							</div>
						))}
				</div>
			</div>
			<div className={styles.isOverSeasTourIncludeContainer}>
				<div className={styles.isOverSeasTourIncludeLabel}>해외 대회 포함 여부</div>
				<div className={styles.isOverSeasTourIncludeContent}>
					{suggestManagementDetail?.termContract?.isOverseasIncluded ||
					suggestManagementDetail?.overseasContract !== null
						? '해외대회 포함'
						: '해외대회 미포함'}
				</div>
			</div>
			<div className={styles.detailContractHeader}>상세 계약정보</div>
			{suggestManagementDetail?.termContract !== null && (
				<>
					<div
						className={`${styles.applyTaxContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes(
								'termContract.isSalaryTaxIncluded',
							)
								? styles.changedField
								: ''
						}`}>
						<div className={styles.applyTaxLabel}>세금 적용 여부</div>
						<div className={styles.applyTaxContent}>
							{!suggestManagementDetail?.termContract.isSalaryTaxIncluded
								? '세전'
								: '세후'}
						</div>
					</div>
					<div
						className={`${styles.payPeriodContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes(
								'termContract.payrollCycles',
							)
								? styles.changedField
								: ''
						}`}>
						<div className={styles.payPeriodLabel}>임금 지급 주기</div>
						<div className={styles.payPeriodContent}>
							{suggestManagementDetail?.termContract.payrollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</div>
					</div>
					<div
						className={`${styles.periodSalaryContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes(
								'termContract.salaryAmountForPeriod',
							)
								? styles.changedField
								: ''
						}`}>
						<div className={styles.periodSalaryLabel}>기간 급여액</div>
						<div className={styles.periodSalaryContent}>
							{formatNumber(
								suggestManagementDetail?.termContract.salaryAmountForPeriod,
							)}{' '}
							원
						</div>
					</div>
					<div
						className={`${styles.incentiveOptionContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes('termContract.prizeType')
								? styles.changedField
								: ''
						}`}>
						<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
						<div className={styles.incentiveOptionContent}>
							{suggestManagementDetail?.termContract.prizeType === 'displayed'
								? '세전'
								: '세후 '}
						</div>
					</div>
					<div
						className={`${styles.incentiveSettingsContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes('termContract.incentives')
								? styles.changedField
								: ''
						}`}>
						<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
						<div className={styles.incentiveSettingsContent}>
							{sortIncentiveSettings(
								suggestManagementDetail?.termContract.incentives,
							).map((setting, mapIndex) => {
								if (setting.percentage === null && setting.endRank === null)
									return null
								console.log('setting:', setting, 'mapIndex:', mapIndex)
								const displayRank =
									mapIndex === 0 || setting.startRank === 1
										? '우승 : '
										: setting.startRank +
											(setting.endRank !== null
												? setting.endRank === 0
													? ` ~ CUT :  `
													: ` ~ ${setting.endRank} :  `
												: '~ ')
								const displayPercentage =
									setting.percentage !== null
										? `  ${setting.percentage}%`
										: '미입력'
								return (
									<div
										key={setting.index}
										className={styles.incentiveDisplayItem}>
										<div>{displayRank}</div>
										<div>{displayPercentage}</div>
									</div>
								)
							})}
						</div>
					</div>
					<div
						className={`${styles.expenseReimbursementContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes(
								'termContract.expenseReimbursement',
							)
								? styles.changedField
								: ''
						}`}>
						<div className={styles.expenseReimbursementLabel}>해외대회 지원금</div>
						<div className={styles.expenseReimbursementContent}>
							{suggestManagementDetail?.termContract.expenseReimbursement === 0
								? '미지원'
								: formatNumber(
										suggestManagementDetail?.termContract.expenseReimbursement,
									)}
							{'%'}
						</div>
					</div>
					<div
						className={`${styles.wearSponserHatContainer} ${
							haveToIndicateChanges &&
							latestRenegotiation?.changedFields?.includes(
								'termContract.wearSponsoredHat',
							)
								? styles.changedField
								: ''
						}`}>
						<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
						<div className={styles.wearSponserHatContent}>
							{suggestManagementDetail?.termContract.wearSponsoredHat
								? '착용'
								: '미착용'}
						</div>
					</div>
				</>
			)}
			{suggestManagementDetail?.domesticContract !== null &&
				suggestManagementDetail?.overseasContract !== null && (
					<>
						<div className={styles.domesticOverseasSwapContainer}>
							<button
								className={
									domesticOverseasSwapContent
										? styles.seeDomesticChosen
										: styles.seeDomesticUnchosen
								}
								onClick={() => setDomesticOverseasSwapContent((prev) => !prev)}>
								국내
							</button>
							<button
								className={
									domesticOverseasSwapContent
										? styles.seeOverseasUnchosen
										: styles.seeOverseasChosen
								}
								onClick={() => setDomesticOverseasSwapContent((prev) => !prev)}>
								해외
							</button>
						</div>
						{domesticOverseasSwapContent && (
							<>
								<div
									className={`${styles.applyTaxContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.isSalaryTaxIncluded',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.applyTaxLabel}>세금 적용 여부</div>
									<div className={styles.applyTaxContent}>
										{suggestManagementDetail?.domesticContract
											.isSalaryTaxIncluded
											? '세후'
											: '세전'}
									</div>
								</div>
								<div
									className={`${styles.payPeriodContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.payrollCycles',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.payPeriodLabel}>임금 지급 주기</div>
									<div className={styles.payPeriodContent}>
										{suggestManagementDetail?.domesticContract.payrollCycles ===
										'weekly'
											? '주급'
											: '일시불제'}
									</div>
								</div>
								<div
									className={`${styles.cutPassContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.weeklySalaryCutThrough',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.cutPassLabel}>컷통과</div>
									<div className={styles.cutPassContent}>
										{formatNumber(
											suggestManagementDetail?.domesticContract
												.weeklySalaryCutThrough,
										)}{' '}
										원
									</div>
								</div>
								<div
									className={`${styles.cutOutContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.weeklySalaryCutFail',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.cutOutLabel}>컷아웃</div>
									<div className={styles.cutOutContent}>
										{formatNumber(
											suggestManagementDetail?.domesticContract
												.weeklySalaryCutFail,
										)}{' '}
										원
									</div>
								</div>
								<div
									className={`${styles.incentiveOptionContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.prizeType',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
									<div className={styles.incentiveOptionContent}>
										{suggestManagementDetail?.domesticContract.prizeType ===
										'displayed'
											? '세전'
											: '세후 '}
									</div>
								</div>
								<div
									className={`${styles.incentiveSettingsContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.incentives',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.incentiveSettingsLabel}>
										인센티브 금액
									</div>
									<div className={styles.incentiveSettingsContent}>
										{sortIncentiveSettings(
											suggestManagementDetail?.domesticContract.incentives,
										).map((setting, mapIndex) => {
											if (
												setting.percentage === null &&
												setting.endRank === null
											)
												return null
											const displayRank =
												mapIndex === 0
													? '우승 : '
													: setting.startRank +
														(setting.endRank !== null
															? setting.endRank === 0
																? ` ~ CUT :  `
																: ` ~ ${setting.endRank} :  `
															: '~ ')
											const displayPercentage =
												setting.percentage !== null
													? `  ${setting.percentage}%`
													: '미입력'
											return (
												<div
													key={setting.index}
													className={styles.incentiveDisplayItem}>
													<div>{displayRank}</div>
													<div>{displayPercentage}</div>
												</div>
											)
										})}
									</div>
								</div>
								<div
									className={`${styles.expenseReimbursementJejuContainer} ${
										(haveToIndicateChanges &&
											latestRenegotiation?.changedFields?.includes(
												'domesticContract.expenseReimbursementJeju',
											)) ||
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.jejuTournamentParticipation',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.expenseReimbursementJejuLabel}>
										제주 대회 지원금
									</div>
									<div className={styles.expenseReimbursementJejuContent}>
										{suggestManagementDetail?.domesticContract
											.expenseReimbursementJeju === 0
											? '미지원'
											: formatNumber(
													suggestManagementDetail?.domesticContract
														.expenseReimbursementJeju,
												) + ' 원'}
									</div>
								</div>
								<div
									className={`${styles.wearSponserHatContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'domesticContract.wearSponsoredHat',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.wearSponserHatLabel}>
										스폰서 모자 착용 여부
									</div>
									<div className={styles.wearSponserHatContent}>
										{suggestManagementDetail?.domesticContract.wearSponsoredHat
											? '착용'
											: '미착용'}
									</div>
								</div>
							</>
						)}
						{!domesticOverseasSwapContent && (
							<>
								<div
									className={`${styles.applyTaxContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.isSalaryTaxIncluded',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.applyTaxLabel}>세금 적용 여부</div>
									<div className={styles.applyTaxContent}>
										{!suggestManagementDetail?.overseasContract
											.isSalaryTaxIncluded
											? '세후'
											: '세전'}
									</div>
								</div>
								<div
									className={`${styles.payPeriodContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.payrollCycles',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.payPeriodLabel}>임금 지급 주기</div>
									<div className={styles.payPeriodContent}>
										{suggestManagementDetail?.overseasContract.payrollCycles ===
										'weekly'
											? '주급'
											: '일시불제'}
									</div>
								</div>
								<div
									className={`${styles.cutPassContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.weeklySalaryCutThrough',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.cutPassLabel}>컷통과</div>
									<div className={styles.cutPassContent}>
										{formatNumber(
											suggestManagementDetail?.overseasContract
												.weeklySalaryCutThrough,
										)}{' '}
										원
									</div>
								</div>
								<div
									className={`${styles.cutOutContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.weeklySalaryCutFail',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.cutOutLabel}>컷아웃</div>
									<div className={styles.cutOutContent}>
										{formatNumber(
											suggestManagementDetail?.overseasContract
												.weeklySalaryCutFail,
										)}{' '}
										원
									</div>
								</div>
								<div
									className={`${styles.incentiveOptionContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.prizeType',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
									<div className={styles.incentiveOptionContent}>
										{suggestManagementDetail?.overseasContract.prizeType ===
										'displayed'
											? '세전'
											: '세후 '}
									</div>
								</div>
								<div
									className={`${styles.incentiveSettingsContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.incentives',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.incentiveSettingsLabel}>
										인센티브 금액
									</div>
									<div className={styles.incentiveSettingsContent}>
										{sortIncentiveSettings(
											suggestManagementDetail?.overseasContract.incentives,
										).map((setting, mapIndex) => {
											if (
												setting.percentage === null &&
												setting.endRank === null
											)
												return null
											const displayRank =
												mapIndex === 0
													? '우승 : '
													: setting.startRank +
														(setting.endRank !== null
															? setting.endRank === 0
																? ` ~ CUT :  `
																: ` ~ ${setting.endRank} :  `
															: '~ ')
											const displayPercentage =
												setting.percentage !== null
													? `  ${setting.percentage}%`
													: '미입력'
											return (
												<div
													key={setting.index}
													className={styles.incentiveDisplayItem}>
													<div>{displayRank}</div>
													<div>{displayPercentage}</div>
												</div>
											)
										})}
									</div>
								</div>
								<div
									className={`${styles.expenseReimbursementContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.expenseReimbursement',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.expenseReimbursementLabel}>
										해외 대회 지원금
									</div>
									<div className={styles.expenseReimbursementContent}>
										{suggestManagementDetail?.overseasContract
											.expenseReimbursement === 0
											? '미지원'
											: formatNumber(
													suggestManagementDetail?.overseasContract
														.expenseReimbursement,
												) + ' %'}
									</div>
								</div>
								<div
									className={`${styles.wearSponserHatContainer} ${
										haveToIndicateChanges &&
										latestRenegotiation?.changedFields?.includes(
											'overseasContract.wearSponsoredHat',
										)
											? styles.changedField
											: ''
									}`}>
									<div className={styles.wearSponserHatLabel}>
										스폰서 모자 착용 여부
									</div>
									<div className={styles.wearSponserHatContent}>
										{suggestManagementDetail?.overseasContract.wearSponsoredHat
											? '착용'
											: '미착용'}
									</div>
								</div>
							</>
						)}
					</>
				)}

			{suggestManagementDetail?.overseasContract !== null &&
				suggestManagementDetail?.domesticContract === null && (
					<>
						<div
							className={`${styles.applyTaxContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.isSalaryTaxIncluded',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.applyTaxLabel}>세금 적용 여부</div>
							<div className={styles.applyTaxContent}>
								{!suggestManagementDetail?.overseasContract.isSalaryTaxIncluded
									? '세후'
									: '세전'}
							</div>
						</div>
						<div
							className={`${styles.payPeriodContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.payrollCycles',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.payPeriodLabel}>임금 지급 주기</div>
							<div className={styles.payPeriodContent}>
								{suggestManagementDetail?.overseasContract.payrollCycles ===
								'weekly'
									? '주급'
									: '일시불제'}
							</div>
						</div>
						<div
							className={`${styles.cutPassContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.weeklySalaryCutThrough',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.cutPassLabel}>컷통과</div>
							<div className={styles.cutPassContent}>
								{formatNumber(
									suggestManagementDetail?.overseasContract
										.weeklySalaryCutThrough,
								)}{' '}
								원
							</div>
						</div>
						<div
							className={`${styles.cutOutContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.weeklySalaryCutFail',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.cutOutLabel}>컷아웃</div>
							<div className={styles.cutOutContent}>
								{formatNumber(
									suggestManagementDetail?.overseasContract.weeklySalaryCutFail,
								)}{' '}
								원
							</div>
						</div>
						<div
							className={`${styles.incentiveOptionContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.prizeType',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
							<div className={styles.incentiveOptionContent}>
								{suggestManagementDetail?.overseasContract.prizeType === 'displayed'
									? '세전'
									: '세후 '}
							</div>
						</div>
						<div
							className={`${styles.incentiveSettingsContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.incentives',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
							<div className={styles.incentiveSettingsContent}>
								{sortIncentiveSettings(
									suggestManagementDetail?.overseasContract.incentives,
								).map((setting, mapIndex) => {
									if (setting.percentage === null && setting.endRank === null)
										return null
									const displayRank =
										mapIndex === 0
											? '우승 : '
											: setting.startRank +
												(setting.endRank !== null
													? setting.endRank === 0
														? ` ~ CUT :  `
														: ` ~ ${setting.endRank} :  `
													: '~ ')
									const displayPercentage =
										setting.percentage !== null
											? `  ${setting.percentage}%`
											: '미입력'
									return (
										<div
											key={setting.index}
											className={styles.incentiveDisplayItem}>
											<div>{displayRank}</div>
											<div>{displayPercentage}</div>
										</div>
									)
								})}
							</div>
						</div>
						<div
							className={`${styles.expenseReimbursementContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.expenseReimbursement',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.expenseReimbursementLabel}>해외 대회 지원금</div>
							<div className={styles.expenseReimbursementContent}>
								{suggestManagementDetail?.overseasContract.expenseReimbursement ===
								0
									? '미지원'
									: formatNumber(
											suggestManagementDetail?.overseasContract
												.expenseReimbursement,
										) + ' %'}
							</div>
						</div>
						<div
							className={`${styles.wearSponserHatContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'overseasContract.wearSponsoredHat',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
							<div className={styles.wearSponserHatContent}>
								{suggestManagementDetail?.overseasContract.wearSponsoredHat
									? '착용'
									: '미착용'}
							</div>
						</div>
					</>
				)}
			{suggestManagementDetail?.domesticContract !== null &&
				suggestManagementDetail?.overseasContract === null && (
					<>
						<div
							className={`${styles.applyTaxContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.isSalaryTaxIncluded',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.applyTaxLabel}>세금 적용 여부</div>
							<div className={styles.applyTaxContent}>
								{!suggestManagementDetail?.domesticContract.isSalaryTaxIncluded
									? '세후'
									: '세전'}
							</div>
						</div>
						<div
							className={`${styles.payPeriodContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.payrollCycles',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.payPeriodLabel}>임금 지급 주기</div>
							<div className={styles.payPeriodContent}>
								{suggestManagementDetail?.domesticContract.payrollCycles ===
								'weekly'
									? '주급'
									: '일시불제'}
							</div>
						</div>
						<div
							className={`${styles.cutPassContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.weeklySalaryCutThrough',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.cutPassLabel}>컷통과</div>
							<div className={styles.cutPassContent}>
								{formatNumber(
									suggestManagementDetail?.domesticContract
										.weeklySalaryCutThrough,
								)}{' '}
								원
							</div>
						</div>
						<div
							className={`${styles.cutOutContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.weeklySalaryCutFail',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.cutOutLabel}>컷아웃</div>
							<div className={styles.cutOutContent}>
								{formatNumber(
									suggestManagementDetail?.domesticContract.weeklySalaryCutFail,
								)}{' '}
								원
							</div>
						</div>
						<div
							className={`${styles.incentiveOptionContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.prizeType',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
							<div className={styles.incentiveOptionContent}>
								{suggestManagementDetail?.domesticContract.prizeType === 'displayed'
									? '세전'
									: '세후 '}
							</div>
						</div>
						<div
							className={`${styles.incentiveSettingsContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.incentives',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
							<div className={styles.incentiveSettingsContent}>
								{sortIncentiveSettings(
									suggestManagementDetail?.domesticContract.incentives,
								).map((setting, mapIndex) => {
									if (setting.percentage === null && setting.endRank === null)
										return null
									const displayRank =
										mapIndex === 0
											? '우승 : '
											: setting.startRank +
												(setting.endRank !== null
													? setting.endRank === 0
														? ` ~ CUT :  `
														: ` ~ ${setting.endRank} :  `
													: '~ ')
									const displayPercentage =
										setting.percentage !== null
											? `  ${setting.percentage}%`
											: '미입력'
									return (
										<div
											key={setting.index}
											className={styles.incentiveDisplayItem}>
											<div>{displayRank}</div>
											<div>{displayPercentage}</div>
										</div>
									)
								})}
							</div>
						</div>
						<div
							className={`${styles.expenseReimbursementJejuContainer} ${
								(haveToIndicateChanges &&
									latestRenegotiation?.changedFields?.includes(
										'domesticContract.expenseReimbursementJeju',
									)) ||
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.jejuTournamentParticipation',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.expenseReimbursementJejuLabel}>
								제주 대회 지원금
							</div>
							<div className={styles.expenseReimbursementJejuContent}>
								{suggestManagementDetail?.domesticContract
									.expenseReimbursementJeju === 0
									? '미지원'
									: formatNumber(
											suggestManagementDetail?.domesticContract
												.expenseReimbursementJeju,
										) + ' 원'}
							</div>
						</div>
						<div
							className={`${styles.wearSponserHatContainer} ${
								haveToIndicateChanges &&
								latestRenegotiation?.changedFields?.includes(
									'domesticContract.wearSponsoredHat',
								)
									? styles.changedField
									: ''
							}`}>
							<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
							<div className={styles.wearSponserHatContent}>
								{suggestManagementDetail?.domesticContract.wearSponsoredHat
									? '착용'
									: '미착용'}
							</div>
						</div>
					</>
				)}
			{offerModalOpen && (
				<div
					style={{
						position: 'fixed',
						top: 0,
						left: 0,
						width: '100%',
						height: '100%',
						zIndex: 999,
					}}
					onClick={() => setOfferModalOpen(false)}>
					<div
						ref={offerModalRef}
						style={{
							width: 'fit-content',
							height: 'fit-content',
							position: 'fixed',
							top: 0,
							left: 0,
							zIndex: 1000,
							cursor: isDragging ? 'grabbing' : 'grab',
						}}
						onMouseDown={handleMouseDown}
						onClick={(e) => e.stopPropagation()}>
						<OfferModal
							isOpen={offerModalOpen}
							onClose={() => setOfferModalOpen(false)}
							data={suggestManagementDetail}
						/>
					</div>
				</div>
			)}

			{/* <OfferModal
				isOpen={offerModalOpen}
				onClose={() => setOfferModalOpen(false)}
				data={suggestManagementDetail}
			/> */}
		</div>
	)
})
