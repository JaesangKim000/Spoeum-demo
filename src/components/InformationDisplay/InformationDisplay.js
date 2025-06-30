import React from 'react'
import styles from './InformationDisplay.module.scss'

// infoList 구조
// [{label : value}, {label : value} ...]

const InformationDisplay = ({ infoList }) => {
	return (
		<>
			{infoList.map(({ label, value }) => (
				<>
					<div>{label}</div>
					<div className={styles.displayBox}>{value}</div>
				</>
			))}
		</>
	)
}

export default InformationDisplay
