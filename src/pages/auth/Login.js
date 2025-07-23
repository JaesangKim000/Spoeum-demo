import React from 'react'
import styles from './Login.module.scss'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { InputField } from '../../components/InputField/InputField'
import ValidationMap from '../signup/FirstSignup/components/BasicField/ValidationMap'
import axios from 'axios'

export const Login = () => {
	const BASE_URL = process.env.REACT_APP_API_ENDPOINT
	const methods = useForm()
	const {
		handleSubmit,
		register,
		formState: { errors },
	} = methods

	const onSubmit = async (data) => {
		try {
			const response = await axios.post(`${BASE_URL}/auth/signin`, {
				email: data.email,
				password: data.password,
			})
			console.log('response:', response)
			const { token, user } = response.data || {}
			if (token) {
				localStorage.setItem('token', JSON.stringify(token))
			}
			if (user) {
				localStorage.setItem('user', JSON.stringify(user))
			}
			console.log('Login data submitted:', data)
		} catch (err) {
			console.error('error:', err)
		}
	}

	const requiredFields = ['email', 'password']

	const watchedAll = useWatch({
		control: methods.control,
		name: requiredFields,
	})

	return (
		<FormProvider {...methods}>
			<form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
				<div className={styles.loginViewWrapper}>
					<span className={styles.title}>로그인</span>
					<div className={styles.loginBox}>
						<InputField
							name="email"
							label="이메일 계정"
							placeholder="이메일을 입력해주세요"
							validation={ValidationMap.email}
						/>
						<InputField
							name="password"
							label="비밀번호"
							placeholder="비밀번호를 입력해주세요"
							validation={ValidationMap.password}
						/>
						<button
							type="submit"
							className={styles.submitBtn}
							style={{
								backgroundColor: watchedAll.every(Boolean) ? '#1b1b1b' : '#e4e4e4',
							}}
							disabled={!watchedAll.every(Boolean)}
							onClick={handleSubmit(onSubmit)}>
							로그인
						</button>

						<div className={styles.linkBox}>
							<a href="/forgot" className={styles.find}>
								계정/비밀번호 찾기
							</a>
							<a href="/register" className={styles.signup}>
								회원가입
							</a>
						</div>
					</div>
				</div>
			</form>
		</FormProvider>
	)
}
