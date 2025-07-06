import './FirstTourproSignup.scss' // 스타일 분리
import React from 'react'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import BasicField from '../components/BasicField/BasicField'
import SignupInfos from '../components/BasicField/SignupInfos'
import ValidationMap from '../components/BasicField/ValidationMap'
import { MdArrowForwardIos } from 'react-icons/md'
import { FaCircleCheck } from 'react-icons/fa6'

const FirstTourproSignup = () => {
	const navigate = useNavigate()
	const methods = useForm()
	const [emailCheckResult, setEmailCheckResult] = React.useState(null)

	const handleNext = async (data) => {
		// 중복 확인 결과가 'available'이 아니면 에러 띄우고 중단
		if (emailCheckResult !== 'available') {
			methods.setError('email', {
				type: 'manual',
				message: '이메일 중복 확인이 필요합니다.',
			})
			return
		}

		console.log('제출된 데이터:', data)
		navigate('/next-page')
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
	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(handleNext)}>
				<div className="signup-wrapper">
					<div className="strong-title">투어프로 회원가입</div>
					<div className="signup-box">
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
								<label htmlFor="fullTerms" className="full-terms">
									전체 동의
									<span className="right">
										<FaCircleCheck
											style={{
												opacity: watchedTerms.every(Boolean) ? 1 : 0.3,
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
								<label htmlFor="protection" className="terms-label">
									<div className="label-show">
										<span>개인정보 처리 방침 </span>
										<button type="button" className="show-content">
											내용보기 <MdArrowForwardIos />
										</button>
									</div>
									<span className="right">
										<FaCircleCheck
											style={{
												opacity: methods.watch('protection') ? 1 : 0.3,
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
								<label htmlFor="useTerms" className="terms-label">
									<div className="label-show">
										<span>서비스 이용약관 </span>
										<button type="button" className="show-content">
											내용보기 <MdArrowForwardIos />
										</button>
									</div>
									<span className="right">
										<FaCircleCheck
											style={{ opacity: methods.watch('useTerms') ? 1 : 0.3 }}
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
								<label htmlFor="cash" className="terms-label">
									<div className="label-show">
										<span>전자금융거래 이용 동의서</span>
										<button type="button" className="show-content">
											내용보기 <MdArrowForwardIos />
										</button>
									</div>
									<span className="right">
										<FaCircleCheck
											style={{ opacity: methods.watch('cash') ? 1 : 0.3 }}
										/>
									</span>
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
								<label htmlFor="message" className="terms-label">
									<div className="label-show">
										<span>
											서비스 알림 수신 동의
											<span className="choice"> (선택) </span>
										</span>
										<button type="button" className="show-content">
											내용보기 <MdArrowForwardIos />
										</button>
									</div>
									<span className="right">
										<FaCircleCheck
											style={{ opacity: methods.watch('message') ? 1 : 0.3 }}
										/>
									</span>
								</label>
							</div>
						</div>
						{/*필수 폼이 모두 작성되지 않았으면 비활성화*/}
						<button className="btn-with-input" type="submit">
							다음
						</button>
					</div>
				</div>
			</form>
		</FormProvider>
	)
}

export { FirstTourproSignup }
