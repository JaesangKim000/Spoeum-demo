import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useAuthStatus } from '../../utils' // 경로는 당신의 프로젝트에 맞게 확인하세요.
import axios from 'axios'
import { Link } from 'react-router-dom'
import styles from './SuggestManagementDefaultView.module.scss'
import { ArrowsRightLeftIcon } from '@heroicons/react/24/solid'
import HistoryModal from './HistoryModal'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'

// 백엔드 API의 기본 URL을 설정합니다. NestJS 앱의 포트와 주소에 맞게 조정하세요.
// process.env.REACT_APP_API_ENDPOINT와 동일하다면 이 부분을 맞춰주시면 됩니다.
const API_BASE_URL = process.env.REACT_APP_API_ENDPOINT

// 텍스트 자르기 헬퍼 함수
const truncateText = (text, maxLength) => {
	if (text === null || text === undefined) {
		return ''
	}
	const str = String(text) // 숫자가 들어올 수도 있으므로 문자열로 변환
	if (str.length > maxLength) {
		return str.substring(0, maxLength) + '...'
	}
	return str
}

const saveOfferIdInSessionStorage = (offerId) => {
	sessionStorage.setItem('suggestManagementTargetOfferId', offerId)
}

// 오늘 날짜를 YYYY-MM-DD 형식으로 가져오는 헬퍼 함수
const getTodayDateString = () => {
	const today = new Date()
	const year = today.getFullYear()
	const month = (today.getMonth() + 1).toString().padStart(2, '0')
	const day = today.getDate().toString().padStart(2, '0')
	return `${year}-${month}-${day}`
}

