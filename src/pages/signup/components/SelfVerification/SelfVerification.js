import React, { useState } from 'react'
import styles from './SelfVerification.module.scss'
import InformationDisplay from '../../../../components/InformationDisplay/InformationDisplay'

const randomCheckVerification = async () => {
	// 백엔드 연동 없이 사용할 함수
	const randomNumber = Math.random()
	let result = { success: '' }
	if (randomNumber < 0.5) {
		result.success = true
		result.name = '홍길동'
		result.phoneNumber = '010-1234-5678'
	} else {
		result.success = false
	}
	return result
}

const SelfVerification = ({
	verifiedStatus,
	changeVerifiedStatus,
	onVerificationSuccess, // 콜백함수 -> form 의 데이터 채우기
	certification, // 나중에 백엔드 연동할 부분
}) => {
	const [message, setMessage] = useState('')
	const verifiedStatusClassname = styles[verifiedStatus]
	const [info, setInfo] = useState({ name: '', phoneNumber: '' })
	// 상태 관리를 굳이 부모 컴포넌트에서 할 필요 없음 -> form 사용

	const handleVerificationNice = async () => {
		try {
			const returnURL = 'http://localhost:3000/certify/complete'
			console.log('시도중')
			const result = await certification(returnURL) // 나중에 백엔드 연동할 부분
			// const result = await randomCheckVerification()

			if (result.success) {
				const newInfo = { name: result.name, phoneNumber: result.phoneNumber }
				setInfo(newInfo)
				changeVerifiedStatus('success')
				setMessage('본인인증에 성공했습니다')
				onVerificationSuccess(newInfo)
				console.log('성공')
			} else {
				setInfo({ classNameame: '', phoneNumber: '' })
				changeVerifiedStatus('failed')
				setMessage('본인인증에 실패했어요')
			}
		} catch (error) {
			setInfo({ name: '', phoneNumber: '' })
			changeVerifiedStatus('failed')
			setMessage('인증 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
			console.error('인증 오류:', error)
		}
	}

	const handleVerificationTemp = async () => {
		try {
			const returnURL = 'http://localhost:3000/certify/complete'
			console.log('시도중')
			// const result = await certification(returnURL) // 나중에 백엔드 연동할 부분
			const result = await randomCheckVerification()

			if (result.success) {
				const newInfo = { name: result.name, phoneNumber: result.phoneNumber }
				setInfo(newInfo)
				changeVerifiedStatus('success')
				setMessage('본인인증에 성공했습니다')
				onVerificationSuccess(newInfo)
				console.log('성공')
			} else {
				setInfo({ classNameame: '', phoneNumber: '' })
				changeVerifiedStatus('failed')
				setMessage('본인인증에 실패했어요')
			}
		} catch (error) {
			setInfo({ name: '', phoneNumber: '' })
			changeVerifiedStatus('failed')
			setMessage('인증 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
			console.error('인증 오류:', error)
		}
	}

	const infoList = [
		{ label: '이름', value: info.name },
		{ label: '휴대폰번호', value: info.phoneNumber },
	]

	return (
		<>
			<div className={styles.selfAuthBox}>
				본인인증
				<button
					className={styles.selfAuth}
					type="button"
					onClick={() => handleVerificationNice()}>
					인증하기
				</button>
			</div>
			<button
				className={styles.selfAuth}
				type="button"
				onClick={() => handleVerificationTemp()}>
				넘어가기
			</button>
			<div className={`${verifiedStatusClassname}`}>{message}</div>
			<div className={`${styles.flexCol} ${verifiedStatus === 'success' ? '' : styles.none}`}>
				<InformationDisplay infoList={infoList}></InformationDisplay>
			</div>
		</>
	)
}

export default SelfVerification
