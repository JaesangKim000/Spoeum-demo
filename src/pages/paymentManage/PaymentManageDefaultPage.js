import React from 'react'
import styles from './PaymentManageDefaultPage.module.scss'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { ArrowsUpDownIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import Pagination from '../../components/Pagination/Pagination'

const PaymentManageDefaultPage = () => {
	const [tabIndex, setTabIndex] = useState('전체')
	const [sortIndex, setSortIndex] = useState('최신순')
	const [currentPage, setCurrentPage] = useState(1)
	const [itemsPerPage] = useState(5)

	// 샘플 데이터 (실제로는 API에서 가져올 데이터)
	const sampleItems = Array.from({ length: 100 }, (_, index) => {
		const startDate = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
		const duration = Math.floor(Math.random() * 5) + 1 // 1~5일 기간
		const endDate = new Date(startDate.getTime() + duration * 24 * 60 * 60 * 1000)

		const formatDate = (date) => {
			const year = date.getFullYear()
			const month = String(date.getMonth() + 1).padStart(2, '0')
			const day = String(date.getDate()).padStart(2, '0')
			return `${year}-${month}-${day}`
		}

		return {
			id: index + 1,
			title: `골프투어 ${index + 1}`,
			caddieName: `캐디 ${String.fromCharCode(65 + (index % 26))}${Math.floor(index / 26) + 1}`,
			tourDate: `${formatDate(startDate)} ~ ${formatDate(endDate)}`,
			status: ['정산전', '입금대기', '입금완료', '지급완료'][Math.floor(Math.random() * 4)],
		}
	})

	// 필터링된 아이템들
	const filteredItems = sampleItems.filter((item) => {
		if (tabIndex === '전체') return true
		return item.status === tabIndex
	})

	// 정렬된 아이템들
	const sortedItems = [...filteredItems].sort((a, b) => {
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

	// 페이지네이션 계산
	const totalPages = Math.ceil(sortedItems.length / itemsPerPage)
	const startIndex = (currentPage - 1) * itemsPerPage
	const endIndex = startIndex + itemsPerPage
	const currentItems = sortedItems.slice(startIndex, endIndex)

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
					<div className={styles.statusCountBox}>50건</div>
					<span className={styles.statusLabel}>정산전</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_1}></div>
						<ChevronRightIcon className={styles.arrowIcon_1} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>50건</div>
					<span className={styles.statusLabel}>입금대기</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_2}></div>
						<ChevronRightIcon className={styles.arrowIcon_2} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>50건</div>
					<span className={styles.statusLabel}>입금완료</span>
					<div className={styles.arrowWrapper}>
						<div className={styles.line}></div>
						<div className={styles.dot_3}></div>
						<ChevronRightIcon className={styles.arrowIcon_3} />
					</div>
				</div>
				<div className={styles.statusDisplayBox}>
					<div className={styles.statusCountBox}>50건</div>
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
								<div key={item.id} className={styles.itemCard}>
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
