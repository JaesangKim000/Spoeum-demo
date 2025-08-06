import { useCallback, useEffect, useRef, useState } from 'react'
import styles from './BasicInfo.module.scss'
import BackButton from '../../components/buttons/BackButton/BackButton'
import { SideOpenedField } from '../../components/fields/SideOpenedField/SideOpenedField'
import axios from 'axios'
import { convertURLtoFile, uploadS3, useAuthStatus } from '../../utils'
import { certificateNice } from '../../utils/certificateNice'
import { PasswordChangeModal } from '../../components/modal/PasswordChangeModal'
import { PhoneChangeModal } from '../../components/modal/PhoneChangeModal'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { CheckCircleIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import { DeleteAccountModal } from './components/DeleteAccountModal'

export const BasicInfo = () => {
	const navigate = useNavigate()
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const methods = useForm({
		defaultValues: {
			protection: true,
			useTerms: true,
			cash: true,
			//message: methods.getValues('message')
		},
	})
	const [isChanged, setIsChanged] = useState(false)
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [info, setInfo] = useState({ name: '', phoneNumber: '' })
	const [message, setMessage] = useState('')

	const handleCheck = (target) => {
		const current = methods.getValues(target)
		methods.setValue(target, !current)
		methods.setValue('fullTerms', false)
	}
	const popupRef = useRef(null)
	const [profileImage, setProfileImage] = useState('/images/Onboard-default-image.png')
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [phoneNumber, setPhoneNumber] = useState('')

	const [verifyingError, setVerifyingError] = useState('')
	const [isPasswordModalOpen, setPasswordModalOpen] = useState(false)
	const [isChangePhoneModalOpen, setChangePhoneModalOpen] = useState(false)
	const [isDeleteAccountModalOpen, setDeleteAccountModalOpen] = useState(false)

	const fileInputRef = useRef(null)
	const [auth, onChangeAuth] = useAuthStatus()
	console.log('auth:', auth)
	const userId = auth.user?.id
	const token = localStorage.getItem('token').replace(/"/g, '')
	const handleImageChangeClick = () => {
		fileInputRef.current.click()
	}
	const onSubmit = async (data) => {
		try {
			console.log('data:', data)
			await axios.patch(
				`${API_ENDPOINT}/users/update`,
				{
					name: data.name,
					phone: data.phoneNumber,
					notification: data.message,
					password: data.password,
				},
				{ headers: { Authorization: `Bearer ${token}` } },
			)

			if (!isPasswordModalOpen && !isChangePhoneModalOpen) {
				console.log('basicInfo에 있는 onSubmit 함수가 잘 실행되었다')
				navigate(-1)
			} else {
				setPasswordModalOpen(false)
				setChangePhoneModalOpen(false)
			}
			//password:data.password
		} catch (error) {
			console.error(error)
		}
	}

	const handleVerificationSuccess = useCallback(
		(info) => {
			methods.setValue('name', info.name)
			methods.setValue('phoneNumber', info.phoneNumber)
			setIsChanged(true)
		},
		[methods.setValue],
	)

	const handleChangePassword = useCallback(async () => {
		console.log('verifiedStatus:', verifiedStatus)
		if (verifiedStatus !== 'success') {
			await handleVerificationNice()
		} else if (
			//만약 의존성 배열때문에 이 함수가 다시 실행 되었을때 실행할 조건문
			verifiedStatus === 'success' &&
			info.name === auth?.user.name &&
			info.phoneNumber === auth?.user.phone
		) {
			setVerifyingError('본인인증이 완료되었습니다.')
			setPasswordModalOpen(true)
		} else {
			setVerifyingError('개인정보가 일치하지 않습니다.')
			setVerifiedStatus('notTried')
		}
		/*
		if (verifiedStatus === 'notTried') {
			await handleVerificationNice()
			if (
				//만약 의존성 배열때문에 이 함수가 다시 실행 되었을때 실행할 조건문
				verifiedStatus === 'success' &&
				info.name === auth?.user.name &&
				info.phoneNumber === auth?.user.phone
			) {
				setPasswordModalOpen(true)
			}
		} else {
			console.log('개인정보 불일치 메세지 변수 설정은 됨')
			setVerifyingError('개인정보가 일치하지 않습니다.')
			setVerifiedStatus('notTried')
		}*/
	}, [verifiedStatus, setVerifyingError, setVerifiedStatus, setPasswordModalOpen])

	const handleClosePasswordModal = () => {
		setPasswordModalOpen(false)
	}

	const handleChangePhone = () => {
		setChangePhoneModalOpen(true)
	}

	const handleChangePhoneModal = () => {
		setChangePhoneModalOpen(false)
	}
	const handleDeleteAccountModal = () => {
		setDeleteAccountModalOpen(true)
	}
	const handleCloseDeleteAccountModal = () => {
		setDeleteAccountModalOpen(false)
	}

	const handleFileChange = async (event) => {
		const file = event.target.files[0]

		if (file) {
			// 1. 파일 확장자 유효성 검사 (JPG, PNG만 허용)
			const allowedTypes = ['image/jpeg', 'image/png']
			if (!allowedTypes.includes(file.type)) {
				alert('JPG 및 PNG 이미지 형식만 허용됩니다.')
				return
			}

			// 2. 파일 크기 유효성 검사 (5MB 이하만 허용)
			const maxSize = 5 * 1024 * 1024
			if (file.size > maxSize) {
				alert('파일 크기는 5MB 이하여야 합니다.')
				return
			}

			const userId = auth.user?.id

			try {
				// S3에 이미지 업로드
				const imageUrl = await uploadS3(userId, 'profile', file)

				if (imageUrl) {
					// 프로필 이미지 상태 업데이트 (UI에 즉시 반영)
					setProfileImage(`${imageUrl}?timestamp=${new Date().getTime()}`)

					// 데이터베이스에 이미지 URL 저장
					const updateProfileResponse = await axios.patch(
						`${API_ENDPOINT}/users/update`,
						{
							profileType: imageUrl, // 'profileType' 필드에 이미지 URL 저장
						},
						{
							headers: { Authorization: `Bearer ${token}` },
						},
					)

					if (updateProfileResponse.status === 200) {
						console.log(
							'프로필 이미지가 데이터베이스에 성공적으로 저장되었습니다:',
							imageUrl,
						)
					} else {
						console.error('프로필 이미지 URL DB 저장 실패:', updateProfileResponse.data)
						throw new Error('Failed to save image URL to database.')
					}
				} else {
					console.error('S3 이미지 업로드 실패: imageUrl이 반환되지 않았습니다.')
					throw new Error('Failed to upload image to S3.')
				}
			} catch (error) {
				console.error('이미지 변경 중 오류 발생:', error)
				alert('프로필 이미지 변경 중 오류가 발생했습니다. 다시 시도해주세요.')
			}
		}
	}

	const handleMessageFromPopup = useCallback(
		(event) => {
			if (event.source !== popupRef.current) return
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
					console.log(newInfo)
					console.log('auth:', auth)
					if (
						newInfo.name === auth.user?.name &&
						newInfo.phoneNumber === auth.user?.phone
					) {
						setVerifyingError('본인인증이 완료된 상태입니다.')
						setPasswordModalOpen(true)
					} else {
						setVerifyingError('개인정보가 일치하지 않습니다.')
						setVerifiedStatus('notTried')
					}
				} else {
					console.error('Nice 본인인증 최종 실패:', popupMessage)
					setInfo({ name: '', phoneNumber: '' }) // Clear info on failure
					setVerifiedStatus('failed') // Update status in parent
					setMessage(`본인인증에 실패했어요: ${popupMessage}`) // Display failure message
				}
			}
		},
		[
			setVerifiedStatus,
			handleVerificationSuccess,
			setPasswordModalOpen,
			auth.user?.name,
			auth.user?.phone,
		],
	) // Dependencies for useCallback
	const handleVerificationNice = async () => {
		try {
			const returnURL = `${window.location.origin}/certify/complete`
			console.log('시도중')
			popupRef.current = await certificateNice(returnURL, 'popupForPassword') // 나중에 백엔드 연동할 부분			console.log('certificateNice가 잘 실행되었다')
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
	useEffect(() => {
		window.addEventListener('message', handleMessageFromPopup)
		axios
			.get(`${API_ENDPOINT}/users/my-page/${userId}`)
			.then((res) => {
				console.log('res:', res.data)
				setProfileImage(res?.data?.profileType)
				setName(res?.data?.name)
				setEmail(res?.data?.email)
				setPhoneNumber(res?.data?.phone)
			})
			.catch(console.error)
		axios
			.get(`${API_ENDPOINT}/users/user/pro/search/${auth.user?.name}`)
			.then((res) => {
				console.log('res:', res.data)
				const User = res.data.filter((user) => auth.user?.id === user.id)
				const proUser = User[0]
				methods.setValue('message', proUser?.notification)
			})
			.catch(console.error)
	}, [userId, setVerifyingError])

	return (
		<FormProvider {...methods}>
			<div className={styles.basicWrapper}>
				<BackButton />
				<form className={styles.basicForm} onSubmit={methods.handleSubmit(onSubmit)}>
					<div className={styles.basicInfoTitleBox}>
						<h2 className={styles.basicInfoTitle}>기본 정보</h2>

						<span className={styles.explain}> 계정, 연락처, 서비스 동의 등</span>
					</div>
					<div className={styles.headerImageContainer}>
						<div className={styles.profileImageContainer}>
							<img
								src={profileImage}
								alt="프로필 이미지"
								className={styles.profileImage}
							/>
						</div>
						<div
							className={styles.changeImageContainer}
							onClick={handleImageChangeClick}>
							<img src="/images/pencil-icon.png" className={styles.changeImage} />
						</div>
						<input
							type="file"
							ref={fileInputRef}
							style={{ display: 'none' }}
							accept="image/*"
							onChange={handleFileChange}
						/>
					</div>
					<div className={styles.basicBox}>
						<SideOpenedField position="top" label="이름" value={name} />
						<SideOpenedField label="계정" value={email} />
						<SideOpenedField
							label="비밀번호"
							value={verifyingError}
							onAction={handleChangePassword}
							actionLabel="비밀번호 재설정"
						/>
						<SideOpenedField
							label="연락처"
							value={phoneNumber}
							onAction={handleChangePhone}
							actionLabel="변경"
						/>
						<div style={{ borderBottom: '1px solid #ECECEC' }}>
							<div>
								<input
									type="checkbox"
									id="protection"
									{...methods.register('protection', {
										required: '필수 약관입니다.',
									})}
									style={{ display: 'none' }}
									onChange={() => handleCheck(`protection`)}
								/>
								<label htmlFor="protection" className={styles.termsLabel}>
									<div className={styles.labelShow}>
										<small>개인정보 처리 방침 </small>
										<button type="button" className={styles.showContent}>
											내용보기{' '}
											<ChevronRightIcon
												className="h-6 w-6 text-gray-500"
												style={{
													width: '10px',
													height: '10px',
												}}
											/>
										</button>
									</div>
									<span className={styles.right}>
										<CheckCircleIcon
											className="h-6 w-6 text-gray-500"
											style={{
												width: '20px',
												height: '20px',
												color: methods.watch('protection')
													? '#1B1B1B'
													: 'ECECEC',
											}}
										/>
									</span>
								</label>
							</div>
							<div>
								<input
									type="checkbox"
									id="useTerms"
									{...methods.register('useTerms', {
										required: '필수 약관입니다.',
									})}
									style={{ display: 'none' }}
									onChange={() => handleCheck(`useTerms`)}
								/>
								<label htmlFor="useTerms" className={styles.termsLabel}>
									<div className={styles.labelShow}>
										<small>서비스 이용약관 </small>
										<button type="button" className={styles.showContent}>
											내용보기{' '}
											<ChevronRightIcon
												className="h-6 w-6 text-gray-500"
												style={{
													width: '10px',
													height: '10px',
												}}
											/>
										</button>
									</div>
									<span className={styles.right}>
										<CheckCircleIcon
											className="h-6 w-6 text-gray-500"
											style={{
												width: '20px',
												height: '20px',
												color: methods.watch('useTerms')
													? '#1B1B1B'
													: 'ECECEC',
											}}
										/>
									</span>
								</label>
							</div>
							<div>
								<input
									type="checkbox"
									id="cash"
									{...methods.register('cash', { required: '필수 약관입니다.' })}
									style={{ display: 'none' }}
									onChange={() => handleCheck(`cash`)}
								/>
								<label htmlFor="cash" className={styles.termsLabel}>
									<div className={styles.labelShow}>
										<small>전자금융거래 이용 동의서</small>
										<button type="button" className={styles.showContent}>
											내용보기{' '}
											<ChevronRightIcon
												className="h-6 w-6 text-gray-500"
												style={{
													width: '10px',
													height: '10px',
												}}
											/>
										</button>
									</div>
									<small className={styles.right}>
										<CheckCircleIcon
											className="h-6 w-6 text-gray-500"
											style={{
												width: '20px',
												height: '20px',
												color: methods.watch('cash') ? '#1B1B1B' : 'ECECEC',
											}}
										/>
									</small>
								</label>
							</div>
							<div>
								<input
									type="checkbox"
									id="message"
									{...methods.register('message')}
									style={{ display: 'none' }}
									onChange={() => handleCheck(`message`)}
								/>
								<label htmlFor="message" className={styles.termsLabel}>
									<div className={styles.labelShow}>
										<small>
											서비스 알림 수신 동의
											<span className="choice"> (선택) </span>
										</small>
										<div className={styles.comment}>
											(계약 제안·승인 등 중요한 알림이 실시간으로 전달됩니다)
										</div>
										<button type="button" className={styles.showContent}>
											내용보기{' '}
											<ChevronRightIcon
												className="h-6 w-6 text-gray-500"
												style={{
													width: '10px',
													height: '10px',
												}}
											/>
										</button>
									</div>
									<small className={styles.right}>
										<CheckCircleIcon
											style={{
												width: '20px',
												height: '20px',
												color: methods.watch('message')
													? '#1B1B1B'
													: 'ECECEC',
											}}
										/>
									</small>
								</label>
							</div>
						</div>
						<div className={styles.belowBtns}>
							<button
								className={styles.outBtn}
								type="button"
								onClick={handleDeleteAccountModal}>
								회원탈퇴
							</button>
							<button className={styles.nextButton} type="submit">
								저장
							</button>
						</div>
					</div>
				</form>
				{isPasswordModalOpen && (
					<PasswordChangeModal
						isOpen={isPasswordModalOpen}
						onClose={handleClosePasswordModal}
						onSubmit={onSubmit}
					/>
				)}
				{isChangePhoneModalOpen && (
					<PhoneChangeModal
						isOpen={isChangePhoneModalOpen}
						onClose={handleChangePhoneModal}
						name={name}
						phoneNumber={phoneNumber}
						onSubmit={onSubmit}
					/>
				)}
				{isDeleteAccountModalOpen && (
					<DeleteAccountModal
						isOpen={isDeleteAccountModalOpen}
						onClose={handleCloseDeleteAccountModal}
					/>
				)}
			</div>
		</FormProvider>
	)
}
