import './EmailField.scss'
import { useFormContext } from 'react-hook-form'
import { useState } from 'react'

const EmailField = ({ name }) => {
	const {
		register,
		formState: { errors },
		trigger,
		getValues,
	} = useFormContext()

	const [emailCheckResult, setEmailCheckResult] = useState(null) // 'available' | 'exists'

	const handleEmailCheck = async () => {
		const isValid = await trigger(name)
		if (!isValid) return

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
				className={`fillin-box ${errors[name] || emailCheckResult === 'exists' || emailCheckResult === 'invalid' ? 'error' : ''}`}>
				<input
					{...register(name, {
						required: '이메일은 필수 입력입니다.',
						pattern: {
							value: /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i,
							message: '이메일 형식에 맞지 않습니다.',
						},
					})}
					className="fillin-input"
					type="text"
					placeholder="이메일@email.com"
				/>
				<button type="button" className="duplicate-check-btn" onClick={handleEmailCheck}>
					중복확인
				</button>
			</div>

			{/* 오류 메시지 */}
			{errors[name] && (
				<small className="validation-msg" style={{ color: 'red' }}>
					{errors[name].message}
				</small>
			)}

			{/* 중복 확인 결과 */}
			{emailCheckResult === 'available' && !errors[name] && (
				<small className="validation-msg" style={{ color: 'green' }}>
					사용 가능한 계정이에요.
				</small>
			)}
			{emailCheckResult === 'exists' && !errors[name] && (
				<small className="validation-msg" style={{ color: 'red' }}>
					이미 있는 계정이에요 <a href="#">로그인 하러가기</a>
				</small>
			)}
			<div style={{ height: '1.5em' }}></div>
		</div>
	)
}

export default EmailField
