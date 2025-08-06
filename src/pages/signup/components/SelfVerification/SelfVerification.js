import React, { useState } from 'react'
import styles from './SelfVerification.module.scss'
import InformationDisplay from '../../../../components/InformationDisplay/InformationDisplay'
import { useCallback, useEffect } from 'react'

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
	onCertData = null,
	noMarginTop = false,
	noGap = false,
}) => {
	const [message, setMessage] = useState('')
	const verifiedStatusClassname = styles[verifiedStatus]
	const [info, setInfo] = useState({ name: '', phoneNumber: '' })

	// Handler for messages received from the popup window
	const handleMessageFromPopup = useCallback(
		(event) => {
			// IMPORTANT: Validate the origin for security!
			// This should match the exact domain of your parent page (where SelfVerification is rendered).
			// For local development, it might be 'http://localhost:3000'.
			// For production, it must be 'https://your-actual-domain.com'.
			// The popup (CertifyComplete.jsx) sends with window.location.origin.
			if (event.origin !== window.location.origin) {
				console.warn('Message received from unknown origin:', event.origin)
				return // Ignore messages from untrusted origins
			}

			// Check if it's the specific message type from your Nice certification complete page
			if (event.data && event.data.type === 'niceCertificationFinalResult') {
				const { status, message: popupMessage, userInfo } = event.data

				if (status === 'success') {
					console.log('Nice 본인인증 최종 성공! 받은 데이터:', userInfo)
					const newInfo = {
						name: userInfo.name,
						phoneNumber: userInfo.phoneNumber, // Ensure this matches your backend's field name (phone vs phoneNumber)
					}
					setInfo(newInfo) // Update local state for display
					changeVerifiedStatus('success') // Update status in parent for UI logic
					setMessage('본인인증에 성공했습니다.') // Display success message
					onVerificationSuccess(newInfo) // Callback to parent to fill form fields
				} else {
					console.error('Nice 본인인증 최종 실패:', popupMessage)
					setInfo({ name: '', phoneNumber: '' }) // Clear info on failure
					changeVerifiedStatus('failed') // Update status in parent
					setMessage(`본인인증에 실패했어요: ${popupMessage}`) // Display failure message
				}
			}
		},
		[changeVerifiedStatus, onVerificationSuccess],
	) // Dependencies for useCallback

	// Effect hook to add and remove the message event listener
	useEffect(() => {
		window.addEventListener('message', handleMessageFromPopup)

		// Cleanup function: remove the event listener when the component unmounts
		return () => {
			window.removeEventListener('message', handleMessageFromPopup)
		}
	}, [handleMessageFromPopup]) // Re-run effect if handleMessageFromPopup changes

	const handleVerificationNice = async () => {
		try {
			const returnURL = `${window.location.origin}/certify/complete`
			console.log('시도중')
			const { encData, tokenVersionId } = await certification(returnURL) // 나중에 백엔드 연동할 부분
			console.log('초기 encData:', encData)
			console.log('초기 tokenVersionId:', tokenVersionId)
			onCertData({ encData, tokenVersionId }) // 받은 값을 부모로 전달, 비밀번호 재설정 위함
			// const result = await randomCheckVerification()

			// if (result.success) {
			// 	const newInfo = { name: result.name, phoneNumber: result.phoneNumber }
			// 	setInfo(newInfo)
			// 	changeVerifiedStatus('success')
			// 	setMessage('본인인증에 성공했습니다')
			// 	onVerificationSuccess(newInfo)
			// 	console.log('성공')
			// } else {
			// 	setInfo({ classNameame: '', phoneNumber: '' })
			// 	changeVerifiedStatus('failed')
			// 	setMessage('본인인증에 실패했어요')
			// }
		} catch (error) {
			setInfo({ name: '', phoneNumber: '' })
			changeVerifiedStatus('failed')
			setMessage('인증 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
			console.error('인증 오류:', error)
		}
	}

	// const handleVerificationTemp = async () => {
	// 	try {
	// 		const returnURL = 'http://localhost:3000/certify/complete'
	// 		console.log('시도중')
	// 		// const result = await certification(returnURL) // 나중에 백엔드 연동할 부분
	// 		const result = await randomCheckVerification()

	// 		if (result.success) {
	// 			const newInfo = { name: result.name, phoneNumber: result.phoneNumber }
	// 			setInfo(newInfo)
	// 			changeVerifiedStatus('success')
	// 			setMessage('본인인증에 성공했습니다')
	// 			onVerificationSuccess(newInfo)
	// 			console.log('성공')
	// 		} else {
	// 			setInfo({ classNameame: '', phoneNumber: '' })
	// 			changeVerifiedStatus('failed')
	// 			setMessage('본인인증에 실패했어요')
	// 		}
	// 	} catch (error) {
	// 		setInfo({ name: '', phoneNumber: '' })
	// 		changeVerifiedStatus('failed')
	// 		setMessage('인증 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
	// 		console.error('인증 오류:', error)
	// 	}
	// }

	const infoList = [
		{ label: '이름', value: info.name },
		{ label: '휴대폰번호', value: info.phoneNumber },
	]

	return (
		<>
			<div className={`${styles.selfAuthBox} ${noMarginTop ? styles.noMarginTop : ''}`}>
				본인인증
				<button className={styles.selfAuth} type="button" onClick={handleVerificationNice}>
					인증하기
				</button>
			</div>
			{/* <button
				className={styles.selfAuth}
				type="button"
				onClick={() => handleVerificationTemp()}>
				넘어가기
			</button> */}
			<div className={`${verifiedStatusClassname}`}>{message}</div>
			<div
				className={`${styles.flexCol} ${verifiedStatus === 'success' ? '' : styles.none} ${
					noGap ? styles.noGap : ''
				}`}>
				<InformationDisplay infoList={infoList}></InformationDisplay>
			</div>
		</>
	)
}

export default SelfVerification
