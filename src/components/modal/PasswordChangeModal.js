import { useState } from 'react'

export const PasswordChangeModal = ({ isOpen, onClose, onSubmit }) => {
	const [currentPassword, setCurrentPassword] = useState('')
	const [newPassword, setNewPassword] = useState('')
	const [confirmPassword, setConfirmPassword] = useState('')
	if (!isOpen) return null
	const handleSubmit = (e) => {
		e.preventDefault()
		if (newPassword !== confirmPassword) {
			alert('새 비밀번호와 확인이 일치하지 않습니다.')
			return
		}
		// TODO: 비밀번호 변경 로직 구현
		console.log({ currentPassword, newPassword })
		onClose()
	}

	const overlayStyle = {
		position: 'fixed',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: 'rgba(0,0,0,0.5)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		zIndex: 1000,
	}

	const modalStyle = {
		backgroundColor: '#fff',
		padding: '20px',
		borderRadius: '8px',
		width: '400px',
		maxWidth: '90%',
	}
	return (
		<div style={overlayStyle}>
			<div style={modalStyle}>
				<h2>비밀번호 변경</h2>
				<form onSubmit={handleSubmit}>
					<div>
						<label>현재 비밀번호</label>
						<br />
						<input
							type="password"
							value={currentPassword}
							onChange={(e) => setCurrentPassword(e.target.value)}
							required
						/>
					</div>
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
						<button type="submit">변경</button>
					</div>
				</form>
			</div>
		</div>
	)
}
