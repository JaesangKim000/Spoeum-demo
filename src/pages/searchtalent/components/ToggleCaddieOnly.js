import React from 'react'
/**
 * ToggleCaddieOnly
 * Props:
 *  - isOn: boolean, current toggle state
 *  - onToggle: function, called when user clicks to change state
 *  - label: string, label text to display
 */
import styles from './ToggleCaddieOnly.module.scss'
export const ToggleCaddieOnly = ({ isOn, onToggle, label = '투어캐디만' }) => {
	return (
		<button
			type="button"
			className={`${styles.toggleButton} ${isOn ? styles.on : ''}`}
			onClick={onToggle}>
			<span className={styles.label}>{label}</span>
			<span className={styles.switch}>
				<span className={styles.thumb} />
			</span>
		</button>
	)
}
