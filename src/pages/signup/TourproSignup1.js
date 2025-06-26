import React from 'react'
import './TourproSignup1.scss' // 스타일 분리
import EmailField from './EmailField'
import BasicField from './BasicField'
import PasswordField from './PasswordField'
import LastnameField from './LastnameField'
import FirstnameField from './FirstnameField'
import BusinessLicenseField from './BusinessLicenseField'
import { useNavigate } from 'react-router-dom'
import { useForm, FormProvider } from 'react-hook-form'

const TourproSignup1 = () => {
	const navigate = useNavigate()
	const methods = useForm()
	const onSubmit = (data) => {
		console.log(data)
	}

	const handleGoBack = () => {
		navigate(-1) // 브라우저 뒤로가기
	}
	const fields = [
		{ component: EmailField, name: 'email', label: '이메일', placeholder: '이메일@email.com' },
		{
			component: PasswordField,
			name: 'password',
			label: '비밀번호',
			placeholder: '비밀번호를 입력해주세요',
		},
		{
			component: LastnameField,
			name: 'lastname',
			label: '영문 성(Last name)',
			placeholder: '대회에 사용되는 영어 성을 입력해주세요',
		},
		{
			component: FirstnameField,
			name: 'firstname',
			label: '영문 이름(First name)',
			placeholder: '대회에 사용되는 영어 이름을 입력해주세요',
		},
		{
			component: BasicField,
			name: 'mainSponsor',
			label: '메인스폰서',
			optional: true,
			placeholder: '메인스폰서를 선택해주세요',
		},
		{
			component: BasicField,
			name: 'agency',
			label: '에이전시',
			optional: true,
			placeholder: '에이전시를 선택해주세요',
		},
		{
			component: BusinessLicenseField,
			name: 'businessLicense',
			label: '사업자등록증',
			optional: true,
			placeholder: '파일을 업로드해주세요',
		},
	]

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit)}>
				<div className="signup-wrapper">
					<button className="back-button" onClick={handleGoBack}>
						← 뒤로
					</button>
					<div className="signup-box">
						<h1 className="strong-title">투어프로 회원가입</h1>
						{fields.map(({ component: Component, ...props }) => (
							<Component key={props.name} {...props} />
						))}
					</div>
				</div>
			</form>
		</FormProvider>
	)
}

export { TourproSignup1 }
