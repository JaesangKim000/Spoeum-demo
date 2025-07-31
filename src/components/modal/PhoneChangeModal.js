import { useCallback, useEffect, useState } from 'react'
import styles from './PhoneChangeModal.module.scss'
import { certificationNice } from '../../utils'
import { useFormContext } from 'react-hook-form'

export const PhoneChangeModal = ({ isOpen, onClose, name, phoneNumber, onSubmit }) => {
	const [isChanged, setIsChanged] = useState(false)
	const [newName, setNewName] = useState(name)
	const [newPhone, setNewPhone] = useState(phoneNumber)
	const [error, setError] = useState('')
	const [info, setInfo] = useState({ name: '', phoneNumber: '' })
	const [message, setMessage] = useState('')
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const { getValues, setValue } = useFormContext()

	const infoList = [
		{ label: '이름', value: info.name },
		{ label: '휴대폰번호', value: info.phoneNumber },
	]
	const handleVerificationSuccess = useCallback(
		(info) => {
			setValue('name', info.name)
			setValue('phoneNumber', info.phoneNumber)
			setIsChanged(true)
		},
		[setValue],
	)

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
					setVerifiedStatus('success') // Update status in parent for UI logic
					setMessage('본인인증에 성공했습니다.') // Display success message
					handleVerificationSuccess(newInfo) // Callback to parent to fill form fields
				} else {
					console.error('Nice 본인인증 최종 실패:', popupMessage)
					setInfo({ name: '', phoneNumber: '' }) // Clear info on failure
					setVerifiedStatus('failed') // Update status in parent
					setMessage(`본인인증에 실패했어요: ${popupMessage}`) // Display failure message
				}
			}
		},
		[setVerifiedStatus, handleVerificationSuccess],
	) // Dependencies for useCallback

	const handleCancel = () => {
		setIsChanged(false)
		setNewName(name)
		setNewPhone(phoneNumber)
		setError('')
		onClose()
	}

	const handleComplete = () => {
		if (!isChanged) return
		if (newName !== name) {
			setError('기존 회원정보와 일치하지 않아요.')
			return
		}
		onSubmit({ name: getValues('name'), phoneNumber: getValues('phoneNumber') })
		console.log('name 키에는 이게 담겨있고 ', getValues('name'))
		console.log('phoneNumber 키에는 이게 담겨있다 ', getValues('phoneNumber'))

		onClose()
	}

	const handleVerificationNice = async () => {
		try {
			const returnURL = `${window.location.origin}/certify/complete`
			console.log('시도중')
			await certificationNice(returnURL) // 나중에 백엔드 연동할 부분
			console.log('certificationNice가 잘 실행되었다')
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
			setVerifiedStatus('failed')
			setMessage('인증 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.')
			console.error('인증 오류:', error)
		}
	}

	// Effect hook to add and remove the message event listener
	useEffect(() => {
		window.addEventListener('message', handleMessageFromPopup)

		// Cleanup function: remove the event listener when the component unmounts
		return () => {
			window.removeEventListener('message', handleMessageFromPopup)
		}
	}, [handleMessageFromPopup]) // Re-run effect if handleMessageFromPopup changes

	if (!isOpen) return null

	return (
		<div className={styles.overlay}>
			<div className={styles.modal}>
				<h2 className={styles.title}>연락처 변경</h2>
				<div className={styles.section}>
					<div className={styles.sectionTitle}>[기존 정보]</div>
					<div className={styles.row}>
						<div className={styles.label}>이름</div>
						<div className={styles.value}>{name}</div>
					</div>
					<div className={styles.row}>
						<div className={styles.label}>연락처</div>
						<div className={styles.value}>{phoneNumber}</div>
						<button className={styles.changeButton} onClick={handleVerificationNice}>
							변경
						</button>
					</div>
					{/*nice 서버에 submit할 form*/}
					<form
						name="form"
						id="form"
						action="https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb">
						<input type="hidden" id="m" name="m" value="service" />
						<input
							type="hidden"
							id="token_version_id"
							name="token_version_id"
							value=""
						/>
						<input type="hidden" id="enc_data" name="enc_data" />
						<input type="hidden" id="integrity_value" name="integrity_value" />
						<input type="hidden" name="ReturnURL" value="" />
					</form>
				</div>
				{isChanged && (
					<div className={styles.section}>
						<div className={styles.sectionTitle}>[변경 정보]</div>
						<div className={styles.row}>
							<div className={styles.label}>이름</div>
							<div className={styles.value}>{getValues('name')}</div>
						</div>
						<div className={styles.row}>
							<div className={styles.label}>연락처</div>
							<div className={styles.value}>{getValues('phoneNumber')}</div>
						</div>
					</div>
				)}
				{error && <div className={styles.error}>{error}</div>}
				<div className={styles.actions}>
					<button className={styles.cancelButton} onClick={handleCancel}>
						취소
					</button>
					<button
						className={styles.completeButton}
						onClick={handleComplete}
						disabled={!isChanged}>
						완료
					</button>
				</div>
			</div>
		</div>
	)
}
