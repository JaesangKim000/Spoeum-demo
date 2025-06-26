import React, { useState } from 'react'
import styles from './TourproSignup.module.scss'

const check_verification = (change_verified_status, set_message, change_info) => {
	const random_number = Math.random()
	if (random_number < 0.5) {
		change_verified_status('success')
		set_message('인증이 완료되었어요')
		change_info({ name: '익명1', phone_number: '000-0000-0000' })
	} else {
		change_verified_status('failed')
		set_message('인증에 실패했습니다')
		change_info({ name: '', phone_number: '' })
	}
}

const SelfVerification = ({ verified_status, change_verified_status, info, change_info }) => {
	const [message, set_message] = useState('')
	const verified_status_classname = styles[verified_status]
	const { name, phone_number } = info

	return (
		<>
			<div className={styles.self_auth_box}>
				본인인증
				<button
					className={styles.self_auth}
					onClick={() =>
						check_verification(change_verified_status, set_message, change_info)
					}>
					인증하기
				</button>
			</div>
			<div className={`${verified_status_classname}`}>{message}</div>
			<div
				className={`${styles.flex_col} ${verified_status === 'success' ? '' : styles.none}`}>
				<div>이름</div>
				<div className={styles.display_box}>{name}</div>
				<div>휴대폰번호</div>
				<div className={styles.display_box}>{phone_number}</div>
			</div>
			{/* <div>이름</div>
			<div className={styles.display_box}>{name}</div>
			<div>휴대폰번호</div>
			<div className={styles.display_box}>{phone_number}</div> */}
			{/* <div className={styles.auth_status}>인증이 완료되었습니다</div> */}
		</>
	)
}

export default SelfVerification
