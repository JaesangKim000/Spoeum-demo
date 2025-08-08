import styles from './CategoryTab.module.scss' // 스타일 모듈 불러오기
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline' // 화살표 아이콘 불러오기

// 카테고리 페이지네이션 탭 컴포넌트
export const CategoryTab = ({ activeCategoryCount, currentPageCategory, onPageChange }) => {
	return (
		<div className={styles.pagination}>
			{/* 페이지네이션 컨테이너 */}
			{/* 이전 페이지 버튼 */}
			<button
				onClick={() =>
					onPageChange(
						currentPageCategory > 1 ? currentPageCategory - 1 : activeCategoryCount, // 1페이지면 마지막 페이지로
					)
				}
				className={styles.arrowButton}>
				<ChevronLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>
			{/* 현재 페이지 / 전체 페이지 표시 */}
			<span className={styles.pageText}>
				<span className={styles.currentPageText}>{currentPageCategory}</span>
				<span className={styles.totalPageText}>/{activeCategoryCount}</span>
			</span>
			{/* 다음 페이지 버튼 */}
			<button
				onClick={() =>
					onPageChange(
						currentPageCategory < activeCategoryCount ? currentPageCategory + 1 : 1, // 마지막 페이지면 1페이지로
					)
				}
				className={styles.arrowButton}>
				<ChevronRightIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			</button>
		</div>
	)
}
