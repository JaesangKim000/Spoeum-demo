import React from 'react'
import styles from './RegisterNoticeModal.module.scss'

const closeModal = (changeIsModalOpened) => {
	changeIsModalOpened(false)
}

const RegisterNoticeModal = ({ isOpen, changeIsModalOpened }) => {
	if (isOpen === false) {
		return null
	}

	return (
		<div className={styles.modalOverlay}>
			<div className={styles.modalContainer}>
				<img src="" alt="이미지 자리" className={styles.imageHolder}></img>
				<div className={styles.textBox}>
					<div className={styles.text1}>가입 대기 신청이 완료됐어요</div>
					<div className={styles.text2}>
						입력하신 휴대폰 번호로
						<br />
						가입 승인 현황을 알려드려요
					</div>
				</div>
				<button
					className={styles.closeModalBtn}
					// onClick={() => closeModal(changeIsModalOpened)}
					type="submit">
					확인
				</button>
			</div>
		</div>
	)
}

export default RegisterNoticeModal
