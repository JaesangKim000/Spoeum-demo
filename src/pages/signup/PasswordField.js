import React from 'react'
import { useFormContext } from 'react-hook-form'

const PasswordField = ({ name, label, placeholder, optional }) => {
	const {
		register,
		formState: { errors },
	} = useFormContext()

	return (
		<h2 className="info-box">
			<span>
				{label}
				{optional && <span className="choice"> (선택)</span>}
			</span>
			<div className="fillin-box">
				<input
					className="fillin-input"
					type="password"
					placeholder={placeholder}
					{...register(name, {
						required: !optional && '비밀번호는 필수 입력입니다.',
						pattern: {
							value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/,
							message: '비밀번호는 영문과 숫자를 포함한 8~16자여야 합니다.',
						},
					})}
				/>
				{errors[name] && <p className="validation-msg">{errors[name].message}</p>}
			</div>
		</h2>
	)
}

export default PasswordField
