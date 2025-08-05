import styles from './CategoryTab.module.scss'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

export const CategoryTab = ({ activeCategoryCount, currentPageCategory, onPageChange }) => {
	return (
		<div className={styles.pagination}>
			<button
				onClick={() =>
					onPageChange(
						currentPageCategory > 1 ? currentPageCategory - 1 : activeCategoryCount,
					)
				}
				className={styles.arrowButton}>
				<ChevronLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>

			<span className={styles.pageText}>
				<span className={styles.currentPageText}>{currentPageCategory}</span>
				<span className={styles.totalPageText}>/{activeCategoryCount}</span>
			</span>

			<button
				onClick={() =>
					onPageChange(
						currentPageCategory < activeCategoryCount ? currentPageCategory + 1 : 1,
					)
				}
				className={styles.arrowButton}>
				<ChevronRightIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>
		</div>
	)
}
