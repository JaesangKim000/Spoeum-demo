import React from 'react'
import styles from './TourproSignup.module.scss'

const InformationForm = ({ verified_status, info, set_info }) => {
	const { name, phone_number } = info

	return (
		<>
			<div>이름</div>
			<div className={styles.display_box}>{name}</div>
			<div>휴대폰번호</div>
			<div className={styles.display_box}>{phone_number}</div>
		</>
	)
}

export default InformationForm
