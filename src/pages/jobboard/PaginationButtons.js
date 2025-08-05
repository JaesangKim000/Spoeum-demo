import styles from './PaginationButtons.module.scss'
import { ChevronDoubleLeftIcon } from '@heroicons/react/24/outline'
import { ChevronDoubleRightIcon } from '@heroicons/react/24/outline'

export const PaginationButtons = ({ totalPages, currentPageAll, onPageChange }) => {
	const pageBlockSize = 5
	const safeTotalPages = totalPages > 0 ? totalPages : 1

	const currentBlock = Math.floor((currentPageAll - 1) / pageBlockSize)
	const startPage = currentBlock * pageBlockSize + 1
	const endPage = Math.min(startPage + pageBlockSize - 1, safeTotalPages)

	const pageNumbers = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i)

	return (
		<div className={styles.pagination}>
			{startPage > 1 && (
				<button onClick={() => onPageChange(startPage - 1)} className={styles.arrowButton}>
					<ChevronDoubleLeftIcon
						style={{ width: '14px', height: '14px', color: '#A0A0A0' }}
					/>
				</button>
			)}

			{pageNumbers.map((page) => (
				<button
					key={page}
					onClick={() => onPageChange(page)}
					className={`${styles.pageButton} ${currentPageAll === page ? styles.active : ''}`}>
					{page}
				</button>
			))}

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
