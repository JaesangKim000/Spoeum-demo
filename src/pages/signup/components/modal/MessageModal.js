import React from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './MessageModal.module.scss'

const MessageModal = ({ isOpen, changeIsModalOpened }) => {
	const navigate = useNavigate()

	if (isOpen === false) {
		return null
	}

	const goToLogin = () => {
		changeIsModalOpened(false)
		navigate('/login')
	}

	const handleOverlayClick = (e) => {
		//타겟과 currentTarget이 같다면?
		if (e.target === e.currentTarget) {
			changeIsModalOpened(false)
		}
	}

	return (
		<div className={styles.modalOverlay} onClick={handleOverlayClick}>
			<div className={styles.modalContainer}>
				<div className={styles.textBox}>
					<div className={styles.text1}>로그인 하러가기</div>
					<div className={styles.text2}>
						이미 존재하는 계정이에요. 로그인 창으로 이동할까요?
					</div>
				</div>
				<button className={styles.ModalBtn} onClick={goToLogin}>
					확인
				</button>
			</div>
		</div>
	)
}

export default MessageModal
