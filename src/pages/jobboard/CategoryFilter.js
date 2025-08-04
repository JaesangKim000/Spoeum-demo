// CategoryFilter.jsx
import styles from './CategoryFilter.module.scss'
import { CheckIcon } from '@heroicons/react/20/solid'

export const CategoryFilter = ({ categoryList, selectedCategory, onSelect }) => {
	return (
		<div className={styles.categoryFilter}>
			{categoryList.map((category) => {
				const isActive = selectedCategory === category
				return (
					<button
						key={category}
						onClick={() => onSelect(isActive ? null : category)} // 누르면 toggle
						className={`${styles.categoryButton} ${isActive ? styles.active : ''}`}>
						{category}
					</button>
				)
			})}
		</div>
	)
}
