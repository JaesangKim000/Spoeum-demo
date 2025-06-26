import React from 'react'
import styles from './TourproSignup.module.scss'

const ChooseAssociation = ({ association, change_association }) => {
	const onClick = (association, clicked_association) => {
		if (association !== clicked_association) {
			change_association(clicked_association)
		}
	}

	return (
		<div>
			<div>소속협회</div>
			<div className={styles.gender_container}>
				<button
					className={`${styles.button_gender} ${association === 'KLPGA' ? styles.active : ''}`}
					onClick={() => onClick(association, 'KLPGA')}>
					KLPGA(여자)
				</button>
				<button
					className={`${styles.button_gender} ${association === 'KPGA' ? styles.active : ''}`}
					onClick={() => onClick(association, 'KPGA')}>
					KPGA(남자)
				</button>
			</div>
		</div>
	)
}

export default ChooseAssociation
