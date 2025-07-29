import React from 'react'
import styles from './Login.module.scss'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { InputField } from '../../components/InputField/InputField'
import ValidationMap from '../signup/FirstSignup/components/BasicField/ValidationMap'
import axios from 'axios'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'
import { navigateWithLocal } from '../../utils/navigateWithLocal'
import { useAuthStatus } from '../../utils'

export const Login = () => {
	const [auth, onChangeAuth] = useAuthStatus()
	const BASE_URL = process.env.REACT_APP_API_ENDPOINT
	const methods = useForm()
	const navigate = useNavigate()

	// esLint 해결

	const {
		handleSubmit,
		register,
		formState: { errors },
		setError,
		clearErrors,
	} = methods

	const onSubmit = async (data) => {
		try {
			const response = await axios.post(`${BASE_URL}/auth/signin`, {
				email: data.email,
				password: data.password,
			})
			console.log('response:', response)
			const { token, user } = response.data || {}
			if (!response) {
				setError('root.server', {
					type: 'server',
					message: '계정 혹은 비밀번호가 일치하지 않아요',
				})
			} else if (token && user) {
				if (user.userType === 'tourPro') {
					navigateWithLocal(navigate, 'token', token, '/home')
					onChangeAuth(JSON.stringify(user))
				} else if (user.userType === 'tourCaddie') {
					navigateWithLocal(navigate, 'token', token, '/')
					onChangeAuth(JSON.stringify(user))
					console.log('auth:', auth)
				}
			}

			console.log('Login data submitted:', data)
		} catch (err) {
			setError('root.server', {
				type: 'server',
				message: '계정 혹은 비밀번호가 일치하지 않아요',
			})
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
						{errors.root?.server && (
							<div className={styles.errorBanner}>
								<ExclamationCircleIcon
									style={{ width: '18px', height: '18px', color: '#ff5d5d' }}
								/>
								<span>{errors.root.server.message}</span>
							</div>
						)}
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
							<a href="/test/find/credentials" className={styles.find}>
								계정/비밀번호 찾기
							</a>
							<a href="/signup" className={styles.signup}>
								회원가입
							</a>
						</div>
					</div>
				</div>
			</form>
		</FormProvider>
	)
}
