// TypeFilter.jsx
import styles from './TypeFilter.module.scss'

export const TypeFilter = ({ typeList, selectedType, onSelect }) => {
	return (
		<div className={styles.typeFilter}>
			{typeList.map((type) => {
				const isActive = selectedType === type
				return (
					<button
						key={type}
						onClick={() => onSelect(isActive ? null : type)} // 누르면 toggle
						className={`${styles.typeButton} ${isActive ? styles.active : ''}`}>
						{type === 'OTHER' ? '기타' : type}
					</button>
				)
			})}
		</div>
	)
}
