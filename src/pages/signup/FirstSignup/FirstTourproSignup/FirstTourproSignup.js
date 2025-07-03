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
						<form>
							<div>
								<button onClick={() => handleAgreeCheck('allYes')}>
									<input
										type="hidden"
										name="allYes"
										id="allYes"
										{...methods.register('allYes', {
											required: {
												valueAsBoolean: true,
											},
										})}></input>
									전체 동의{' '}
									<span className="right">
										<FaCircleCheck />
									</span>
								</button>
							</div>
							<div>
								<button onClick={() => handleAgreeCheck('allYes')}>
									<input
										type="hidden"
										name="termYes"
										id="termYes"
										{...methods.register('termYes', {
											required: {
												valueAsBoolean: true,
											},
										})}></input>
									개인정보 처리 방침{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck />
									</span>
								</button>
							</div>
							<div>
								<button>
									서비스 이용약관{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck />
									</span>
								</button>
							</div>
							<div>
								<button htmlFor="termsYes">
									전자 금융거래 이용 동의서{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck />
									</span>
								</button>
							</div>
							<div>
								<button htmlFor="optYes">
									서비스 알림 수신동의{' '}
									<button>
										내용보기 <MdArrowForwardIos />
									</button>
									<span className="right">
										<FaCircleCheck />
									</span>
								</button>
							</div>
						</form>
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
