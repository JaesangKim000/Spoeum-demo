import React from 'react'
import { useFormContext } from 'react-hook-form'

const FirstnameField = () => {
	const {
		register,
		formState: { errors },
	} = useFormContext()

	return (
		<h2 className="info-box">
			<span>영문 이름(First name)</span>
			<div className="fillin-box">
				<input
					className="fillin-input"
					type="text"
					placeholder="대회에 사용되는 영어 이름을 입력해주세요"
					{...register('firstName', {
						required: '이름은 필수 입력입니다.',
						pattern: {
							value: /^[A-Za-z]+$/,
							message: '영문 이름만 입력해주세요.',
						},
					})}
				/>
			</div>
			{errors.firstName && <p className="validation-msg">{errors.firstName.message}</p>}
		</h2>
	)
}

export default FirstnameField
