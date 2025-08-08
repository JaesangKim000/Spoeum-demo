// TypeFilter.jsx
import styles from './TypeFilter.module.scss'

export const TypeFilter = ({ typeList, selectedType, onSelect }) => {
	return (
		<div className={styles.typeFilter}>
			{/* 타입 목록 버튼 렌더링 */}
			{typeList.map((type) => {
				const isActive = selectedType === type // 현재 선택된 타입 여부
				return (
					<button
						key={type}
						onClick={() => onSelect(isActive ? null : type)} // 선택 취소 또는 변경
						className={`${styles.typeButton} ${isActive ? styles.active : ''}`}>
						{/* 'OTHER'는 '기타'로 표기 */}
						{type === 'OTHER' ? '기타' : type}
					</button>
				)
			})}
		</div>
	)
}
