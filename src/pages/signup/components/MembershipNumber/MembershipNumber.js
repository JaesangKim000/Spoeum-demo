import React, { useEffect } from 'react'
import styles from './MembershipNumber.module.scss'
import { useState } from 'react'

const checkMemberNum = (changeMemberNumStatus) => {
	const randomNumber = Math.random()
	if (randomNumber < 0.5) {
		changeMemberNumStatus('success')
	} else {
		changeMemberNumStatus('failed')
	}
}

const notHaveNum = (changeMemberNumStatus) => {
	changeMemberNumStatus('unknown')
}

const waitRegister = (changeIsModalOpened) => {
	changeIsModalOpened(true)
}

const MembershipNumber = ({
	verifiedStatus,
	association,
	memberNumStatus,
	changeMemberNumStatus,
	isModalOpened,
	changeIsModalOpened,
	register,
	getValues,
	isValid,
	errors,
}) => {
	const verifiedStatusClassname = styles[memberNumStatus]
	const [message, setMessage] = useState('')

	useEffect(() => {
		if (memberNumStatus === 'not_tried') setMessage('')
		else if (memberNumStatus === 'success') setMessage('인증이 완료되었어요')
		else if (memberNumStatus === 'failed')
			setMessage('등록된 회원번호가 아니에요. 관리자 승인 후 가입이 완료되요')
	}, [memberNumStatus])

	return (
		<div className={`${styles.flexCol} ${verifiedStatus === 'success' ? '' : styles.none}`}>
			<div className={styles.member}>
				<a>회원번호</a>
				<span
					className={styles.notMemberNum}
					onClick={() => notHaveNum(changeMemberNumStatus)}>
					회원번호가 없어요
				</span>
			</div>
			<div className={styles.inputWrapper}>
				{association === 'KLPGA' ? (
					<>
						<input
							type="text"
							placeholder="회원번호 5자리를 입력해주세요"
							maxLength="5"
							// onChange={(e) => onChangeKLPGA(e, setInputMemNum)}
							{...register}
							// value={inputMemNum}
						></input>
						<button type="button" onClick={() => checkMemberNum(changeMemberNumStatus)}>
							인증하기
						</button>
					</>
				) : (
					<>
						<span className={`${styles.textCenter} ${styles.marginLeft12px}`}>
							TP -{''}
						</span>
						<input
							type="text"
							placeholder="회원번호 5자리를 입력해주세요"
							maxLength="6"
							// onChange={(e) => onChangeKPGA(e, setInputMemNum)}
							// value={inputMemNum}
							{...register}></input>
						<button type="button" onClick={() => checkMemberNum(changeMemberNumStatus)}>
							인증하기
						</button>
					</>
				)}
			</div>
			<div className={`${verifiedStatusClassname}`}>{message}</div>
			<div
				className={`${styles.afterMemberNumCheckContainer} ${memberNumStatus === 'success' || memberNumStatus === 'failed' || memberNumStatus == 'unknown' ? '' : styles.none}`}>
				{memberNumStatus === 'unknown' || memberNumStatus === 'failed' ? (
					<div className={styles.pendingRegisteration}>
						<button type="button">이전</button>
						<button
							type="button"
							className={styles.next}
							onClick={() => waitRegister(changeIsModalOpened)}>
							가입 대기하기
						</button>
						<div className={styles.showDetail}>
							입력하신 휴대폰 번호로 가입 승인 현황을 알려드려요.
						</div>
					</div>
				) : (
					<div className={`${styles.buttons}`}>
						<button type="button">이전</button>
						<button
							className={styles.next}
							type="submit" // <-- 이 버튼을 클릭하면 상위 <form>이 제출됩니다.
							// 모든 필수 조건 충족 시에만 버튼 활성화
							disabled={
								!isValid || // 1. react-hook-form의 모든 필드 유효성 통과
								verifiedStatus !== 'success' || // 2. 본인인증 성공
								memberNumStatus !== 'success' // 3. 회원번호 인증 성공
							}>
							다음 {/* 또는 "회원가입 완료" */}
						</button>
					</div>
				)}
			</div>
		</div>
	)
}

export default MembershipNumber
