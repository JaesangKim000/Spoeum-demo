// TagFilter.jsx
import styles from './TagFilter.module.scss'
import { CheckIcon } from '@heroicons/react/20/solid'

export const TagFilter = ({ tagList, selectedTag, onSelect }) => {
	return (
		<div className={styles.tagFilter}>
			{['전체', ...tagList].map((tag) => (
				<button
					key={tag}
					onClick={() => onSelect(tag)}
					className={`${styles.tagButton} ${selectedTag === tag ? styles.active : ''}`}>
					{tag}
					{selectedTag === tag && <CheckIcon style={{ width: '12px', height: '12px' }} />}
				</button>
			))}
		</div>
	)
}
