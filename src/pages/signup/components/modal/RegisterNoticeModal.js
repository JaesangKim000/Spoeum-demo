import React from 'react'
import styles from './RegisterNoticeModal.module.scss'
import { set } from 'lodash'
import { useNavigate } from 'react-router-dom'

const closeModal = (changeIsModalOpened) => {
	changeIsModalOpened(false)
}

const RegisterNoticeModal = ({
	setSubmitType,
	isOpen,
	changeIsModalOpened,
	onFormSubmit,
	onFinalDataSubmit,
	tourCaddie = false,
}) => {
	const navigate = useNavigate()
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
					onClick={() => {
						if (tourCaddie) {
							changeIsModalOpened(false)
							navigate('/')
						} else {
							const submitFunction = onFormSubmit((data) =>
								onFinalDataSubmit(data, 2),
							)
							submitFunction() // <-- 핵심 수정
							changeIsModalOpened(false) // 모달 닫기
						}
						// 모달 버튼 클릭 시, onSubmitFinalData에 직접 2를 전달합니다.
						// onFormSubmit(onFinalDataSubmit)이 반환하는 함수를 즉시 실행합니다.
					}}
					type="submit">
					확인
				</button>
			</div>
		</div>
	)
}

export default RegisterNoticeModal
