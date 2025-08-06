import React from 'react'
import styles from './Login.module.scss'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { InputField } from '../../components/fields/InputField/InputField'
import ValidationMap from '../signup/FirstSignup/components/BasicField/ValidationMap'
import axios from 'axios'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'
import { navigateWithLocal } from '../../utils/navigateWithLocal'
import { useAuthStatus } from '../../utils'

export const Login = () => {
	const [auth, onChangeAuth] = useAuthStatus()
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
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

	const fetchCaddiePreferredContract = async (user) => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/users/${user.id}/preferred-contract`)
			console.log('response:', response)
			// 선호계약정보가 없는 경우 true 반환
			return (
				response.data.domesticContract === null || response.data.overseasContract === null
			)
		} catch (err) {
			console.error('error:', err)
			// 에러 발생 시 선호계약정보가 없다고 가정
			return true
		}
	}

	const onSubmit = async (data) => {
		try {
			const response = await axios.post(`${API_ENDPOINT}/auth/signin`, {
				email: data.email,
				password: data.password,
			})
			console.log('response:', response)
			const { token, user } = response.data || {}
			if (token && user) {
				if (user.userType === 'tourPro') {
					/* 가입대기 여부 확인 keyword로 검색시 승인된 사용자들만 로그인 하게끔 
					try {
						const profRes = await axios.get(
							`${BASE_URL}/users/user/pro/search/${userName}`,
						)
						console.log('profRes:', profRes)
						if (!profRes.data || profRes.data.length === 0) {
							setError('root.server', {
								type: 'server',
								message: '계정 정보 조회 중 오류가 발생했어요.',
							})
							return
						}
					} catch (profileErr) {
						setError('root.server', {
							type: 'server',
							message: '가입 대기 중인 상태에요.',
						})
						return
					}
					*/
					navigateWithLocal(navigate, 'token', token, '/home')
					onChangeAuth(JSON.stringify(user))
				} else if (user.userType === 'tourCaddie') {
					onChangeAuth(JSON.stringify(user))
					console.log('auth:', auth)
					const hasNoPreferredContract = await fetchCaddiePreferredContract(user)
					console.log('hasNoPreferredContract:', hasNoPreferredContract)
					if (hasNoPreferredContract) {
						// 선호계약정보가 없는 경우 온보딩 페이지로 이동
						navigateWithLocal(navigate, 'token', token, '/onboarding/caddie-domestic')
					} else {
						// 선호계약정보가 있는 경우 홈페이지로 이동
						navigateWithLocal(navigate, 'token', token, '/')
					}
				}
			}

			console.log('Login data submitted:', data)
		} catch (err) {
			if (err.status === '404') {
				setError('root.server', {
					type: 'server',
					message: '가입 대기 중인 상태에요.',
				})
				return
			}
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