const getTourDateString = (dateObject) => {
	const year = dateObject.getFullYear()
	const month = (dateObject.getMonth() + 1).toString().padStart(2, '0')
	const day = dateObject.getDate().toString().padStart(2, '0')
	if (isNaN(year) || isNaN(month) || isNaN(day)) {
		return null
	}
	return `(${year}-${month}-${day}~)`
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

export const SuggestManagementDefaultView = ({ ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [contracts, setContracts] = useState([])
	const [selectedTab, setSelectedTab] = useState('received')
	const [subSelectedTab, setSubSelectedTab] = useState('all')
	const [loading, setLoading] = useState(true) // 전체 데이터 로딩 상태
	const [error, setError] = useState(null)

	// 페이지네이션 관련 상태
	const [currentPage, setCurrentPage] = useState(1)
	const [itemsPerPage] = useState(5)
	const [pageGroupSize] = useState(5)
	const [currentPageGroupStart, setCurrentPageGroupStart] = useState(1)
	const [pageNumbers, setPageNumbers] = useState([])

	// 각 서브 탭별 항목 개수 상태
	const [recievedFiltered, setRecievedFiltered] = useState([])
	const [sentFiltered, setSentFiltered] = useState([])
	const [pastFiltered, setPastFiltered] = useState([])

	const [receivedAllCount, setReceivedAllCount] = useState(0)
	const [receivedPendingCount, setReceivedPendingCount] = useState(0)
	const [receivedNegotiatingCount, setReceivedNegotiatingCount] = useState(0)

	const [sentAllCount, setSentAllCount] = useState(0)
	const [sentPendingCount, setSentPendingCount] = useState(0)
	const [sentNegotiatingCount, setSentNegotiatingCount] = useState(0)

	const [pastAllCount, setpastAllCount] = useState(0)

	const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false)
	const [historyModalData, setHistoryModalData] = useState(null)
	const [isHistoryModalDragging, setIsHistoryModalDragging] = useState(false)
	const [historyModalDragOffset, setHistoryModalDragOffset] = useState({ x: 0, y: 0 })
	const [historyModalPosition, setHistoryModalPosition] = useState({ x: 0, y: 0 })
	const [historyModalHasBeenDragged, setHistoryModalHasBeenDragged] = useState(false)
	const historyModalRef = useRef(null)
	const [caddiePendingContracts, setCaddiePendingContracts] = useState([])
	const navigate = useNavigate()

	// ==========================================================
	// 관심 목록 상태 관리 (localStorage 제거, 서버 연동)
	// 초기에는 빈 Set으로 시작하고, 서버에서 데이터를 불러와 업데이트할 것입니다.
	// ==========================================================
	const [likedContractIds, setLikedContractIds] = useState(new Set())

	// ==========================================================
	// 1. 컴포넌트 마운트 시 또는 사용자 변경 시 서버에서 관심 목록 불러오기 (GET 요청)
	// ==========================================================
	useEffect(() => {
		const fetchLikedContractsFromServer = async () => {
			if (!auth?.user?.id) {
				setLikedContractIds(new Set()) // 사용자 ID 없으면 관심 목록 초기화
				return
			}

			try {
				const response = await axios.get(
					`${API_BASE_URL}/users/${auth.user.id}/liked-contracts`,
					{
						headers: {
							'Content-Type': 'application/json',
						},
					},
				)

				// Axios는 응답 데이터를 'response.data'에 담습니다.
				const data = response.data
				if (Array.isArray(data.likedContractIds)) {
					setLikedContractIds(new Set(data.likedContractIds))
				} else {
					console.warn('Server response for liked contracts was not an array:', data)
					setLikedContractIds(new Set())
				}
			} catch (err) {
				// Axios 에러는 'err.response'에 서버 응답을, 'err.message'에 에러 메시지를 담습니다.
				console.error('Error fetching liked contracts:', err)
				setError(
					err.response?.data?.message ||
						err.message ||
						'관심 목록을 불러오는 데 실패했습니다.',
				)
				setLikedContractIds(new Set())
			}
		}

		fetchLikedContractsFromServer()
	}, [auth?.user?.id, API_BASE_URL])

	// ==========================================================
	// 2. likedContractIds 상태 변경 시 서버에 저장 (PATCH 요청)
	// (디바운싱 적용)
	// ==========================================================
	useEffect(() => {
		if (!auth?.user?.id) {
			return
		}

		const saveLikedContractsToServer = async () => {
			const likedArray = Array.from(likedContractIds)

			try {
				const response = await axios.patch(
					`${API_BASE_URL}/users/${auth.user.id}/liked-contracts`,
					{ likedContractIds: likedArray },
					{
						headers: {
							'Content-Type': 'application/json',
						},
					},
				)

				console.log('Liked contracts successfully saved to server.', response.data)
			} catch (err) {
				console.error('Error saving liked contracts:', err)
			}
		}

		const handler = setTimeout(() => {
			saveLikedContractsToServer()
		}, 500)

		return () => {
			clearTimeout(handler)
		}
	}, [likedContractIds, auth?.user?.id, API_BASE_URL])

	const fetchContractsPending = async () => {
		try {
			const response = await axios.get(`${API_BASE_URL}/contract/list`, {
				headers: {
					Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
				},
			})
			const contractData = response.data
			console.log('contractData:', contractData)
			const pendingContracts = contractData.filter((item) => item?.contract_status === 'PRE')
			console.log('pendingContracts:', pendingContracts)
			setCaddiePendingContracts(pendingContracts)
		} catch (err) {
			console.error('Error fetching contracts:', err)
		}
	}

	const convertPendingContractsToItem = () => {
		const convertedPendingContracts = caddiePendingContracts.map((item) => {
			return {
				...item,
				offer: item.offer,
			}
		})
		console.log('convertedPendingContracts:', convertedPendingContracts)
	}

	// useEffect(() => {
	// 	fetchContractsPending()
	// }, [])

	// 날짜 포맷팅 헬퍼 함수
	const formatContractDate = (isoString) => {
		if (!isoString) return '날짜 없음'
		const date = new Date(isoString)
		const year = date.getFullYear()
		const month = (date.getMonth() + 1).toString().padStart(2, '0')
		const day = date.getDate().toString().padStart(2, '0')
		return `${year}-${month}-${day}`
	}

	useEffect(() => {
		const fetchContractsAndTours = async () => {
			if (!auth.user?.id) {
				setLoading(false)
				setContracts([])
				return
			}

			setLoading(true) // 데이터 로딩 시작
			setError(null) // 에러 상태 초기화

			try {
				// 1. 계약 정보 가져오기 (이제 투어 정보가 각 계약 안에 직접 포함되어 있습니다.)
				const contractResponse = await axios.get(`${API_BASE_URL}/contract/offer/list`)
				const contractData = contractResponse.data // axios는 응답 데이터를 .data 속성으로 제공
				console.log('contractData:', contractData)

				// 계약 데이터 처리: 각 계약에 연결된 투어 중 가장 빠른 투어를 찾습니다.
				const contractPromises = contractData.map(async (item) => {
					const offerId = item.offer.id
					const responseForHistory = await axios.get(
						`${API_BASE_URL}/contract/offer/${offerId}/history`,
					)
					const history = responseForHistory.data
					console.log('history:', history)

					let associatedTour = undefined
					// 'tour' 배열이 존재하고 비어있지 않다면
					if (item.tour && item.tour.length > 0) {
						let earliestTour = null
						let earliestDate = Infinity // 가장 빠른 날짜를 찾기 위해 초기값을 무한대로 설정

						// 계약의 'tour' 배열을 순회하여 각 투어 객체(tourItem.tour)를 확인합니다.
						item.tour.forEach((tourItem) => {
							// tourItem.tour가 유효하고 started_at 속성이 있다면
							if (tourItem.tour && tourItem.tour.started_at) {
								const tourStartDate = new Date(tourItem.tour.started_at).getTime() // 날짜 문자열을 시간 값으로 변환
								if (tourStartDate < earliestDate) {
									earliestDate = tourStartDate
									earliestTour = tourItem.tour // 가장 빠른 투어 객체를 earliestTour에 할당
								}
							}
						})
						associatedTour = earliestTour
					}

					return {
						...item,
						tour: associatedTour, // 각 계약에 가장 빠른 투어 정보를 'tour' 속성으로 추가
						tourList: contractData.tour,
						tourLength: item.tour.length,
						offerHistory: history,
						isFirstOffer: history.length === 1,
					}
				})

				// Promise.all을 사용하여 모든 비동기 작업이 완료될 때까지 기다립니다
				let updatedContracts = await Promise.all(contractPromises)

				// 오늘 날짜 문자열을 가져옵니다. (이 함수는 'YYYY-MM-DD' 형식으로 오늘 날짜를 반환해야 합니다.)
				const todayString = getTodayDateString()
				const contractUpdates = [] // 상태 업데이트가 필요한 계약들을 저장할 배열

				// 업데이트된 계약 목록을 다시 순회하며 상태 변경이 필요한지 확인합니다.
				updatedContracts = updatedContracts.map((item) => {
					const contractStatus = item.offer?.contract_status
					const tourStartedAt = item.tour?.started_at // 연결된 투어의 시작일

					// 계약 상태가 'PRE' 또는 'PROCEEDING'이고 투어 시작일이 오늘보다 빠르면 'OUTDATED'로 변경합니다.
					// 'tourStartedAt < todayString' 비교는 문자열 비교이므로 주의가 필요합니다.
					// 'YYYY-MM-DD' 형식이라면 대부분 작동하지만, 정확한 날짜 비교를 위해서는 Date 객체로 변환하는 것이 좋습니다.
					if (
						(contractStatus === 'PRE' || contractStatus === 'PROCEEDING') &&
						tourStartedAt &&
						new Date(tourStartedAt) < new Date(todayString) // 날짜 객체로 변환하여 정확한 비교
					) {
						contractUpdates.push({
							contractId: item.offer.id,
							newStatus: 'OUTDATED',
						})
						return {
							...item,
							offer: {
								...item.offer,
								contract_status: 'OUTDATED', // 클라이언트 측에서 상태 업데이트
							},
						}
					}
					console.log('updating item : ', item)
					return item // 상태 변경이 필요 없으면 원본 아이템 반환
				})

				// 서버에 계약 상태 업데이트가 필요한 경우 API 호출
				if (contractUpdates.length > 0) {
					console.log('Updating contract statuses on server:', contractUpdates)
					const updatePromises = contractUpdates.map((update) =>
						axios
							.patch(
								// PATCH 메서드 사용
								`${API_BASE_URL}/contract/offer/update/${update.contractId}/${update.newStatus}`,
								{},
								{
									headers: {
										Authorization:
											'Bearer ' + JSON.parse(localStorage.getItem('token')),
									},
								},
							)
							.catch((err) => {
								console.error(
									`Failed to update contract ${update.contractId} to ${update.newStatus}:`,
									err,
								)
								// 특정 업데이트가 실패해도 전체 Promise.allSettled는 진행됩니다.
								// 개별 에러 처리가 필요한 경우 여기에 추가 로직을 넣을 수 있습니다.
								return Promise.reject(err) // 에러 발생 시 프로미스 거부
							}),
					)
					await Promise.allSettled(updatePromises) // 모든 업데이트 프로미스가 완료될 때까지 기다립니다.
					console.log('Contract status updates attempted.')
				}

				setContracts(updatedContracts) // 최종적으로 업데이트된 계약 목록을 상태에 설정
			} catch (err) {
				// axios 에러 객체는 response, message 등의 속성을 가질 수 있습니다.
				console.error('Error fetching contracts or tours:', err)
				setError(err.message || '데이터를 불러오는 중 오류가 발생했습니다.') // 에러 메시지 설정
			} finally {
				setLoading(false) // 데이터 로딩 완료
			}
		}

		fetchContractsAndTours()
		// console.log('contracts:', contracts)
		// 컴포넌트 마운트 시 또는 의존성 변경 시 함수 실행
	}, [auth.user?.id]) // auth.user?.id가 변경될 때마다 재실행

	useEffect(() => {
		console.log('contracts:', contracts)
	}, [contracts])

	// 카운트 계산 로직을 별도의 useEffect 또는 useCallback으로 분리 (선택 사항이지만 명확성을 위해)
	// contracts 또는 likedContractIds가 변경될 때마다 카운트를 재계산합니다.
	useEffect(() => {
		if (!auth.user?.id || !contracts) {
			return
		}
		console.log('receiveFilter 이전 contracts:', contracts)

		const processReceivedFiltered = async () => {
			let receivedFiltered = contracts.filter(
				(item) =>
					item.offer &&
					(item.offer.target_user_id === auth.user.id ||
						(item.offer.contract_status === 'CONTRACT_PROPOSED' &&
							item.offer.user_id === auth.user.id)) &&
					item.offer.contract_status !== 'REJECTED' &&
					item.offer.contract_status !== 'REJECT' &&
					item.offer.contract_status !== 'OUTDATED',
			)

			let finalReceivedFiltered = []

			for (const item of receivedFiltered) {
				if (item.offer.contract_status === 'CONTRACT_PROPOSED') {
					if (auth?.user?.userType !== 'tourCaddie') {
						continue
					}
					if (item.offer.contract_id === null) {
						continue
					}
					try {
						const response = await axios.get(
							`${API_BASE_URL}/contract/${item.offer.contract_id}`,
						)
						if (response.data.contract_status === 'PRE') {
							finalReceivedFiltered.push(item)
						}
					} catch (err) {
						console.error('Error fetching contract:', err)
					}
				} else {
					finalReceivedFiltered.push(item)
				}
			}

			setRecievedFiltered(finalReceivedFiltered)
			console.log('finalReceivedFiltered:', finalReceivedFiltered)
		}

		processReceivedFiltered()
		// setReceivedPendingCount(
		// 	receivedFiltered.filter((item) => item.offer.contract_status === 'PRE').length,
		// )
		// console.log(
		// 	'receivedFiltered:',
		// 	receivedFiltered.filter((item) => item.offer.contract_status === 'PRE').length,
		// )
		// setReceivedNegotiatingCount(
		// 	receivedFiltered.filter((item) => item.offer.contract_status === 'PROCEEDING').length,
		// )

		const sentFiltered = contracts.filter(
			(item) =>
				item.offer &&
				item.offer.user_id === auth.user.id &&
				item.offer.contract_status !== 'REJECTED' &&
				item.offer.contract_status !== 'REJECT' &&
				item.offer.contract_status !== 'OUTDATED' &&
				item.offer.contract_status !== 'CONTRACT_PROPOSED',
		)
		setSentFiltered(sentFiltered)
		// setSentPendingCount(
		// 	sentFiltered.filter((item) => item.offer.contract_status === 'PRE').length,
		// )
		// setSentNegotiatingCount(
		// 	sentFiltered.filter((item) => item.offer.contract_status === 'PROCEEDING').length,
		// )

		const pastFiltered = contracts.filter(
			(item) =>
				item.offer &&
				(item.offer.user_id === auth.user.id ||
					item.offer.target_user_id === auth.user.id) &&
				(item.offer.contract_status === 'REJECTED' ||
					item.offer.contract_status === 'REJECT' ||
					item.offer.contract_status === 'OUTDATED'),
		)
		console.log('auth.user.id:', auth.user.id)
		console.log('pastFiltered:', pastFiltered)
		setPastFiltered(pastFiltered)
	}, [contracts, likedContractIds, auth.user]) // contracts, likedContractIds, auth.user에 따라 카운트 재계산

	useEffect(() => {
		console.log('recievedFiltered useEffect:', recievedFiltered)
		console.log('sentFiltered useEffect:', sentFiltered)
		console.log('pastFiltered useEffect:', pastFiltered)
		setReceivedAllCount(recievedFiltered.length)
		setSentAllCount(sentFiltered.length)
		setpastAllCount(pastFiltered.length)
		setReceivedPendingCount(
			recievedFiltered.filter((item) => item.offer.contract_status === 'PRE').length,
		)
		setReceivedNegotiatingCount(
			recievedFiltered.filter((item) => item.offer.contract_status === 'PROCEEDING').length,
		)
		setSentPendingCount(
			sentFiltered.filter((item) => item.offer.contract_status === 'PRE').length,
		)
		setSentNegotiatingCount(
			sentFiltered.filter((item) => item.offer.contract_status === 'PROCEEDING').length,
		)
	}, [recievedFiltered, sentFiltered, pastFiltered])

	// 메인 탭 변경 핸들러 (이전과 동일)
	const handleTabChange = (tab) => {
		setSelectedTab(tab)
		setSubSelectedTab('all')
		setCurrentPage(1)
		setCurrentPageGroupStart(1)
	}

	// 서브 탭 변경 핸들러 (이전과 동일)
	const handleSubTabChange = (subTab) => {
		setSubSelectedTab(subTab)
		setCurrentPage(1)
		setCurrentPageGroupStart(1)
	}

	// SVG 클릭 핸들러 (로컬 상태만 업데이트, 서버 저장은 별도의 useEffect가 처리)
	// 이 함수는 'likedContractIds'를 직접 업데이트하며, 이 변경은 filteredContracts에 영향을 줍니다.
	const handleSvgClick = useCallback((contractId) => {
		setLikedContractIds((prevIds) => {
			const newIds = new Set(prevIds)
			if (newIds.has(contractId)) {
				newIds.delete(contractId)
			} else {
				newIds.add(contractId)
			}
			return newIds
		})
	}, []) // 의존성 배열 비워두어 한 번만 생성

	// 히스토리 모달 관련 핸들링 함수들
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

	const handleHistoryModalMouseUp = useCallback(() => {
		setIsHistoryModalDragging(false)
	}, [])

	// 히스토리 모달 관련 useEffect들
	useEffect(() => {
		if (isHistoryModalDragging) {
			document.addEventListener('mousemove', handleHistoryModalMouseMove)
			document.addEventListener('mouseup', handleHistoryModalMouseUp)
			return () => {
				document.removeEventListener('mousemove', handleHistoryModalMouseMove)
				document.removeEventListener('mouseup', handleHistoryModalMouseUp)
			}
		}
	}, [isHistoryModalDragging, handleHistoryModalMouseMove, handleHistoryModalMouseUp])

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

	// ESC 키로 히스토리 모달 닫기
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === 'Escape' && isHistoryModalOpen) {
				setIsHistoryModalOpen(false)
			}
		}

		document.addEventListener('keydown', handleKeyDown)
		return () => {
			document.removeEventListener('keydown', handleKeyDown)
		}
	}, [isHistoryModalOpen])

	// 필터링 로직 - 비동기 처리 지원
	const [filteredContracts, setFilteredContracts] = useState([])

	const handleContractClick = (item) => {
		sessionStorage.setItem('ContractManagementContractId', item.offer.contract_id)
		navigate('/test/ContractManagementDetailView')
	}

	useEffect(() => {
		const filterContracts = async () => {
			const filtered = []

			for (const item of contracts) {
				if (!auth.user || !auth.user.id || !item.offer) {
					console.warn("Item missing 'contract' object or auth info:", item)
					continue
				}

				const isRefusedOrCancelled =
					item.offer.contract_status === 'REJECTED' ||
					item.offer.contract_status === 'REJECT' ||
					item.offer.contract_status === 'OUTDATED'

				if (selectedTab === 'received') {
					const isReceived =
						item.offer.target_user_id === auth.user.id ||
						(item.offer.contract_status === 'CONTRACT_PROPOSED' &&
							item.offer.user_id === auth.user.id)
					const isActiveStatus = !isRefusedOrCancelled

					if (!isReceived || !isActiveStatus) continue

					// CONTRACT_PROPOSED 상태는 API 호출로 확인
					if (item.offer.contract_status === 'CONTRACT_PROPOSED') {
						if (auth?.user?.userType !== 'tourCaddie') {
							continue
						}
						if (item.offer?.contract_id === null) {
							continue
						}
						try {
							const response = await axios.get(
								`${API_BASE_URL}/contract/${item.offer.contract_id}`,
							)
							if (response.data.contract_status === 'PRE') {
								try {
									const offerId = item.offer.id
									const responseForHistory = await axios.get(
										`${API_BASE_URL}/contract/offer/${offerId}/history`,
									)
									const history = responseForHistory.data
									console.log('history:', history)
									item.offerHistory = history
									item.isFirstOffer = history.length === 1
									filtered.push(item)
								} catch (err) {
									console.error('Error fetching history:', err)
								}
							}
						} catch (err) {
							console.error('Error fetching contract:', err)
						}
						continue
					}

					if (subSelectedTab === 'all') {
						filtered.push(item)
					} else if (subSelectedTab === 'pending') {
						if (item.offer.contract_status === 'PRE') {
							filtered.push(item)
						}
					} else if (subSelectedTab === 'negotiating') {
						if (item.offer.contract_status === 'PROCEEDING') {
							filtered.push(item)
						}
					} else if (subSelectedTab === 'liked') {
						if (likedContractIds.has(item.offer.id)) {
							filtered.push(item)
						}
					}
				} else if (selectedTab === 'sent') {
					const isSent = item.offer.user_id === auth.user.id
					const isActiveStatus = !isRefusedOrCancelled

					if (!isSent || !isActiveStatus) continue

					if (item.offer.contract_status === 'CONTRACT_PROPOSED') {
						continue
					}

					if (subSelectedTab === 'all') {
						filtered.push(item)
					} else if (subSelectedTab === 'pending') {
						if (item.offer.contract_status === 'PRE') {
							filtered.push(item)
						}
					} else if (subSelectedTab === 'negotiating') {
						if (item.offer.contract_status === 'PROCEEDING') {
							filtered.push(item)
						}
					} else if (subSelectedTab === 'liked') {
						if (likedContractIds.has(item.offer.id)) {
							filtered.push(item)
						}
					}
				} else if (selectedTab === 'past') {
					const isRelatedToUser =
						item.offer.user_id === auth.user.id ||
						item.offer.target_user_id === auth.user.id
					const isFinishedStatus =
						isRefusedOrCancelled && item.offer.contract_status !== 'ACCEPTED'
					if (subSelectedTab === 'liked') {
						if (likedContractIds.has(item.offer.id)) {
							filtered.push(item)
						}
					} else if (isRelatedToUser && isFinishedStatus) {
						filtered.push(item)
					}
				}
			}

			setFilteredContracts(filtered)
		}

		filterContracts()
	}, [contracts, auth.user, selectedTab, subSelectedTab, likedContractIds])

	// 페이지네이션 로직 (이전과 동일)
	const indexOfLastItem = currentPage * itemsPerPage
	const indexOfFirstItem = indexOfLastItem - itemsPerPage
	const currentItems = filteredContracts.slice(indexOfFirstItem, indexOfLastItem)
	const totalPages = Math.ceil(filteredContracts.length / itemsPerPage)
	useEffect(() => {
		console.log('filteredContracts:', filteredContracts)
	}, [filteredContracts])
	const paginate = (pageNumber) => {
		setCurrentPage(pageNumber)
		if (
			pageNumber < currentPageGroupStart ||
			pageNumber >= currentPageGroupStart + pageGroupSize
		) {
			setCurrentPageGroupStart(
				Math.floor((pageNumber - 1) / pageGroupSize) * pageGroupSize + 1,
			)
		}
	}
	const goToNextPageGroup = () => {
		const nextGroupStart = currentPageGroupStart + pageGroupSize
		if (nextGroupStart <= totalPages) {
			setCurrentPageGroupStart(nextGroupStart)
			setCurrentPage(nextGroupStart)
		}
	}
	const goToPrevPageGroup = () => {
		const prevGroupStart = currentPageGroupStart - pageGroupSize
		if (prevGroupStart >= 1) {
			setCurrentPageGroupStart(prevGroupStart)
			setCurrentPage(prevGroupStart + pageGroupSize - 1) // 이전 그룹의 마지막 페이지로 이동
		} else {
			setCurrentPageGroupStart(1)
			setCurrentPage(1)
		}
	}
	useEffect(() => {
		let pages = []
		console.log('currentPageGroupStart:', currentPageGroupStart)
		console.log('pageGroupSize:', pageGroupSize)
		console.log('totalPages:', totalPages)
		const currentGroupEnd = Math.min(currentPageGroupStart + pageGroupSize - 1, totalPages)
		for (let i = currentPageGroupStart; i <= currentGroupEnd; i++) {
			pages.push(i)
		}
		setPageNumbers(pages)
		console.log('pageNumbers:', pages)
	}, [currentPageGroupStart, pageGroupSize, totalPages])
	// const pageNumbers = []
	// const currentGroupEnd = Math.min(currentPageGroupStart + pageGroupSize - 1, totalPages)
	// for (let i = currentPageGroupStart; i <= currentGroupEnd; i++) {
	// 	pageNumbers.push(i)
	// }
	// useEffect(() => {
	// 	console.log('pageNumbers:', pageNumbers)
	// }, [pageNumbers])

	if (loading) {
		return (
			<div className="suggest-management-default-container">제안을 불러오는 중입니다...</div>
		)
	}

	if (error) {
		return (
			<div className="suggest-management-default-container">
				오류: {error?.message || error?.toString() || '알 수 없는 오류가 발생했습니다.'}
			</div>
		)
	}

	return (
		<div className="suggest-management-default-container">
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
							offerHistory={historyModalData}
						/>
					</div>
				</div>
			)}
			<div className="title">
				<div>제안 관리</div>
				<div>관심있는 인재에게 제안을 보내고 받아보세요!</div>
			</div>
			<div className="user-select-type">
				<div
					className={selectedTab === 'received' ? 'active' : ''}
					onClick={() => handleTabChange('received')}>
					받은 제안
				</div>
				<div
					className={selectedTab === 'sent' ? 'active' : ''}
					onClick={() => handleTabChange('sent')}>
					보낸 제안
				</div>
				<div
					className={selectedTab === 'past' ? 'active' : ''}
					onClick={() => handleTabChange('past')}>
					지난 내역
				</div>
			</div>

			<div className="contract-list">
				{selectedTab === 'received' && (
					<div className="contract-item-category">
						<div
							className={subSelectedTab === 'all' ? 'active' : ''}
							onClick={() => handleSubTabChange('all')}>
							전체 {receivedAllCount}
						</div>
						<div
							className={subSelectedTab === 'pending' ? 'active' : ''}
							onClick={() => handleSubTabChange('pending')}>
							대기중 {receivedPendingCount}
						</div>
						<div
							className={subSelectedTab === 'negotiating' ? 'active' : ''}
							onClick={() => handleSubTabChange('negotiating')}>
							협상중 {receivedNegotiatingCount}
						</div>
						<div
							className={
								subSelectedTab === 'liked' ? 'active liked_tab' : 'liked_tab'
							}
							onClick={() => handleSubTabChange('liked')}>
							<div>관심</div>
							<div>
								<svg
									width="16"
									height="18"
									viewBox="0 1 16 16"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
										stroke="#A0A0A0"
										fill="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</div>
						</div>
					</div>
				)}

				{selectedTab === 'sent' && (
					<div className="contract-item-category">
						<div
							className={subSelectedTab === 'all' ? 'active' : ''}
							onClick={() => handleSubTabChange('all')}>
							전체 {sentAllCount}
						</div>
						<div
							className={subSelectedTab === 'pending' ? 'active' : ''}
							onClick={() => handleSubTabChange('pending')}>
							대기중 {sentPendingCount}
						</div>
						<div
							className={subSelectedTab === 'negotiating' ? 'active' : ''}
							onClick={() => handleSubTabChange('negotiating')}>
							협상중 {sentNegotiatingCount}
						</div>
						<div
							className={
								subSelectedTab === 'liked' ? 'active liked_tab' : 'liked_tab'
							}
							onClick={() => handleSubTabChange('liked')}>
							<div>관심</div>
							<div>
								<svg
									width="16"
									height="18"
									viewBox="0 1 16 16"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
										stroke="#A0A0A0"
										fill="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</div>
						</div>
					</div>
				)}

				{selectedTab === 'past' && (
					<div className="contract-item-category">
						<div
							className={subSelectedTab === 'all' ? 'active' : ''}
							onClick={() => handleSubTabChange('all')}>
							전체 {pastAllCount}
						</div>
						<div
							className={
								subSelectedTab === 'liked' ? 'active liked_tab' : 'liked_tab'
							}
							onClick={() => handleSubTabChange('liked')}>
							<div>관심</div>
							<div>
								<svg
									width="16"
									height="18"
									viewBox="0 1 16 16"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<path
										d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
										stroke="#A0A0A0"
										fill="white"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</div>
						</div>
					</div>
				)}

				{currentItems.length > 0 ? (
					currentItems.map((item) => {
						if (auth?.user?.userType !== 'tourCaddie') {
							return null
						}
						if (
							item.offer.contract_status === 'CONTRACT_PROPOSED' &&
							selectedTab !== 'received'
						) {
							return null
						}
						return (
							<>
								<div key={item.offer.id} className="contract-item">
									{/* 'received' 탭 내용 */}
									{selectedTab === 'received' && (
										<>
											<div className={styles.contractItem}>
												<div className="contract-item-header">
													<div
														className={`contract-item-header-detail ${styles.contractItemHeaderDetail}`}>
														<div>
															{formatContractDate(
																item.offer.created_at,
															)}
														</div>
														{item.offer.is_visited === false && (
															<div className="visited_icon">
																<svg
																	width="6"
																	height="6"
																	viewBox="0 0 6 6"
																	fill="none"
																	xmlns="http://www.w3.org/2000/svg">
																	<circle
																		cx="2.88574"
																		cy="2.73438"
																		r="2.5"
																		fill="#FF6969"
																	/>
																</svg>
															</div>
														)}
														{item.offer.post_id === null ? (
															<div
																className={`suggest_type direct_suggest ${styles.directSuggest}`}>
																<div>직접 제안자</div>
																<svg
																	width="11"
																	height="10"
																	viewBox="0 0 11 10"
																	fill="none"
																	xmlns="http://www.w3.org/2000/svg">
																	<path
																		fill-rule="evenodd"
																		clip-rule="evenodd"
																		d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																		fill="white"
																	/>
																</svg>
															</div>
														) : (
															<div className="suggest_type">
																<div>공고 제안자</div>
																<svg
																	width="11"
																	height="10"
																	viewBox="0 0 11 10"
																	fill="none"
																	xmlns="http://www.w3.org/2000/svg">
																	<path
																		fill-rule="evenodd"
																		clip-rule="evenodd"
																		d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																		fill="white"
																	/>
																</svg>
															</div>
														)}
													</div>
													<div className="contract-item-header-back">
														{!item.isFirstOffer && (
															<div
																className={styles.historyStatus}
																onClick={() => {
																	setHistoryModalData(
																		item.offerHistory,
																	)
																	setIsHistoryModalOpen(true)
																}}>
																<ArrowsRightLeftIcon
																	className={
																		styles.historyStatusIcon
																	}
																/>
																{item.offerHistory?.length}
															</div>
														)}
														<div>
															{item.offer.contract_status ===
																'PRE' && (
																<div className={styles.status}>
																	대기 중
																</div>
															)}
															{item.offer.contract_status ===
																'PROCEEDING' && (
																<div className={styles.status}>
																	협상 중
																</div>
															)}
															{item.offer.contract_status ===
																'REJECT' && (
																<div className={styles.status}>
																	거절한 제안
																</div>
															)}
															{item.offer.contract_status ===
																'REJECTED' && (
																<div className="refused">
																	거절된 제안
																</div>
															)}
															{item.offer.contract_status ===
																'CANCEL' && (
																<div className={styles.status}>
																	취소됨
																</div>
															)}
															{item.offer.contract_status ===
																'ACCEPT' && (
																<div className={styles.status}>
																	수락됨
																</div>
															)}
														</div>
														{selectedTab !== 'past' && (
															<div
																onClick={() =>
																	handleSvgClick(item.offer.id)
																}>
																<svg
																	width="16"
																	height="18"
																	viewBox="0 1 16 16"
																	fill="none"
																	xmlns="http://www.w3.org/2000/svg">
																	<path
																		d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
																		stroke="#A0A0A0"
																		fill={
																			likedContractIds.has(
																				item.offer.id,
																			)
																				? '#C5995C'
																				: 'none'
																		}
																		strokeLinecap="round"
																		strokeLinejoin="round"
																	/>
																</svg>
															</div>
														)}
													</div>
												</div>
												<div className="detailed-profile-link">
													프로필 상세
												</div>
												<div className="contract-item-body">
													<div>
														{item.offer.contract_status ===
														'CONTRACT_PROPOSED' ? (
															<>
																{item.targetUser?.profile_type && (
																	<img
																		src={
																			item.targetUser
																				.profile_type
																		}
																		alt={`${item.targetUser.name} 프로필`}
																		style={{
																			width: '48px',
																			height: '48px',
																			borderRadius: '50%',
																			objectFit: 'cover',
																		}}
																	/>
																)}
																{!item.targetUser?.profile_type && (
																	<div
																		style={{
																			width: '48px',
																			height: '48px',
																			borderRadius: '15px',
																			backgroundColor: '#eee',
																			display: 'flex',
																			alignItems: 'center',
																			justifyContent:
																				'center',
																			fontSize: '12px',
																			color: '#666',
																		}}>
																		<img
																			src="/images/Onboard-default-image.png"
																			style={{
																				width: '48px',
																				height: '48px',
																				objectFit: 'cover',
																			}}
																		/>
																	</div>
																)}
															</>
														) : (
															<>
																{item.user?.profile_type && (
																	<img
																		src={item.user.profile_type}
																		alt={`${item.user.name} 프로필`}
																		style={{
																			width: '48px',
																			height: '48px',
																			borderRadius: '50%',
																			objectFit: 'cover',
																		}}
																	/>
																)}
																{!item.user?.profile_type && (
																	<div
																		style={{
																			width: '48px',
																			height: '48px',
																			borderRadius: '15px',
																			backgroundColor: '#eee',
																			display: 'flex',
																			alignItems: 'center',
																			justifyContent:
																				'center',
																			fontSize: '12px',
																			color: '#666',
																		}}>
																		<img
																			src="/images/Onboard-default-image.png"
																			style={{
																				width: '48px',
																				height: '48px',
																				objectFit: 'cover',
																			}}
																		/>
																	</div>
																)}
															</>
														)}
													</div>
													<div>
														{item.offer.contract_status ===
														'CONTRACT_PROPOSED' ? (
															<div className="suggester_information">
																프로 / {item.targetUser?.name}
															</div>
														) : (
															<>
																{(item.user?.user_type ===
																	'tourCaddie' ||
																	item.user?.user_type ===
																		'houseCaddie') && (
																	<div className="suggester_information">
																		캐디 / {item.user?.name}
																	</div>
																)}
																{item.user?.user_type ===
																	'tourPro' && (
																	<div className="suggester_information">
																		프로 / {item.user?.name}
																	</div>
																)}
															</>
														)}
														<div className="tour-information">
															<div>
																{truncateText(
																	item.tour?.name,
																	20,
																) || '대회 미정'}
															</div>
															<div>
																{getTourDateString(
																	new Date(item.tour?.started_at),
																) || ''}
															</div>
														</div>
													</div>
													<div>
														<Link
															to={'/test/SuggestManagementDetailView'}
															onClick={() => {
																renewIsVisited(item.offer.id)
																saveOfferIdInSessionStorage(
																	item.offer.id,
																)
															}}>
															<svg
																width="6"
																height="11"
																viewBox="0 0 6 11"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	fill-rule="evenodd"
																	clip-rule="evenodd"
																	d="M5.85355 5.14645C6.04882 5.34171 6.04882 5.65829 5.85355 5.85355L0.853554 10.8536C0.658292 11.0488 0.341709 11.0488 0.146447 10.8536C-0.0488153 10.6583 -0.0488153 10.3417 0.146447 10.1464L4.79289 5.5L0.146447 0.853552C-0.0488156 0.65829 -0.0488156 0.341708 0.146447 0.146446C0.341709 -0.0488167 0.658292 -0.0488167 0.853553 0.146446L5.85355 5.14645Z"
																	fill="#A0A0A0"
																/>
															</svg>
														</Link>
													</div>
												</div>
												<div className="contract-item-footer">
													{item.offer.contract_type === 'single' && (
														<div>단기 계약(1개 대회)</div>
													)}
													{item.offer.contract_type === 'long_term' && (
														<div>
															장기 계약({item.tourLength}개 대회)
														</div>
													)}
													{item.offer.contract_type ===
														'year_first_half' && (
														<div>
															기간계약
															{item.tourLength === 0
																? '(상반기)'
																: '(' +
																	item.tourLength +
																	'개 대회' +
																	')'}
														</div>
													)}
													{item.offer.contract_type ===
														'year_second_half' && (
														<div>
															기간계약
															{item.tourLength === 0
																? '(하반기)'
																: '(' +
																	item.tourLength +
																	'개 대회' +
																	')'}
														</div>
													)}
													{item.offer.contract_type === 'both' && (
														<div>
															기간계약
															{item.tourLength === 0
																? '(상반기/하반기)'
																: '(' +
																	item.tourLength +
																	'개 대회' +
																	')'}
														</div>
													)}
													{item.domesticContract !== null && (
														<React.Fragment>
															<div>
																{item.domesticContract
																	.payrollCycles === 'weekly' ? (
																	<div>주급</div>
																) : (
																	<div>일시불제</div>
																)}
															</div>
															<div>
																{item.domesticContract.weeklySalaryCutThrough.toLocaleString() +
																	' 원'}
															</div>
														</React.Fragment>
													)}
													{item.domesticContract === null &&
														item.overseasContract !== null && (
															<React.Fragment>
																<div>
																	{item.overseasContract
																		.payrollCycles ===
																	'weekly' ? (
																		<div>주급</div>
																	) : (
																		<div>일시불제</div>
																	)}
																</div>
																<div>
																	{item.overseasContract.weeklySalaryCutThrough.toLocaleString() +
																		' 원'}
																</div>
															</React.Fragment>
														)}
													{item.domesticContract === null &&
														item.overseasContract === null && (
															<React.Fragment>
																<div>
																	{item.termContract
																		.payrollCycles ===
																	'weekly' ? (
																		<div>주급</div>
																	) : (
																		<div>일시불제</div>
																	)}
																</div>
																<div>
																	{item.termContract.salaryAmountForPeriod.toLocaleString() +
																		' 원'}
																</div>
															</React.Fragment>
														)}
												</div>
											</div>
											{selectedTab === 'received' &&
												auth?.user?.userType === 'tourCaddie' &&
												item.offer.contract_status ===
													'CONTRACT_PROPOSED' && (
													<div
														className={
															styles.alertContractPendingContainer
														}>
														<span
															className={
																styles.alertContractPendingText
															}>
															계약 제안이 왔어요! 3일내 계약을
															수락해주세요.
														</span>
														<button
															onClick={() =>
																handleContractClick(item)
															}
															className={
																styles.alertContractPendingButton
															}>
															상세보기
															<ChevronRightIcon
																className={
																	styles.alertContractPendingButtonIcon
																}
															/>
														</button>
													</div>
												)}
										</>
									)}
									{/* 'sent' 탭 내용 */}
									{selectedTab === 'sent' && (
										<div className={styles.contractItem}>
											<div className="contract-item-header">
												<div className="contract-item-header-detail">
													<div>
														{formatContractDate(item.offer.created_at)}
													</div>
													{item.offer.is_visited === false && (
														<div className="visited_icon">
															<svg
																width="6"
																height="6"
																viewBox="0 0 6 6"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<circle
																	cx="2.88574"
																	cy="2.73438"
																	r="2.5"
																	fill="#FF6969"
																/>
															</svg>
														</div>
													)}
													{item.offer.post_id === null ? (
														<div className="suggest_type direct_suggest">
															<div>직접 제안자</div>
															<svg
																width="11"
																height="10"
																viewBox="0 0 11 10"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	fill-rule="evenodd"
																	clip-rule="evenodd"
																	d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																	fill="white"
																/>
															</svg>
														</div>
													) : (
														<div className="suggest_type">
															<div>공고 제안자</div>
															<svg
																width="11"
																height="10"
																viewBox="0 0 11 10"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	fill-rule="evenodd"
																	clip-rule="evenodd"
																	d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																	fill="white"
																/>
															</svg>
														</div>
													)}
												</div>
												<div className="contract-item-header-back">
													{!item.isFirstOffer && (
														<div
															className={styles.historyStatus}
															onClick={() => {
																setHistoryModalData(
																	item.offerHistory,
																)
																setIsHistoryModalOpen(true)
															}}>
															<ArrowsRightLeftIcon
																className={styles.historyStatusIcon}
															/>
															{item.offerHistory?.length}
														</div>
													)}
													<div>
														{item.offer.contract_status === 'PRE' && (
															<div className={styles.status}>
																대기 중
															</div>
														)}
														{item.offer.contract_status ===
															'PROCEEDING' && (
															<div className={styles.status}>
																협상 중
															</div>
														)}
														{item.offer.contract_status === 'REJECT' &&
															item.offer.user_id === auth.user.id && (
																<div className="refused">
																	거절된 제안
																</div>
															)}
														{item.offer.contract_status ===
															'REJECT' && (
															<div className={styles.status}>
																거절한 제안
															</div>
														)}
														{item.offer.contract_status ===
															'REJECTED' && (
															<div className="refused">
																거절된 제안
															</div>
														)}
														{item.offer.contract_status ===
															'CANCEL' && (
															<div className={styles.status}>
																취소됨
															</div>
														)}
														{item.offer.contract_status ===
															'ACCEPT' && (
															<div className={styles.status}>
																수락됨
															</div>
														)}
													</div>
													{selectedTab !== 'past' && (
														<div
															onClick={() =>
																handleSvgClick(item.offer.id)
															}>
															<svg
																width="16"
																height="18"
																viewBox="0 1 16 16"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
																	stroke="#A0A0A0"
																	fill={
																		likedContractIds.has(
																			item.offer.id,
																		)
																			? '#C5995C'
																			: 'none'
																	}
																	strokeLinecap="round"
																	strokeLinejoin="round"
																/>
															</svg>
														</div>
													)}
												</div>
											</div>
											<div className="detailed-profile-link">프로필 상세</div>
											<div className="contract-item-body">
												<div>
													{item.targetUser?.profile_type && (
														<img
															src={item.targetUser.profile_type}
															alt={`${item.targetUser.name} 프로필`}
															style={{
																width: '48px',
																height: '48px',
																borderRadius: '50%',
																objectFit: 'cover',
															}}
														/>
													)}
													{!item.targetUser?.profile_type && (
														<div
															style={{
																width: '48px',
																height: '48px',
																borderRadius: '15px',
																backgroundColor: '#eee',
																display: 'flex',
																alignItems: 'center',
																justifyContent: 'center',
																fontSize: '12px',
																color: '#666',
															}}>
															<img
																src="/images/Onboard-default-image.png"
																style={{
																	width: '48px',
																	height: '48px',
																	objectFit: 'cover',
																}}
															/>
														</div>
													)}
												</div>
												<div>
													{(item.targetUser?.user_type === 'tourCaddie' ||
														item.targetUser?.user_type ===
															'houseCaddie') && (
														<div className="suggester_information">
															캐디 / {item.targetUser?.name}
														</div>
													)}
													{item.targetUser?.user_type === 'tourPro' && (
														<div className="suggester_information">
															프로 / {item.targetUser?.name}
														</div>
													)}
													<div className="tour-information">
														<div>
															{truncateText(item.tour?.name, 20) ||
																'대회 미정'}
														</div>
														<div>
															{getTourDateString(
																new Date(item.tour?.started_at),
															) || ''}
														</div>
													</div>
												</div>
												<div>
													<Link
														to={'/test/SuggestManagementDetailView'}
														onClick={() => {
															renewIsVisited(item.offer.id)
															saveOfferIdInSessionStorage(
																item.offer.id,
															)
														}}>
														<svg
															width="6"
															height="11"
															viewBox="0 0 6 11"
															fill="none"
															xmlns="http://www.w3.org/2000/svg">
															<path
																fill-rule="evenodd"
																clip-rule="evenodd"
																d="M5.85355 5.14645C6.04882 5.34171 6.04882 5.65829 5.85355 5.85355L0.853554 10.8536C0.658292 11.0488 0.341709 11.0488 0.146447 10.8536C-0.0488153 10.6583 -0.0488153 10.3417 0.146447 10.1464L4.79289 5.5L0.146447 0.853552C-0.0488156 0.65829 -0.0488156 0.341708 0.146447 0.146446C0.341709 -0.0488167 0.658292 -0.0488167 0.853553 0.146446L5.85355 5.14645Z"
																fill="#A0A0A0"
															/>
														</svg>
													</Link>
												</div>
											</div>
											<div className="contract-item-footer">
												{item.offer.contract_type === 'single' && (
													<div>단기 계약(1개 대회)</div>
												)}
												{item.offer.contract_type === 'long_term' && (
													<div>장기 계약({item.tourLength}개 대회)</div>
												)}
												{item.offer.contract_type === 'year_first_half' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(상반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.offer.contract_type ===
													'year_second_half' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(하반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.offer.contract_type === 'both' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(상반기/하반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.domesticContract !== null && (
													<React.Fragment>
														<div>
															{item.domesticContract.payrollCycles ===
															'weekly' ? (
																<div>주급</div>
															) : (
																<div>일시불제</div>
															)}
														</div>
														<div>
															{item.domesticContract.weeklySalaryCutThrough.toLocaleString() +
																' 원'}
														</div>
													</React.Fragment>
												)}
												{item.domesticContract === null &&
													item.overseasContract !== null && (
														<React.Fragment>
															<div>
																{item.overseasContract
																	.payrollCycles === 'weekly' ? (
																	<div>주급</div>
																) : (
																	<div>일시불제</div>
																)}
															</div>
															<div>
																{item.overseasContract.weeklySalaryCutThrough.toLocaleString() +
																	' 원'}
															</div>
														</React.Fragment>
													)}
												{item.domesticContract === null &&
													item.overseasContract === null && (
														<React.Fragment>
															<div>
																{item.termContract.payrollCycles ===
																'weekly' ? (
																	<div>주급</div>
																) : (
																	<div>일시불제</div>
																)}
															</div>
															<div>
																{item.termContract.salaryAmountForPeriod.toLocaleString() +
																	' 원'}
															</div>
														</React.Fragment>
													)}
											</div>
										</div>
									)}
									{/* 'past' 탭 내용 */}
									{selectedTab === 'past' && (
										<div className={styles.contractItem}>
											<div className="contract-item-header">
												<div className="contract-item-header-detail">
													<div>
														{formatContractDate(item.offer.created_at)}
													</div>
													{item.offer.is_visited === false && (
														<div className="visited_icon">
															<svg
																width="6"
																height="6"
																viewBox="0 0 6 6"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<circle
																	cx="2.88574"
																	cy="2.73438"
																	r="2.5"
																	fill="#FF6969"
																/>
															</svg>
														</div>
													)}
													{item.offer.post_id === null ? (
														<div className="suggest_type direct_suggest">
															<div>직접 제안자</div>
															<svg
																width="11"
																height="10"
																viewBox="0 0 11 10"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	fill-rule="evenodd"
																	clip-rule="evenodd"
																	d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																	fill="white"
																/>
															</svg>
														</div>
													) : (
														<div className="suggest_type">
															<div>공고 제안자</div>
															<svg
																width="11"
																height="10"
																viewBox="0 0 11 10"
																fill="none"
																xmlns="http://www.w3.org/2000/svg">
																<path
																	fill-rule="evenodd"
																	clip-rule="evenodd"
																	d="M3.7155 0.899378C4.12759 0.425466 4.73572 0.125 5.41406 0.125C6.09237 0.125 6.70048 0.425436 7.11256 0.899307C7.73911 0.855532 8.38167 1.07308 8.86138 1.55279C9.34108 2.03249 9.55863 2.67504 9.51486 3.3016C9.98867 3.71368 10.2891 4.32174 10.2891 5C10.2891 5.67838 9.98856 6.28655 9.51459 6.69864C9.55827 7.32509 9.34072 7.96751 8.86109 8.44713C8.38147 8.92675 7.73906 9.14431 7.11261 9.10063C6.70052 9.57454 6.0924 9.875 5.41406 9.875C4.73576 9.875 4.12766 9.57457 3.71558 9.10071C3.08902 9.14449 2.44646 8.92694 1.96675 8.44723C1.48704 7.96752 1.26949 7.32496 1.31327 6.69841C0.839455 6.28632 0.539062 5.67826 0.539062 5C0.539062 4.32171 0.839486 3.71361 1.31334 3.30153C1.26961 2.67502 1.48717 2.03254 1.96683 1.55287C2.4465 1.0732 3.089 0.855647 3.7155 0.899378ZM7.21921 4.09296C7.33959 3.92443 7.30056 3.69023 7.13203 3.56985C6.9635 3.44947 6.72929 3.48851 6.60891 3.65704L4.99121 5.92182L4.17923 5.10984C4.03278 4.96339 3.79534 4.96339 3.6489 5.10984C3.50245 5.25628 3.50245 5.49372 3.6489 5.64016L4.7739 6.76517C4.85184 6.84311 4.96014 6.88281 5.06999 6.87372C5.17985 6.86463 5.28014 6.80766 5.34421 6.71796L7.21921 4.09296Z"
																	fill="white"
																/>
															</svg>
														</div>
													)}
												</div>
												<div className="contract-item-header-back">
													{!item.isFirstOffer && (
														<div
															className={styles.historyStatus}
															onClick={() => {
																setHistoryModalData(
																	item.offerHistory,
																)
																setIsHistoryModalOpen(true)
															}}>
															<ArrowsRightLeftIcon
																className={styles.historyStatusIcon}
															/>
															{item.offerHistory?.length}
														</div>
													)}
													<div>
														{item.offer.contract_status === 'REJECT' &&
															(item.offer.user_id === auth.user.id ? (
																<div className="refused">
																	거절된 제안
																</div>
															) : (
																<div className={styles.status}>
																	거절한 제안
																</div>
															))}

														{item.offer.contract_status ===
															'REJECTED' && (
															<div className="refused">
																거절된 제안
															</div>
														)}
														{item.offer.contract_status ===
															'CANCEL' && (
															<div className={styles.status}>
																취소됨
															</div>
														)}
														{item.offer.contract_status ===
															'OUTDATED' && (
															<div className={styles.status}>
																기간 만료
															</div>
														)}
													</div>
													<div
														onClick={() =>
															handleSvgClick(item.offer.id)
														}>
														<svg
															width="16"
															height="18"
															viewBox="0 1 16 16"
															fill="none"
															xmlns="http://www.w3.org/2000/svg">
															<path
																d="M8.71308 1.19384C8.48883 0.503094 7.51158 0.503094 7.28658 1.19384L6.14733 4.69934C6.09826 4.84983 6.00284 4.98094 5.87472 5.07389C5.74660 5.16685 5.59236 5.21689 5.43408 5.21684H1.74858C1.02258 5.21684 0.719577 6.14684 1.30758 6.57434L4.28958 8.74034C4.41767 8.83347 4.513 8.96474 4.56191 9.11537C4.61081 9.266 4.61079 9.42824 4.56183 9.57884L3.42333 13.0843C3.19833 13.7751 3.98958 14.3503 4.57683 13.9228L7.55883 11.7568C7.68699 11.6637 7.84137 11.6135 7.99983 11.6135C8.15828 11.6135 8.31266 11.6637 8.44083 11.7568L11.4228 13.9228C12.0101 14.3503 12.8013 13.7758 12.5763 13.0843L11.4378 9.57884C11.3889 9.42824 11.3888 9.266 11.4377 9.11537C11.4867 8.96474 11.582 8.83347 11.7101 8.74034L14.6921 6.57434C15.2793 6.14684 14.9778 5.21684 14.2511 5.21684H10.5648C10.4067 5.21673 10.2526 5.16662 10.1246 5.07367C9.99667 4.98073 9.90136 4.84971 9.85233 4.69934L8.71308 1.19384Z"
																stroke="#A0A0A0"
																fill={
																	likedContractIds.has(
																		item.offer.id,
																	)
																		? '#C5995C'
																		: 'none'
																}
																strokeLinecap="round"
																strokeLinejoin="round"
															/>
														</svg>
													</div>
												</div>
											</div>
											<div className="detailed-profile-link">프로필 상세</div>
											<div className="contract-item-body">
												<div>
													{selectedTab === 'received' &&
														item.user?.profile_type && (
															<img
																src={item.user.profile_type}
																alt={`${item.user.name} 프로필`}
																style={{
																	width: '48px',
																	height: '48px',
																	borderRadius: '50%',
																	objectFit: 'cover',
																}}
															/>
														)}
													{selectedTab === 'sent' &&
														item.targetUser?.profile_type && (
															<img
																src={item.targetUser.profile_type}
																alt={`${item.targetUser.name} 프로필`}
																style={{
																	width: '48px',
																	height: '48px',
																	borderRadius: '50%',
																	objectFit: 'cover',
																}}
															/>
														)}
													{((selectedTab === 'received' &&
														!item.user?.profile_type) ||
														(selectedTab === 'sent' &&
															!item.targetUser?.profile_type)) && (
														<div
															style={{
																width: '48px',
																height: '48px',
																borderRadius: '15px',
																backgroundColor: '#eee',
																display: 'flex',
																alignItems: 'center',
																justifyContent: 'center',
																fontSize: '12px',
																color: '#666',
															}}>
															<img
																src="/images/Onboard-default-image.png"
																style={{
																	width: '48px',
																	height: '48px',
																	objectFit: 'cover',
																}}
															/>
														</div>
													)}
													{selectedTab === 'past' &&
														(item.offer.target_user_id ===
														auth.user.id ? (
															item.user?.profile_type ? (
																<img
																	src={item.user.profile_type}
																	alt={`${item.user.name} 프로필`}
																	style={{
																		width: '48px',
																		height: '48px',
																		borderRadius: '50%',
																		objectFit: 'cover',
																	}}
																/>
															) : (
																<div
																	style={{
																		width: '48px',
																		height: '48px',
																		borderRadius: '15px',
																		backgroundColor: '#eee',
																		display: 'flex',
																		alignItems: 'center',
																		justifyContent: 'center',
																		fontSize: '12px',
																		color: '#666',
																	}}>
																	<img
																		src="/images/Onboard-default-image.png"
																		style={{
																			width: '48px',
																			height: '48px',
																			objectFit: 'cover',
																		}}
																	/>
																</div>
															)
														) : item.targetUser?.profile_type ? ( // 수정됨
															<img
																src={item.targetUser.profile_type} // 수정됨
																alt={`${item.targetUser.name} 프로필`} // 수정됨
																style={{
																	width: '48px',
																	height: '48px',
																	borderRadius: '50%',
																	objectFit: 'cover',
																}}
															/>
														) : (
															<div
																style={{
																	width: '48px',
																	height: '48px',
																	borderRadius: '15px',
																	backgroundColor: '#eee',
																	display: 'flex',
																	alignItems: 'center',
																	justifyContent: 'center',
																	fontSize: '12px',
																	color: '#666',
																}}>
																<img
																	src="/images/Onboard-default-image.png"
																	style={{
																		width: '48px',
																		height: '48px',
																		objectFit: 'cover',
																	}}
																/>
															</div>
														))}
												</div>
												<div>
													<div className="suggester_information">
														{selectedTab === 'received' &&
															`${item.user?.user_type === 'houseCaddie' || item.user?.user_type === 'tourCaddie' ? '캐디' : item.user?.user_type === 'tourPro' ? '프로' : item.user?.user_type} / ${item.user?.name}`}
														{selectedTab === 'sent' &&
															`${item.targetUser?.user_type === 'houseCaddie' || item.targetUser?.user_type === 'tourCaddie' ? '캐디' : item.targetUser?.user_type === 'tourPro' ? '프로' : item.targetUser?.user_type} / ${item.targetUser?.name}`}{' '}
														{selectedTab === 'past' &&
															(item.offer.target_user_id ===
															auth.user.id
																? `${item.user?.user_type === 'houseCaddie' || item.user?.user_type === 'tourCaddie' ? '캐디' : item.user?.user_type === 'tourPro' ? '프로' : item.user?.user_type} / ${item.user?.name}`
																: `${item.targetUser?.user_type === 'houseCaddie' || item.targetUser?.user_type === 'tourCaddie' ? '캐디' : item.targetUser?.user_type === 'tourPro' ? '프로' : item.targetUser?.user_type} / ${item.targetUser?.name}`)}{' '}
													</div>
													<div className="tour-information">
														<div>
															{truncateText(item.tour?.name, 20) ||
																'대회 미정'}
														</div>
														<div>
															{getTourDateString(
																new Date(item.tour?.started_at),
															) || ''}
														</div>
													</div>
												</div>
												<div>
													<Link
														to={'/test/SuggestManagementDetailView'}
														onClick={() => {
															renewIsVisited(item.offer.id)
															saveOfferIdInSessionStorage(
																item.offer.id,
															)
														}}>
														<svg
															width="6"
															height="11"
															viewBox="0 0 6 11"
															fill="none"
															xmlns="http://www.w3.org/2000/svg">
															<path
																fill-rule="evenodd"
																clip-rule="evenodd"
																d="M5.85355 5.14645C6.04882 5.34171 6.04882 5.65829 5.85355 5.85355L0.853554 10.8536C0.658292 11.0488 0.341709 11.0488 0.146447 10.8536C-0.0488153 10.6583 -0.0488153 10.3417 0.146447 10.1464L4.79289 5.5L0.146447 0.853552C-0.0488156 0.65829 -0.0488156 0.341708 0.146447 0.146446C0.341709 -0.0488167 0.658292 -0.0488167 0.853553 0.146446L5.85355 5.14645Z"
																fill="#A0A0A0"
															/>
														</svg>
													</Link>
												</div>
											</div>
											<div className="contract-item-footer">
												{item.offer.contract_type === 'single' && (
													<div>단기 계약(1개 대회)</div>
												)}
												{item.offer.contract_type === 'long_term' && (
													<div>장기 계약({item.tourLength}개 대회)</div>
												)}
												{item.offer.contract_type === 'year_first_half' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(상반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.offer.contract_type ===
													'year_second_half' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(하반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.offer.contract_type === 'both' && (
													<div>
														기간계약
														{item.tourLength === 0
															? '(상반기/하반기)'
															: '(' +
																item.tourLength +
																'개 대회' +
																')'}
													</div>
												)}
												{item.domesticContract !== null && (
													<React.Fragment>
														<div>
															{item.domesticContract.payrollCycles ===
															'weekly' ? (
																<div>주급</div>
															) : (
																<div>일시불제</div>
															)}
														</div>
														<div>
															{item.domesticContract.weeklySalaryCutThrough.toLocaleString() +
																' 원'}
														</div>
													</React.Fragment>
												)}
												{item.domesticContract === null &&
													item.overseasContract !== null && (
														<React.Fragment>
															<div>
																{item.overseasContract
																	.payrollCycles === 'weekly' ? (
																	<div>주급</div>
																) : (
																	<div>일시불제</div>
																)}
															</div>
															<div>
																{item.overseasContract.weeklySalaryCutThrough.toLocaleString() +
																	' 원'}
															</div>
														</React.Fragment>
													)}
												{item.domesticContract === null &&
													item.overseasContract === null && (
														<React.Fragment>
															<div>
																{item.termContract.payrollCycles ===
																'weekly' ? (
																	<div>주급</div>
																) : (
																	<div>일시불제</div>
																)}
															</div>
															<div>
																{item.termContract.salaryAmountForPeriod.toLocaleString() +
																	' 원'}
															</div>
														</React.Fragment>
													)}
											</div>
										</div>
									)}
								</div>
							</>
						)
					})
				) : (
					<div className="no-contracts-message">
						{selectedTab === 'received' && (
							<div className="no-contract-container">
								<div className="no_contract_title">받은 제안이 아직 없어요.</div>
								<div className="no-contract-body">
									<Link to={'/test/JobPostFirstPageView'}>
										<div>
											<div>여러 캐디 지원자를 받아보고 싶어요</div>
											<div className="no_contract_body_low">
												<div>
													<svg
														width="13"
														height="14"
														viewBox="0 0 13 14"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															d="M12.1765 1.32349C11.5785 0.725502 10.609 0.725502 10.011 1.32349L9.336 1.9985L11.5015 4.16402L12.1765 3.48901C12.7745 2.89102 12.7745 1.92148 12.1765 1.32349Z"
															fill="white"
														/>
														<path
															d="M10.8828 4.78273L8.71728 2.61722L1.62929 9.70521C1.2695 10.065 1.00502 10.5088 0.859757 10.9964L0.393219 12.5626C0.347357 12.7166 0.389559 12.8833 0.503152 12.9969C0.616744 13.1104 0.783453 13.1527 0.937411 13.1068L2.5036 12.6402C2.99125 12.495 3.43502 12.2305 3.79481 11.8707L10.8828 4.78273Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>공고 작성 바로가기</div>
											</div>
										</div>
									</Link>
									<Link to={'/search/talent'}>
										<div>
											<div>직접 캐디에게 제안하고 싶어요</div>
											<div className="find_member">
												<div>
													<svg
														width="13"
														height="12"
														viewBox="0 0 13 12"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															fill-rule="evenodd"
															clip-rule="evenodd"
															d="M5.625 1.1875C3.45038 1.1875 1.6875 2.95038 1.6875 5.125C1.6875 7.29962 3.45038 9.0625 5.625 9.0625C6.71243 9.0625 7.69621 8.62226 8.40923 7.90923C9.12226 7.19621 9.5625 6.21243 9.5625 5.125C9.5625 2.95038 7.79962 1.1875 5.625 1.1875ZM0.8125 5.125C0.8125 2.46713 2.96713 0.3125 5.625 0.3125C8.28287 0.3125 10.4375 2.46713 10.4375 5.125C10.4375 6.29623 10.0187 7.37028 9.32329 8.20457L12.0594 10.9406C12.2302 11.1115 12.2302 11.3885 12.0594 11.5594C11.8885 11.7302 11.6115 11.7302 11.4406 11.5594L8.70457 8.82329C7.87028 9.51865 6.79623 9.9375 5.625 9.9375C2.96713 9.9375 0.8125 7.78287 0.8125 5.125Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>인재탐색 시작하기</div>
											</div>
										</div>
									</Link>
								</div>
							</div>
						)}
						{selectedTab === 'sent' && (
							<div className="no-contract-container">
								<div className="no_contract_title">보낸 제안이 아직 없어요.</div>
								<div className="no-contract-body">
									<Link to={'/test/JobPostFirstPageView'}>
										<div>
											<div>여러 캐디 지원자를 받아보고 싶어요</div>
											<div className="no_contract_body_low">
												<div>
													<svg
														width="13"
														height="14"
														viewBox="0 0 13 14"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															d="M12.1765 1.32349C11.5785 0.725502 10.609 0.725502 10.011 1.32349L9.336 1.9985L11.5015 4.16402L12.1765 3.48901C12.7745 2.89102 12.7745 1.92148 12.1765 1.32349Z"
															fill="white"
														/>
														<path
															d="M10.8828 4.78273L8.71728 2.61722L1.62929 9.70521C1.2695 10.065 1.00502 10.5088 0.859757 10.9964L0.393219 12.5626C0.347357 12.7166 0.389559 12.8833 0.503152 12.9969C0.616744 13.1104 0.783453 13.1527 0.937411 13.1068L2.5036 12.6402C2.99125 12.495 3.43502 12.2305 3.79481 11.8707L10.8828 4.78273Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>공고 작성 바로가기</div>
											</div>
										</div>
									</Link>
									<Link to={'/'}>
										<div>
											<div>직접 캐디에게 제안하고 싶어요</div>
											<div className="find_member">
												<div>
													<svg
														width="13"
														height="12"
														viewBox="0 0 13 12"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															fill-rule="evenodd"
															clip-rule="evenodd"
															d="M5.625 1.1875C3.45038 1.1875 1.6875 2.95038 1.6875 5.125C1.6875 7.29962 3.45038 9.0625 5.625 9.0625C6.71243 9.0625 7.69621 8.62226 8.40923 7.90923C9.12226 7.19621 9.5625 6.21243 9.5625 5.125C9.5625 2.95038 7.79962 1.1875 5.625 1.1875ZM0.8125 5.125C0.8125 2.46713 2.96713 0.3125 5.625 0.3125C8.28287 0.3125 10.4375 2.46713 10.4375 5.125C10.4375 6.29623 10.0187 7.37028 9.32329 8.20457L12.0594 10.9406C12.2302 11.1115 12.2302 11.3885 12.0594 11.5594C11.8885 11.7302 11.6115 11.7302 11.4406 11.5594L8.70457 8.82329C7.87028 9.51865 6.79623 9.9375 5.625 9.9375C2.96713 9.9375 0.8125 7.78287 0.8125 5.125Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>인재탐색 시작하기</div>
											</div>
										</div>
									</Link>
								</div>
							</div>
						)}
						{selectedTab === 'past' && (
							<div className="no-contract-container">
								<div className="no_contract_title">지난 내역이 아직 없어요.</div>
								<div className="no-contract-body">
									<Link to={'/test/JobPostFirstPageView'}>
										<div>
											<div>여러 캐디 지원자를 받아보고 싶어요</div>
											<div className="no_contract_body_low">
												<div>
													<svg
														width="13"
														height="14"
														viewBox="0 0 13 14"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															d="M12.1765 1.32349C11.5785 0.725502 10.609 0.725502 10.011 1.32349L9.336 1.9985L11.5015 4.16402L12.1765 3.48901C12.7745 2.89102 12.7745 1.92148 12.1765 1.32349Z"
															fill="white"
														/>
														<path
															d="M10.8828 4.78273L8.71728 2.61722L1.62929 9.70521C1.2695 10.065 1.00502 10.5088 0.859757 10.9964L0.393219 12.5626C0.347357 12.7166 0.389559 12.8833 0.503152 12.9969C0.616744 13.1104 0.783453 13.1527 0.937411 13.1068L2.5036 12.6402C2.99125 12.495 3.43502 12.2305 3.79481 11.8707L10.8828 4.78273Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>공고 작성 바로가기</div>
											</div>
										</div>
									</Link>
									<Link to={'/'}>
										<div>
											<div>직접 캐디에게 제안하고 싶어요</div>
											<div className="find_member">
												<div>
													<svg
														width="13"
														height="12"
														viewBox="0 0 13 12"
														fill="none"
														xmlns="http://www.w3.org/2000/svg">
														<path
															fill-rule="evenodd"
															clip-rule="evenodd"
															d="M5.625 1.1875C3.45038 1.1875 1.6875 2.95038 1.6875 5.125C1.6875 7.29962 3.45038 9.0625 5.625 9.0625C6.71243 9.0625 7.69621 8.62226 8.40923 7.90923C9.12226 7.19621 9.5625 6.21243 9.5625 5.125C9.5625 2.95038 7.79962 1.1875 5.625 1.1875ZM0.8125 5.125C0.8125 2.46713 2.96713 0.3125 5.625 0.3125C8.28287 0.3125 10.4375 2.46713 10.4375 5.125C10.4375 6.29623 10.0187 7.37028 9.32329 8.20457L12.0594 10.9406C12.2302 11.1115 12.2302 11.3885 12.0594 11.5594C11.8885 11.7302 11.6115 11.7302 11.4406 11.5594L8.70457 8.82329C7.87028 9.51865 6.79623 9.9375 5.625 9.9375C2.96713 9.9375 0.8125 7.78287 0.8125 5.125Z"
															fill="white"
														/>
													</svg>
												</div>
												<div>인재탐색 시작하기</div>
											</div>
										</div>
									</Link>
								</div>
							</div>
						)}
					</div>
				)}
			</div>

			{totalPages > 1 && (
				<div className="pagination">
					{/* 이전 페이지 그룹 버튼 */}
					{currentPageGroupStart !== 1 && ( // currentPageGroupStart가 1이 아닐 때만 보임
						<button className="previous_button" onClick={goToPrevPageGroup}>
							<svg
								width="10"
								height="10"
								viewBox="0 0 10 10"
								fill="none"
								xmlns="http://www.w3.org/2000/svg">
								<g transform="rotate(180 5 5)">
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M5.74686 4.69064C5.91771 4.8615 5.91771 5.1385 5.74686 5.30936L1.37186 9.68436C1.20101 9.85521 0.923995 9.85521 0.753141 9.68436C0.582286 9.5135 0.582286 9.2365 0.753141 9.06564L4.81878 5L0.753141 0.934359C0.582287 0.763505 0.582287 0.486495 0.753141 0.315641C0.923996 0.144786 1.20101 0.144786 1.37186 0.315641L5.74686 4.69064Z"
										fill="#A0A0A0"
									/>
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M9.24686 4.69064C9.41771 4.8615 9.91771 5.1385 9.24686 5.30936L4.87186 9.68436C4.70101 9.85521 4.424 9.85521 4.25314 9.68436C4.08229 9.5135 4.08229 9.2365 4.25314 9.06564L8.31878 5L4.25314 0.934359C4.08229 0.763505 4.08229 0.486495 4.25314 0.315641C4.424 0.144787 4.70101 0.144787 4.87186 0.315641L9.24686 4.69064Z"
										fill="#A0A0A0"
									/>
								</g>
							</svg>
						</button>
					)}

					{pageNumbers.map((number) => (
						<button
							key={number}
							onClick={() => paginate(number)}
							className={currentPage === number ? 'active' : ''}>
							{number}
						</button>
					))}

					{/* 다음 페이지 그룹 버튼 */}
					{currentPageGroupStart + pageGroupSize - 1 < totalPages && ( // 마지막 페이지 그룹이 아닐 때만 보임
						<button className="next_button" onClick={goToNextPageGroup}>
							<svg
								width="10"
								height="10"
								viewBox="0 0 10 10"
								fill="none"
								xmlns="http://www.w3.org/2000/svg">
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M5.74686 4.69064C5.91771 4.8615 5.91771 5.1385 5.74686 5.30936L1.37186 9.68436C1.20101 9.85521 0.923995 9.85521 0.753141 9.68436C0.582286 9.5135 0.582286 9.2365 0.753141 9.06564L4.81878 5L0.753141 0.934359C0.582287 0.763505 0.582287 0.486495 0.753141 0.315641C0.923996 0.144786 1.20101 0.144786 1.37186 0.315641L5.74686 4.69064Z"
									fill="#A0A0A0"
								/>
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M9.24686 4.69064C9.41771 4.8615 9.41771 5.1385 9.24686 5.30936L4.87186 9.68436C4.70101 9.85521 4.424 9.85521 4.25314 9.68436C4.08229 9.5135 4.08229 9.2365 4.25314 9.06564L8.31878 5L4.25314 0.934359C4.08229 0.763505 4.08229 0.486495 4.25314 0.315641C4.424 0.144787 4.70101 0.144787 4.87186 0.315641L9.24686 4.69064Z"
									fill="#A0A0A0"
								/>
							</svg>
						</button>
					)}
				</div>
			)}
		</div>
	)
}
