import { useState } from 'react'
import './EmailField.scss'
import { set, useFormContext } from 'react-hook-form'
import ValidationMap from '../BasicField/ValidationMap'

const EmailField = ({ name = 'email' }) => {
	const {
		register,
		formState: { errors },
		trigger,
		getValues,
		setValue,
	} = useFormContext() /*register,formState*/

	const [emailCheckResult, setEmailCheckResult] = useState(null)

	async function handleEmailCheck({ name, getValues, setEmailCheckResult }) {
		const value = getValues(name)

		if (value === 'spoeumpro@gmail.com') {
			setEmailCheckResult('exists')
		} else {
			setEmailCheckResult('available')
		}
	}

	return (
		<div className="info-box">
			<span>이메일</span>
			<div
				className={`fillin-box ${errors?.[name] || emailCheckResult === 'exists' ? 'error' : ''}`}>
				{/*fillin-box의 클래스 이름은 해당 필드에 에러가 났거나 이메일 체크 리절트가 '존재한다'로 나오면 에러를 갖다 붙여지게 된다*/}
				<input
					{...register(name, ValidationMap.email)} //name이라는 이름으로 input을 react hook form에 등록,유효성 검사 조건도 동시에 등록
					className="fillin-input"
					type="text"
					placeholder="이메일@email.com"
					onChange={() => {
						setEmailCheckResult(null) // 입력값이 바뀌면 중복확인 결과 초기화
					}}
				/>
				<button
					type="button"
					className="duplicate-check-btn"
					onClick={async () => {
						const isValid = await trigger('email') //“React Hook Form이 관리하는 필드 중에서 'email'이라는 이름으로 등록된 input필드에 대해 유효성 검사를 실행해줘.” 왜냐? props로 name이 전달되는데 기본값은 'email'이기 때문이다.
						if (!isValid) return // 앞의 isValid값이 Promise객체(아직 안정해졌을때 임의로 할당되는 객체, trigger는 오래걸리는 비동기함수라 await으로 끝날때 까지 기다려달라고 해서)로 받지 않게끔 하기
						await handleEmailCheck({
							name,
							getValues,
							setEmailCheckResult,
						})
					}}>
					중복확인
				</button>
			</div>
			<div>
				{/* 에러 메시지 */}
				{errors?.[name] && (
					<div style={{ height: '1.5em' }}>
						<small className="validation-msg" style={{ color: 'red' }}>
							{errors[name].message}
						</small>
					</div>
				)}

				{/* 중복 확인 메시지 */}

				{emailCheckResult === 'available' && !errors[name] && (
					<div style={{ height: '1.5em' }}>
						<small className="validation-msg" style={{ color: 'green' }}>
							사용 가능한 계정입니다.
						</small>
					</div>
				)}
				{emailCheckResult === 'exists' && !errors[name] && (
					<div style={{ height: '1.5em' }}>
						<small className="validation-msg" style={{ color: 'red' }}>
							이미 존재하는 계정입니다.
						</small>
					</div>
				)}
			</div>
		</div>
	)
}

export default EmailField
