import React from 'react'
import styles from './Pagination.module.scss'

const Pagination = ({ currentPage, totalPages, onPageChange, itemsPerPage = 10 }) => {
	const pageNumbers = []
	const maxVisiblePages = 5

	let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
	let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

	if (endPage - startPage + 1 < maxVisiblePages) {
		startPage = Math.max(1, endPage - maxVisiblePages + 1)
	}

	for (let i = startPage; i <= endPage; i++) {
		pageNumbers.push(i)
	}

	return (
		<div className={styles.paginationContainer}>
			<button
				className={`${styles.pageButton} ${styles.navButton}`}
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}>
				이전
			</button>

			{startPage > 1 && (
				<>
					<button
						className={`${styles.pageButton} ${styles.pageNumber}`}
						onClick={() => onPageChange(1)}>
						1
					</button>
					{startPage > 2 && <span className={styles.ellipsis}>...</span>}
				</>
			)}

			{pageNumbers.map((number) => (
				<button
					key={number}
					className={`${styles.pageButton} ${styles.pageNumber} ${
						currentPage === number ? styles.activePage : ''
					}`}
					onClick={() => onPageChange(number)}>
					{number}
				</button>
			))}

			{endPage < totalPages && (
				<>
					{endPage < totalPages - 1 && <span className={styles.ellipsis}>...</span>}
					<button
						className={`${styles.pageButton} ${styles.pageNumber}`}
						onClick={() => onPageChange(totalPages)}>
						{totalPages}
					</button>
				</>
			)}

			<button
				className={`${styles.pageButton} ${styles.navButton}`}
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}>
				다음
			</button>
		</div>
	)
}

export default Pagination
