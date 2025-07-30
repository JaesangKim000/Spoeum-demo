import { useEffect, useRef, useState } from 'react'
import styles from './BasicInfo.module.scss'
import BackButton from '../../components/buttons/BackButton/BackButton'
import { SideOpenedField } from '../../components/fields/SideOpenedField/SideOpenedField'
import axios from 'axios'
import { convertURLtoFile, uploadS3, useAuthStatus } from '../../utils'
import { PasswordChangeModal } from '../../components/modal/PasswordChangeModal'
import { PhoneChangeModal } from '../../components/modal/PhoneChangeModal'
import { useForm, useWatch } from 'react-hook-form'
import { CheckCircleIcon, ChevronRightIcon } from '@heroicons/react/24/solid'

export const BasicInfo = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const methods = useForm()

	const handleCheck = (target) => {
		const current = methods.getValues(target)
		methods.setValue(target, !current)
		methods.setValue('fullTerms', false)
	}

	const [profileImage, setProfileImage] = useState('/images/Onboard-default-image.png')
	const [name, setName] = useState('')
	const [email, setEmail] = useState('')
	const [phoneNumber, setPhoneNumber] = useState('')
	const [notification, setNotification] = useState(false)

	const [isPasswordModalOpen, setPasswordModalOpen] = useState(false)
	const [isChangePhoneModalOpen, setChangePhoneModalOpen] = useState(false)

	const fileInputRef = useRef(null)
	const [auth, onChangeAuth] = useAuthStatus()
	console.log('auth:', auth)
	const userId = auth.user?.id
	const handleImageChangeClick = () => {
		fileInputRef.current.click()
	}

	const handleChangePassword = () => {
		setPasswordModalOpen(true)
	}

	const handleClosePasswordModal = () => {
		setPasswordModalOpen(false)
	}
	const handleChangePhone = () => {
		setChangePhoneModalOpen(true)
	}

	const handleChangePhoneModal = () => {
		setChangePhoneModalOpen(false)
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
						`${API_ENDPOINT}/users/${userId}`,
						{
							profileType: imageUrl, // 'profileType' 필드에 이미지 URL 저장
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

	useEffect(() => {
		axios
			.get(`${API_ENDPOINT}/users/my-page/${userId}`)
			.then((res) => {
				console.log('res:', res.data)
				setProfileImage(res?.data?.profileType)
				setName(res?.data?.name)
				setEmail(res?.data?.email)
				setPhoneNumber(res?.data?.phone)
				//setNotification(res?.data?.notification)
			})
			.catch(console.error)
	}, [userId])

	return (
		<div className={styles.basicWrapper}>
			<BackButton />
			<div className={styles.basicForm}>
				<div className={styles.headerImageContainer}>
					<div className={styles.profileImageContainer}>
						<img
							src={profileImage}
							alt="프로필 이미지"
							className={styles.profileImage}
						/>
					</div>
					<div className={styles.changeImageContainer} onClick={handleImageChangeClick}>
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
											color: methods.watch('useTerms') ? '#1B1B1B' : 'ECECEC',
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
											color: methods.watch('message') ? '#1B1B1B' : 'ECECEC',
										}}
									/>
								</small>
							</label>
						</div>
					</div>
					<div>
						{isPasswordModalOpen && (
							<PasswordChangeModal
								isOpen={isPasswordModalOpen}
								onClose={handleClosePasswordModal}
							/>
						)}
						{isChangePhoneModalOpen && (
							<PhoneChangeModal
								isOpen={isChangePhoneModalOpen}
								onClose={handleChangePhoneModal}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}
