import { useState } from 'react'
import styles from './PasswordChangeModal.module.scss'
import { ExclamationCircleIcon } from '@heroicons/react/20/solid'
import axios from 'axios'
import { InputField } from '../fields/InputField/InputField'
import ValidationMap from '../../pages/signup/FirstSignup/components/BasicField/ValidationMap'
import { FormProvider, useFormContext, useWatch } from 'react-hook-form'

export const PasswordChangeModal = ({ isOpen, onClose, onSubmit }) => {
	const methods = useFormContext()
	const { handleSubmit, getValues } = methods
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[^\s]{10,16}$/

	const [errorMsg, setErrorMsg] = useState('')
	const token = localStorage.getItem('token').replace(/"/g, '')

	const [password, confirmPassword] = useWatch({
		control: methods.control,
		name: ['password', 'confirmPassword'],
	})
	const isMatching = Boolean(password) && Boolean(confirmPassword) && password === confirmPassword

	if (!isOpen) return null
	/*
	const onSubmit = async (e) => {
		e.preventDefault()
		if (!passwordPattern.test(newPassword)) {
			setErrorMsg('영문, 숫자 등이 포함된 10~16자 비밀번호를 입력해 주세요.')
			return
		} else if (newPassword !== confirmPassword) {
			setErrorMsg('새 비밀번호와 비밀번호 확인이 일치하지 않습니다.')
			return
		}
		try {
			await axios.patch(
				`${API_ENDPOINT}/users/update`,
				{
					password: newPassword,
				},
				{ headers: { Authorization: `Bearer ${token}` } },
			)
			//password:data.password
			//notification:data.notification 들도 보내야한다.
		} catch (error) {
			console.error(error)
		}
		console.log({ currentPassword, newPassword })
		onClose()
	}
	*/
	return (
		<FormProvider {...methods}>
			<div className={styles.overlayStyle}>
				<div className={styles.modalStyle}>
					<h2 className={styles.title}>비밀번호 재설정</h2>

					<form onSubmit={handleSubmit}>
						<div className={styles.passwordChangeBox}>
							<InputField
								name="password"
								type="password"
								label="새 비밀번호"
								placeholder="새 비밀번호를 입력해주세요"
								validation={ValidationMap.password}
							/>
							<InputField
								name="confirmPassword"
								type="password"
								label="비밀번호 확인"
								placeholder="같은 비밀번호를 입력해주세요"
								validation={ValidationMap.password}
							/>
							{/*<input
							className={styles.inputPassword}
							type="password"
							placeholder="새 비밀번호를 입력해주세요"
							value={newPassword}
							onChange={(e) => setNewPassword(e.target.value)}
							required
						/>*/}
							{errorMsg && (
								<div className={styles.errorBanner}>
									<ExclamationCircleIcon
										style={{ width: '18px', height: '18px', color: '#ff5d5d' }}
									/>
									{errorMsg}
								</div>
							)}
						</div>
						<div className={styles.buttonBox}>
							<button
								className={styles.cancelButton}
								type="button"
								onClick={onClose}
								style={{ marginRight: '8px' }}>
								닫기
							</button>
							<button
								className={styles.completeButton}
								type="submit"
								onClick={handleSubmit(onSubmit)}
								style={{
									backgroundColor: isMatching ? '#1b1b1b' : '#e4e4e4',
								}}
								disabled={!isMatching}>
								완료
							</button>
						</div>
					</form>
				</div>
			</div>
		</FormProvider>
	)
}
