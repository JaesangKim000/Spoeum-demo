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
	const onSubmit = (data) => {
		console.log(data)
	}

	const handleGoBack = () => {
		navigate(-1)
	}

	const handleNext = () => {
		methods.handleSubmit((data) => {
			console.log('Submitted Data:', data) // 저장된 폼 데이터 확인용
			navigate('/next-page') // 다음 페이지 경로로 이동
		})()
	}
	const handleCheck = (e, target) => {
		if (e.currentTarget.checked) {
			methods.setValue(target, true)
		} else {
			methods.setValue(`fullTerms`, false)
			methods.setValue(target, false)
		}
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
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<div className="signup-wrapper">
					<button className="back-button" onClick={handleGoBack}>
						← 뒤로
					</button>
					<div className="signup-box">
						<div className="strong-title">투어프로 회원가입</div>
						{SignupInfos.map((info) => {
							const Component = info.component || BasicField
							return (
								methods.register && (
									<Component
										name={info.name}
										{...info}
										validation={ValidationMap[info.validationType]}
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
								<label htmlFor="fullTerms" className="terms-label">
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
									{...methods.register('protection')}
									style={{ display: 'none' }}
									onClick={(e) => handleCheck(e, `protection`)}
								/>
								<label htmlFor="protection" className="terms-label">
									개인정보 처리 방침{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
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
									{...methods.register('useTerms')}
									style={{ display: 'none' }}
									onClick={(e) => handleCheck(e, `useTerms`)}
								/>
								<label htmlFor="useTerms" className="terms-label">
									서비스 이용약관{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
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
									id="message"
									{...methods.register('message')}
									style={{ display: 'none' }}
									onClick={(e) => handleCheck(e, `message`)}
								/>
								<label htmlFor="message" className="terms-label">
									서비스 알림 수신 동의{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck
											style={{ opacity: methods.watch('message') ? 1 : 0.3 }}
										/>
									</span>
								</label>
							</div>
							<div>
								<input
									type="checkbox"
									id="cash"
									{...methods.register('cash')}
									style={{ display: 'none' }}
									onClick={(e) => handleCheck(e, `cash`)}
								/>
								<label htmlFor="cash" className="terms-label">
									전자금융거래 이용 동의서{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck
											style={{ opacity: methods.watch('cash') ? 1 : 0.3 }}
										/>
									</span>
								</label>
							</div>
						</div>
						{/*필수 폼이 모두 작성되지 않았으면 비활성화*/}
						<button className="next-button" onClick={handleNext}>
							다음
						</button>
					</div>
				</div>
			</form>
		</FormProvider>
	)
}

export { FirstTourproSignup }
