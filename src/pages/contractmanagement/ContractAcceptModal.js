import React from 'react'
import styles from './ContractAcceptModal.module.scss'

const ContractAcceptModal = ({ onClose, onAccept }) => {
	return (
		<div className={styles.modalOverlay}>
			<div className={styles.contract_accept_modal}>
				<span className={styles.title}>수락하기</span>
				<span className={styles.detail}>
					계약을 수락하면 상대방의 연락처가 공유되고
					<br />
					즉시 계약이 성사돼요! 지금 수락하시겠어요?
				</span>
				<div className={styles.button_container}>
					<button className={styles.cancelButton} onClick={onClose}>
						취소
					</button>
					<button className={styles.acceptButton} onClick={onAccept}>
						계약 수락하기
					</button>
				</div>
			</div>
		</div>
	)
}

export default ContractAcceptModal
