import React from 'react'
import { useFormContext } from 'react-hook-form'

const LastnameField = () => {
	const {
		register,
		formState: { errors },
	} = useFormContext()

	return (
		<div className="field-container">
			<label htmlFor="lastName" className="info-box">
				<span>영문 성 (Last name)</span>
			</label>
			<div className="fillin-box">
				<input
					id="lastName"
					type="text"
					className="fillin-input"
					placeholder="대회에 사용되는 영어 성을 입력해주세요"
					{...register('lastName', {
						required: '영문 성을 입력해주세요.',
						pattern: {
							value: /^[A-Za-z]+$/,
							message: '영문 대소문자만 입력 가능합니다.',
						},
					})}
				/>
			</div>
			{errors.lastName && (
				<p className="validation-msg" role="alert">
					{errors.lastName.message}
				</p>
			)}
		</div>
	)
}

export default LastnameField
