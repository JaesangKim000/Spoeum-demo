import styles from './PaginationCompact.module.scss'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

export const PaginationCompact = ({ totalPages, currentPagePremium, onPageChange }) => {
	return (
		<div className={styles.pagination}>
			<button
				onClick={() => onPageChange(currentPagePremium - 1)}
				disabled={currentPagePremium === 1}
				className={styles.arrowButton}>
				<ChevronLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>

			<span className={styles.pageText}>
				<span className={styles.currentPageText}>{currentPagePremium}</span>
				<span className={styles.totalPageText}>/{totalPages}</span>
			</span>

			<button
				onClick={() => onPageChange(currentPagePremium + 1)}
				disabled={currentPagePremium === totalPages}
				className={styles.arrowButton}>
				<ChevronRightIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>
		</div>
	)
}
