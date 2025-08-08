import styles from './PaginationButtons.module.scss'
import { ChevronDoubleLeftIcon } from '@heroicons/react/24/outline' // 이전 블록 아이콘
import { ChevronDoubleRightIcon } from '@heroicons/react/24/outline' // 다음 블록 아이콘

export const PaginationButtons = ({ totalPages, currentPageAll, onPageChange }) => {
	const pageBlockSize = 5 // 한 번에 보여줄 페이지 버튼 개수
	const safeTotalPages = totalPages > 0 ? totalPages : 1 // 최소 1페이지 보장

	// 현재 페이지 블록 계산
	const currentBlock = Math.floor((currentPageAll - 1) / pageBlockSize)
	const startPage = currentBlock * pageBlockSize + 1
	const endPage = Math.min(startPage + pageBlockSize - 1, safeTotalPages)

	// 현재 블록의 페이지 번호 리스트
	const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i)

	return (
		<div className={styles.pagination}>
			{/* 이전 블록 이동 버튼 */}
			{startPage > 1 && (
				<button onClick={() => onPageChange(startPage - 1)} className={styles.arrowButton}>
					<ChevronDoubleLeftIcon
						style={{ width: '14px', height: '14px', color: '#A0A0A0' }}
					/>
				</button>
			)}

			{/* 페이지 번호 버튼 */}
			{pageNumbers.map((page) => (
				<button
					key={page}
					onClick={() => onPageChange(page)}
					className={`${styles.pageButton} ${currentPageAll === page ? styles.active : ''}`}>
					{page}
				</button>
			))}

			{/* 다음 블록 이동 버튼 */}
			{endPage < safeTotalPages && (
				<button onClick={() => onPageChange(endPage + 1)} className={styles.arrowButton}>
					<ChevronDoubleRightIcon
						style={{ width: '14px', height: '14px', color: '#A0A0A0' }}
					/>
				</button>
			)}
		</div>
	)
}
