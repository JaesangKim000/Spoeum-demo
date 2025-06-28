import React, { useState } from 'react'
import styles from './SelfVerification.module.scss'
import InformationDisplay from '../../../../components/InformationDisplay/InformationDisplay'
const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
// const checkVerification = async (changeVerifiedStatus, setMessage, changeInfo, certification) => {
// 	const randomNumber = Math.random()
// 	if (randomNumber < 0.5) {
// 		changeVerifiedStatus('success')
// 		setMessage('인증이 완료되었어요')
// 		changeInfo({ name: '익명1', phoneNumber: '000-0000-0000' })
// 	} else {
// 		changeVerifiedStatus('failed')
// 		setMessage('인증에 실패했습니다')
// 		changeInfo({ name: '', phoneNumber: '' })
// 	}
// }

const checkVerification = async (changeVerifiedStatus, setMessage, changeInfo, certification) => {
	// const returnUrl = 'https://52.78.108.20:3000/certify/complete'
	// const returnUrl = 'http://52.78.108.20:3001/certify/complete'
	// const returnUrl = 'http://localhost:3001/certify/complete'
	const returnUrl = 'http://localhost:3000/certify/complete'
	// const returnUrl = `${CDN_ENDPOINT}/certify/complete`
	// const returnUrl = 'http://15.164.255.185:3001/certify/complete'
	const result = await certification(returnUrl)
}

const SelfVerification = ({
	verifiedStatus,
	changeVerifiedStatus,
	info,
	changeInfo,
	certification,
}) => {
	const [message, setMessage] = useState('')
	const verifiedStatusClassname = styles[verifiedStatus]
	const { name, phoneNumber } = info
	const infoList = [
		{ label: '이름', value: name },
		{ label: '휴대폰번호', value: phoneNumber },
	]

	return (
		<>
			<div className={styles.selfAuthBox}>
				본인인증
				<button
					className={styles.selfAuth}
					onClick={() =>
						checkVerification(
							changeVerifiedStatus,
							setMessage,
							changeInfo,
							certification,
						)
					}>
					인증하기
				</button>
			</div>
			<div className={`${verifiedStatusClassname}`}>{message}</div>
			<div className={`${styles.flexCol} ${verifiedStatus === 'success' ? '' : styles.none}`}>
				<InformationDisplay infoList={infoList}></InformationDisplay>
			</div>
		</>
	)
}

export default SelfVerification
