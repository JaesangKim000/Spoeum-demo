import React from 'react'
import styles from './Modal.module.scss'

const close_modal = (change_is_modal_opened) => {
	change_is_modal_opened(false)
}

const Modal = ({ is_open, change_is_modal_opened }) => {
	if (is_open === false) {
		return null
	}

	return (
		<div className={styles.modal_overlay}>
			<div className={styles.modal_container}>
				<img src="" alt="이미지 자리" className={styles.image_holder}></img>
				<div className={styles.text_box}>
					<div className={styles.text1}>가입 대기 신청이 완료됐어요</div>
					<div className={styles.text2}>
						입력하신 휴대폰 번호로
						<br />
						가입 승인 현황을 알려드려요
					</div>
				</div>
				<button
					className={styles.close_modal_btn}
					onClick={() => close_modal(change_is_modal_opened)}>
					확인
				</button>
			</div>
		</div>
	)
}

export default Modal
