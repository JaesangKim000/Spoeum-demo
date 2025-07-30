import React, { useState } from 'react'
import styles from './PhoneChangeModal.module.scss'

export const PhoneChangeModal = ({ isOpen, onClose, name, phoneNumber, onSubmit }) => {
	const [isEditing, setIsEditing] = useState(false)
	const [newName, setNewName] = useState(name)
	const [newPhone, setNewPhone] = useState(phoneNumber)
	const [error, setError] = useState('')

	if (!isOpen) return null

	const handleStartEdit = () => {
		setIsEditing(true)
		setError('')
	}

	const handleCancel = () => {
		setIsEditing(false)
		setNewName(name)
		setNewPhone(phoneNumber)
		setError('')
		onClose()
	}

	const handleComplete = () => {
		if (!isEditing) return
		if (newName !== name) {
			setError('기존 회원정보와 일치하지 않아요.')
			return
		}
		onSubmit({ name: newName, phoneNumber: newPhone })
		onClose()
	}

	return (
		<div className={styles.overlay}>
			<div className={styles.modal}>
				<h2 className={styles.title}>연락처 변경</h2>
				<div className={styles.section}>
					<div className={styles.sectionTitle}>[기존 정보]</div>
					<div className={styles.row}>
						<div className={styles.label}>이름</div>
						<div className={styles.value}>{name}</div>
					</div>
					<div className={styles.row}>
						<div className={styles.label}>연락처</div>
						<div className={styles.value}>{phoneNumber}</div>
						<button className={styles.changeButton} onClick={handleStartEdit}>
							변경
						</button>
					</div>
				</div>
				{isEditing && (
					<div className={styles.section}>
						<div className={styles.sectionTitle}>[변경 정보]</div>
						<div className={styles.row}>
							<div className={styles.label}>이름</div>
							<input
								className={styles.input}
								value={newName}
								onChange={(e) => setNewName(e.target.value)}
							/>
						</div>
						<div className={styles.row}>
							<div className={styles.label}>연락처</div>
							<input
								className={styles.input}
								value={newPhone}
								onChange={(e) => setNewPhone(e.target.value)}
							/>
						</div>
					</div>
				)}
				{error && <div className={styles.error}>{error}</div>}
				<div className={styles.actions}>
					<button className={styles.cancelButton} onClick={handleCancel}>
						취소
					</button>
					<button
						className={styles.completeButton}
						onClick={handleComplete}
						disabled={!isEditing}>
						완료
					</button>
				</div>
			</div>
		</div>
	)
}
