import React from 'react'
import styles from './PaymentManageDefaultPage.module.scss'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { ArrowsUpDownIcon } from '@heroicons/react/24/solid'
import { useState, useEffect, useMemo } from 'react'
import Pagination from '../../components/Pagination/Pagination'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const PaymentManageDefaultPage = () => {
	const [tabIndex, setTabIndex] = useState('전체')
	const [sortIndex, setSortIndex] = useState('최신순')
	const [currentPage, setCurrentPage] = useState(1)
	const [itemsPerPage] = useState(5)
	const [beforeAdjustCount, setBeforeAdjustCount] = useState(0)
	const [beforeDepositCount, setBeforeDepositCount] = useState(0)
	const [afterDepositCount, setAfterDepositCount] = useState(0)
	const [afterPaymentCount, setAfterPaymentCount] = useState(0)
	const [paymentManageIntialData, setPaymentManageIntialData] = useState([])
	const [paymentManageProcessedData, setPaymentManageProcessedData] = useState([])
	const [filteredItems, setFilteredItems] = useState([])
	const [sortedItems, setSortedItems] = useState([])
	const navigate = useNavigate()

	// 샘플 데이터 (실제로는 API에서 가져올 데이터)

	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	const fetchPaymentManageItems = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/payment/my-payments`, {
				headers: {
					Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
				},
			})
			console.log('response : ', response.data)
			console.log('contracts 데이터 구조:', response.data.contracts)
			if (response.data.contracts && response.data.contracts.length > 0) {
				console.log(
					'첫 번째 contract 객체의 모든 키:',
					Object.keys(response.data.contracts[0]),
				)
			}
			setPaymentManageIntialData(response.data.contracts)
		} catch (error) {
			console.error('Payment manage items fetch error:', error)
			return []
		}
	}

	useEffect(() => {
		const processingPaymentManageIntialData = () => {
			console.log('처리할 원본 데이터:', paymentManageIntialData)

			if (!paymentManageIntialData || paymentManageIntialData.length === 0) {
				console.log('처리할 데이터가 없습니다.')
				return
			}

			const processedItems = paymentManageIntialData.map((item, index) => {
				let idx = index + 1
				console.log(`처리 중인 아이템 ${index}:`, item)
				let contractStartDate, contractEndDate

				const startDate = new Date(item.tourStartDate)
				const endDate = new Date(item.tourEndDate)
				if (
					item?.contractType === 'year_second_half' ||
					item?.contractType === 'year_first_half' ||
					item?.contractType === 'both'
				) {
					contractStartDate = new Date(item.contractStartDate)
					contractEndDate = new Date(item.contractEndDate)
				}
				let paymentStatus = ''
				if (item?.contractPayment?.paymentStatus === 'SETTLEMENT_PENDING') {
					paymentStatus = '정산전'
				} else if (item?.contractPayment?.paymentStatus === 'WAITING_FOR_PAYMENT') {
					paymentStatus = '입금대기'
				} else if (item?.contractPayment?.paymentStatus === 'PAYMENT_COMPLETED') {
					paymentStatus = '입금완료'
				} else if (item?.contractPayment?.paymentStatus === 'PAYMENT_DISBURSED') {
					paymentStatus = '지급완료'
				} else {
					paymentStatus = '에러'
				}

				const formatDate = (date) => {
					const year = date.getFullYear()
					const month = String(date.getMonth() + 1).padStart(2, '0')
					const day = String(date.getDate()).padStart(2, '0')
					return `${year}-${month}-${day}`
				}

				let processedItem = {}

				if (
					item?.contractType === 'year_second_half' ||
					item?.contractType === 'year_first_half' ||
					item?.contractType === 'both'
				) {
					processedItem = {
						id: idx,
						type:
							item?.counterpartyProfile?.profile_type === 'tourCaddie'
								? '투어캐디'
								: item?.counterpartyProfile?.profile_type === 'tourPro'
									? '투어프로'
									: '',
						title:
							item?.contractType === 'year_second_half'
								? '기간계약(하반기)'
								: item?.contractType === 'year_first_half'
									? '기간계약(상반기)'
									: '기간계약(상반기/하반기)',
						caddieName: item?.counterpartyProfile?.name,
						tourDate: `${formatDate(contractStartDate)} ~ ${formatDate(contractEndDate)}`,
						status: paymentStatus,
						contractPayment: item?.contractPayment,
					}
				} else {
					processedItem = {
						id: idx,
						type:
							item?.counterpartyProfile?.profile_type === 'tourCaddie'
								? '투어캐디'
								: item?.counterpartyProfile?.profile_type === 'tourPro'
									? '투어프로'
									: '',
						title: item?.tourName,
						caddieName: item?.counterpartyProfile?.name,
						tourDate: `${formatDate(startDate)} ~ ${formatDate(endDate)}`,
						status: paymentStatus,
						contractPayment: item?.contractPayment,
					}
				}

				console.log(`처리된 아이템 ${index}:`, processedItem)
				return processedItem
			})

			console.log('최종 처리된 데이터:', processedItems)
			setPaymentManageProcessedData(processedItems)
		}
		processingPaymentManageIntialData()
	}, [paymentManageIntialData])

	// paymentManageProcessedData가 업데이트될 때마다 확인
	useEffect(() => {
		console.log('paymentManageProcessedData 업데이트됨:', paymentManageProcessedData)
	}, [paymentManageProcessedData])

	useEffect(() => {
		fetchPaymentManageItems()
	}, [])

	// const sampleItems = useMemo(() => {
	// 	const items = []

	// 	// 골프투어 데이터 (70개)
	// 	for (let i = 0; i < 70; i++) {
	// 		const startDate = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
	// 		const duration = Math.floor(Math.random() * 5) + 1 // 1~5일 기간
	// 		const endDate = new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000)

	// 		const formatDate = (date) => {
	// 			const year = date.getFullYear()
	// 			const month = String(date.getMonth() + 1).padStart(2, '0')
	// 			const day = String(date.getDate()).padStart(2, '0')
	// 			return `${year}-${month}-${day}`
	// 		}

	// 		items.push({
	// 			id: i + 1,
	// 			type: '골프투어',
	// 			title: `골프투어 ${i + 1}`,
	// 			caddieName: `캐디 ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) + 1}`,
	// 			tourDate: `${formatDate(startDate)} ~ ${formatDate(endDate)}`,
	// 			status: ['정산전', '입금대기', '입금완료', '지급완료'][
	// 				Math.floor(Math.random() * 4)
	// 			],
	// 		})
	// 	}

	// 	// 기간계약 데이터 (30개)
	// 	for (let i = 0; i < 30; i++) {
	// 		const startDate = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
	// 		const duration = Math.floor(Math.random() * 30) + 7 // 7~37일 기간
	// 		const endDate = new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000)

	// 		const formatDate = (date) => {
	// 			const year = date.getFullYear()
	// 			const month = String(date.getMonth() + 1).padStart(2, '0')
	// 			const day = String(date.getDate()).padStart(2, '0')
	// 			return `${year}-${month}-${day}`
	// 		}

	// 		// 상반기/하반기 랜덤 선택 (상반기만, 하반기만, 둘 다)
	// 		const random = Math.random()
	// 		let periodText
	// 		if (random < 0.33) {
	// 			periodText = '상반기'
	// 		} else if (random < 0.66) {
	// 			periodText = '하반기'
	// 		} else {
	// 			periodText = '상반기/하반기'
	// 		}

	// 		items.push({
	// 			id: i + 71,
	// 			type: '기간계약',
	// 			title: `기간계약 (${periodText})`,
	// 			caddieName: `캐디 ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) + 1}`,
	// 			tourDate: `${formatDate(startDate)} ~ ${formatDate(endDate)}`,
	// 			status: ['정산전', '입금대기', '입금완료', '지급완료'][
	// 				Math.floor(Math.random() * 4)
	// 			],
	// 		})
	// 	}

	// 	return items
	// }, [])

	// useEffect(() => {
	// 	setBeforeAdjustCount(sampleItems.filter((item) => item.status === '정산전').length)
	// 	setBeforeDepositCount(sampleItems.filter((item) => item.status === '입금대기').length)
	// 	setAfterDepositCount(sampleItems.filter((item) => item.status === '입금완료').length)
	// 	setAfterPaymentCount(sampleItems.filter((item) => item.status === '지급완료').length)
	// }, [sampleItems])

	useEffect(() => {
		setBeforeAdjustCount(
			paymentManageProcessedData.filter((item) => item.status === '정산전').length,
		)
		setBeforeDepositCount(
			paymentManageProcessedData.filter((item) => item.status === '입금대기').length,
		)
		setAfterDepositCount(
			paymentManageProcessedData.filter((item) => item.status === '입금완료').length,
		)
		setAfterPaymentCount(
			paymentManageProcessedData.filter((item) => item.status === '지급완료').length,
		)
	}, [paymentManageProcessedData])

	// 필터링된 아이템들
	useEffect(() => {
		const filteredItems = paymentManageProcessedData.filter((item) => {
			if (tabIndex === '전체') return true
			return item.status === tabIndex
		})
		setFilteredItems(filteredItems)
	}, [tabIndex, paymentManageProcessedData])

	// 정렬된 아이템들
	useEffect(() => {
		const sortedItems = filteredItems.sort((a, b) => {
			if (sortIndex === '최신순') {
				// tourDate에서 시작 날짜와 끝나는 날짜를 추출하여 정렬
				const aDates = a.tourDate.split(' ~ ')
				const bDates = b.tourDate.split(' ~ ')
				const aStartDate = new Date(aDates[0])
				const bStartDate = new Date(bDates[0])
				const aEndDate = new Date(aDates[1])
				const bEndDate = new Date(bDates[1])

				// 시작 날짜가 같으면 끝나는 날짜로 비교
				if (aStartDate.getTime() === bStartDate.getTime()) {
					return bEndDate - aEndDate
				}
				return bStartDate - aStartDate
			} else {
				// tourDate에서 시작 날짜와 끝나는 날짜를 추출하여 정렬
				const aDates = a.tourDate.split(' ~ ')
				const bDates = b.tourDate.split(' ~ ')
				const aStartDate = new Date(aDates[0])
				const bStartDate = new Date(bDates[0])
				const aEndDate = new Date(aDates[1])
				const bEndDate = new Date(bDates[1])

				// 시작 날짜가 같으면 끝나는 날짜로 비교
				if (aStartDate.getTime() === bStartDate.getTime()) {
					return aEndDate - bEndDate
				}
				return aStartDate - bStartDate
			}
		})
		setSortedItems(sortedItems)
	}, [filteredItems, sortIndex])

	// 페이지네이션 계산
	const totalPages = Math.ceil(sortedItems.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentItems = sortedItems.slice(startIndex, endIndex)

	const handleItemClick = (item) => {
		console.log('saving item : ', item)
		sessionStorage.setItem('paymentManageItem', JSON.stringify(item))
		navigate('/test/PaymentManageDetailPage')
	}

	const handlePageChange = (page) => {
		setCurrentPage(page)
	}

	return (
		<div className={styles.paymentManageDefaultPageContainer}>
			<div className={styles.paymentManageTitleWrapper}>
				<span className={styles.paymentManageTitle}>정산관리</span>
				<span className={styles.paymentManageSubtitle}>
					정산 내역 및 현황을 확인해보세요
				</span>
			</div>
			<div className={styles.paymentManageStatusDisplayWrapper}>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>{beforeAdjustCount}건</div>
					<span className={styles.statusLabel}>정산전</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_1}></div>
						<ChevronRightIcon className={styles.arrowIcon_1} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>{beforeDepositCount}건</div>
					<span className={styles.statusLabel}>입금대기</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_2}></div>
						<ChevronRightIcon className={styles.arrowIcon_2} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>{afterDepositCount}건</div>
					<span className={styles.statusLabel}>입금완료</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_3}></div>
						<ChevronRightIcon className={styles.arrowIcon_3} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>{afterPaymentCount}건</div>
					<span className={styles.statusLabel}>지급완료</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_4}></div>
					</div>
				</div>
			</div>
			<div className={styles.itemDisplayWrapper}>
				<div className={styles.tabContainer}>
					<span
						className={`${styles.tabItem} ${tabIndex === '전체' ? styles.activeTab : ''}`}
						onClick={() => {
							setTabIndex('전체')
							setCurrentPage(1)
						}}>
						전체
					</span>
					<span
						className={`${styles.tabItem} ${tabIndex === '정산전' ? styles.activeTab : ''}`}
						onClick={() => {
							setTabIndex('정산전')
							setCurrentPage(1)
						}}>
						정산전
					</span>
					<span
						className={`${styles.tabItem} ${tabIndex === '입금대기' ? styles.activeTab : ''}`}
						onClick={() => {
							setTabIndex('입금대기')
							setCurrentPage(1)
						}}>
						입금대기
					</span>
					<span
						className={`${styles.tabItem} ${tabIndex === '입금완료' ? styles.activeTab : ''}`}
						onClick={() => {
							setTabIndex('입금완료')
							setCurrentPage(1)
						}}>
						입금완료
					</span>
					<span
						className={`${styles.tabItem} ${tabIndex === '지급완료' ? styles.activeTab : ''}`}
						onClick={() => {
							setTabIndex('지급완료')
							setCurrentPage(1)
						}}>
						지급완료
					</span>
				</div>
				<div className={styles.sortIconWrapper}>
					<div
						className={styles.sortIconBox}
						onClick={() =>
							setSortIndex(sortIndex === '최신순' ? '오래된순' : '최신순')
						}>
						<ArrowsUpDownIcon className={styles.sortIcon} />
						<span className={styles.sort}>{sortIndex}</span>
					</div>
				</div>
				{/* <div className={styles.itemDisplayer}> */}
				{currentItems.length > 0 ? (
					<>
						<div className={styles.itemList}>
							{currentItems.map((item) => (
								<div
									key={item.id}
									className={styles.itemCard}
									onClick={() => handleItemClick(item)}>
									<div className={styles.itemLeftContainer}>
										<div
											className={`${styles.tourTitle} ${item.status === '지급완료' ? styles.tourTitle_gray : ''}`}>
											{item.title}
										</div>
										<div className={styles.caddieName}>{item.caddieName}</div>
										<div className={styles.tourDate}>{item.tourDate}</div>
									</div>
									<div
										className={`${styles.rightContainer} ${styles[item.status]}`}>
										{item.status}
									</div>
								</div>
							))}
						</div>
						{totalPages > 1 && (
							<Pagination
								currentPage={currentPage}
								totalPages={totalPages}
								onPageChange={handlePageChange}
								itemsPerPage={itemsPerPage}
							/>
						)}
					</>
				) : (
					<div className={styles.noItems}>
						<p>해당 조건의 정산 내역이 없습니다.</p>
					</div>
				)}
				{/* </div> */}
			</div>
		</div>
	)
}

export default PaymentManageDefaultPage
