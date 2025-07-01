import './FirstTourproSignup.scss' // 스타일 분리
import { useForm, FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import BasicField from '../components/BasicField/BasicField'
import SignupInfos from '../components/BasicField/SignupInfos'
import ValidationMap from '../components/BasicField/ValidationMap'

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
