import styles from './SignupTourCaddieFirstPage.module.scss' // 스타일 분리
import React from 'react'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import BasicField from '../FirstSignup/components/BasicField/BasicField'
import SignupInfos from './SignupInfos'
import ValidationMap from '../FirstSignup/components/BasicField/ValidationMap'
import { CheckCircleIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import ToggleButtonGroup from '../../../components/ToggleButtonGroup/ToggleButtonGroup'

const SignupTourCaddieFirstPage = () => {
	const navigate = useNavigate()
	const methods = useForm({
		defaultValues: {
			gender: 'female',
			nationality: 'domestic',
		},
	})
	const [emailCheckResult, setEmailCheckResult] = React.useState(null)

	const handleNext = async (data) => {
		// 중복 확인 결과가 'available'이 아니면 에러 띄우고 중단
		if (emailCheckResult !== 'available') {
			methods.setError('email', {
				type: 'manual',
				message: '이메일 중복 확인이 필요합니다.',
			})
			setEmailCheckResult(false)
			return
		}

		console.log('제출된 데이터:', data)
		sessionStorage.setItem('SignupCaddieFirstData', JSON.stringify(data))
		navigate('/signup/tour-caddie/verification')
	}

	const handleToggle = (value) => {
		methods.setValue('gender', value)
	}

	const handleToggleNationality = (value) => {
		methods.setValue('nationality', value)
	}

	const handleCheck = (target) => {
		const current = methods.getValues(target)
		methods.setValue(target, !current)
		methods.setValue('fullTerms', false)
	}
	const handleAllCheck = () => {
		if (watchedTerms.some((val) => val === true)) {
			methods.setValue(`protection`, false)
			methods.setValue(`useTerms`, false)
			methods.setValue(`message`, false)
			methods.setValue(`cash`, false)
		} else {
			methods.setValue(`protection`, true)
			methods.setValue(`useTerms`, true)
			methods.setValue(`message`, true)
			methods.setValue(`cash`, true)
		}
	}
	const watchedTerms = useWatch({
		control: methods.control,
		name: ['protection', 'useTerms', 'message', 'cash'],
	})

	const requiredFields = SignupInfos.filter(
		(info) => ValidationMap[info.validationType]?.required,
	).map((info) => info.name)

	const allRequiredFields = [...requiredFields, 'gender', 'protection', 'useTerms', 'cash']

	const watchedAll = useWatch({
		control: methods.control,
		name: allRequiredFields,
	})
	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleNext)}>
				<div className={styles.signupWrapper}>
					<div className={styles.strongTitle}>투어캐디 회원가입</div>
					<div className={styles.signupBox}>
						<ToggleButtonGroup
							toggleFieldLabel="성별"
							toggleFieldVariable={methods.watch('gender')}
							toggleOption={[
								{ label: '여자', value: 'female' },
								{ label: '남자', value: 'male' },
							]}
							onChange={handleToggle}
						/>
						<ToggleButtonGroup
							toggleFieldLabel="국적"
							toggleFieldVariable={methods.watch('nationality')}
							toggleOption={[
								{ label: '내국인', value: 'domestic' },
								{ label: '외국인', value: 'foreign' },
							]}
							onChange={handleToggleNationality}
						/>
						{SignupInfos.map((info) => {
							const Component = info.component || BasicField
							return (
								methods.register && (
									<Component
										name={info.name}
										{...info}
										validation={ValidationMap[info.validationType]}
										emailCheckResult={emailCheckResult}
										setEmailCheckResult={setEmailCheckResult}
									/>
								)
							)
						})}

						{/* <BasicField label={'이메일'} validation={ValidationMap['email']} /> */}
						<div>
							<div>
								<input
									type="checkbox"
									id="fullTerms"
									style={{ display: 'none' }}
									onClick={handleAllCheck}
								/>
								<label htmlFor="fullTerms" className={styles.fullTerms}>
									전체 동의
									<span className={styles.right}>
										<CheckCircleIcon
											className="h-6 w-6 text-gray-500"
											style={{
												width: '24px',
												height: '24px',
												color: watchedTerms.every(Boolean)
													? '#1B1B1B'
													: '#ECECEC',
											}}
										/>
									</span>
								</label>
							</div>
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
						{/*필수 폼이 모두 작성되지 않았으면 비활성화*/}
						<button
							className={styles.nextButton}
							type="submit"
							style={{
								backgroundColor: watchedAll.every(Boolean) ? '#1b1b1b' : '#e4e4e4',
							}}
							disabled={!watchedAll.every(Boolean)}>
							다음
						</button>
					</div>
				</div>
			</form>
		</FormProvider>
	)
}

export default SignupTourCaddieFirstPage
