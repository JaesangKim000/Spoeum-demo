import { BarsArrowUpIcon } from '@heroicons/react/20/solid' // 정렬 아이콘
import styles from './SortBar.module.scss'

export const SortBar = ({ isNewestFirst, onToggle }) => {
	return (
		<div className={styles.sortBar}>
			{/* 정렬 아이콘 */}
			<BarsArrowUpIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			{/* 정렬 기준 텍스트 (클릭 시 토글) */}
			<span className={styles.sort} onClick={onToggle}>
				{isNewestFirst ? '최신순' : '오래된 순'}
			</span>
		</div>
	)
}
