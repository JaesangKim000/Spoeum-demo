import { useState } from 'react'
import styles from './PasswordChangeModal.module.scss'

export const PasswordChangeModal = ({ isOpen, onClose, onSubmit }) => {
	const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[^\s]{10,16}$/
	const [currentPassword, setCurrentPassword] = useState('')
	const [newPassword, setNewPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	if (!isOpen) return null
	const handleSubmit = (e) => {
		e.preventDefault()
		if (!passwordPattern.test(newPassword)) {
			console.log('영문, 숫자 등이 포함된 10~16자 비밀번호를 입력해 주세요.')
			return
		} else if (newPassword !== confirmPassword) {
			console.log('새 비밀번호와 확인이 일치하지 않습니다.')
			return
		}
		// TODO: 비밀번호 변경 로직 구현

		console.log({ currentPassword, newPassword })
		onClose()
	}

	return (
		<div className={styles.overlayStyle}>
			<div className={styles.modalStyle}>
				<h2 className={styles.title}>비밀번호 변경</h2>
				<form onSubmit={handleSubmit}>
					<div>
						<label>새 비밀번호</label>
						<br />
						<input
							type="password"
							value={newPassword}
							onChange={(e) => setNewPassword(e.target.value)}
							required
						/>
					</div>
					<div>
						<label>비밀번호 확인</label>
						<br />
						<input
							type="password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
						/>
					</div>
					<div style={{ marginTop: '16px', textAlign: 'right' }}>
						<button type="button" onClick={onClose} style={{ marginRight: '8px' }}>
							취소
						</button>
						<button type="submit" onClick={handleSubmit}>
							변경
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}
