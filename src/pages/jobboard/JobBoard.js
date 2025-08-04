import React, { useState } from 'react'
import styles from './JobBoard.module.scss'
import { SortBar } from './SortBar'
import { TypeFilter } from './TypeFilter'
import { PaginationButtons } from './PaginationButtons'
import { PaginationCompact } from './PaginationCompact'

export const JobBoard = () => {
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [selectedTypeAll, setSelectedTypeAll] = useState('전체')
	const [selectedTypePremium, setSelectedTypePremium] = useState('전체')
	const [currentPagePremium, setCurrentPagePremium] = useState(1)
	const [currentPageAll, setCurrentPageAll] = useState(1)

	const itemsPerPagePremium = 5
	const itemsPerPageAll = 10

	const typeList = ['KLPGA', 'KPGA', '기타']

	const PremiumList = [
		'데모 값1',
		'데모 값2',
		'데모 값3',
		'데모 값4',
		'데모 값5',
		'데모 값6',
		'데모 값7',
		'데모 값8',
		'데모 값9',
		'데모 값10',
	]

	// const sortedNotices = notices
	// 	? [...notices].sort((a, b) => {
	// 			const dateA = new Date(a.date)
	// 			const dateB = new Date(b.date)
	// 			return isNewestFirst ? dateB - dateA : dateA - dateB
	// 		})
	// 	: []

	const sortedAllList = [
		'데모 값1',
		'데모 값2',
		'데모 값3',
		'데모 값4',
		'데모 값5',
		'데모 값6',
		'데모 값7',
		'데모 값8',
		'데모 값9',
		'데모 값10',
		'데모 값11',
		'데모 값12',
		'데모 값13',
		'데모 값14',
		'데모 값15',
		'데모 값16',
		'데모 값17',
		'데모 값18',
		'데모 값19',
		'데모 값20',
	]

	const totalPagesPremium = Math.ceil(PremiumList.length / itemsPerPagePremium)
	const totalPagesAll = Math.ceil(sortedAllList.length / itemsPerPageAll)
	const currentItemsPremium = PremiumList.slice(
		(currentPagePremium - 1) * itemsPerPagePremium,
		currentPagePremium * itemsPerPagePremium,
	)
	const currentItemsAll = sortedAllList.slice(
		(currentPageAll - 1) * itemsPerPageAll,
		currentPageAll * itemsPerPageAll,
	)

	return (
		<div className={styles.jobBoardWrapper}>
			<div className={styles.jobBoardPanel}>
				<img
					className={styles.jobBoardImage}
					src="/images/jobboard.png"
					alt="채용공고 배너"
				/>
				<div className={styles.jobBoardPremium}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_premium_icon.png"
							alt="프리미엄 채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>
							단기간 고수익을 보장하는 프리미엄 공고
						</span>
					</div>
					<div className={styles.jobBoardUtils}>
						<TypeFilter
							typeList={typeList}
							selectedType={selectedTypePremium}
							onSelect={setSelectedTypePremium}
						/>
						<PaginationCompact
							currentPagePremium={currentPagePremium}
							totalPages={totalPagesPremium}
							onPageChange={setCurrentPagePremium}
						/>
					</div>
					<div
						className={`${styles.jobBoardList} ${currentItemsAll.length === 0 ? styles.empty : ''}`}>
						{currentItemsPremium.length === 0
							? '공고가 아직 없어요'
							: currentItemsPremium.map((item, index) => (
									<div key={index} className={styles.jobBoardItem}>
										{item}
									</div>
								))}
					</div>
				</div>
				<div className={styles.jobBoardAll}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_all_icon.png"
							alt="채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>전체 공고</span>
					</div>
					<div className={styles.jobBoardUtils}>
						<TypeFilter
							typeList={typeList}
							selectedType={selectedTypeAll}
							onSelect={setSelectedTypeAll}
						/>
						<SortBar
							isNewestFirst={isNewestFirst}
							onToggle={() => setIsNewestFirst((prev) => !prev)}
						/>
					</div>
					<div
						className={`${styles.jobBoardList} ${currentItemsAll.length === 0 ? styles.empty : ''}`}>
						{currentItemsAll.length === 0
							? '공고가 아직 없어요'
							: currentItemsAll.map((item, index) => (
									<div key={index} className={styles.jobBoardItem}>
										{item}
									</div>
								))}
					</div>
					<PaginationButtons
						currentPageAll={currentPageAll}
						totalPages={totalPagesAll}
						onPageChange={setCurrentPageAll}
					/>
				</div>
			</div>
		</div>
	)
}
