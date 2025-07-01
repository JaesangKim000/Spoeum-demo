import React, { useCallback, useEffect } from 'react'
import styles from './MembershipNumber.module.scss'
import { useState } from 'react'

const randomCheckMemNum = async () => {
	// 백엔드 연동 없는 함수
	const randomNumber = Math.random()
	let result
	if (randomNumber < 0.5) {
		result = true
	} else {
		result = false
	}
	return result
}

const checkMemberNumberApI = async (memberNumber) => {
	// 백엔드 연동
	console.log(`Checking member number : ${memberNumber}`)
	const result = await randomCheckMemNum() // 백엔드 연동 없는 함수
	if (result) {
		return { success: true, message: '인증이 완료되었어요' }
	} else {
		return {
			success: false,
			message: '등록된 회원번호가 아니에요. 관리자 승인 후 가입이 완료되요',
		}
	}
}

const MembershipNumber = ({
	verifiedStatus,
	association,
	memberNumberValue,
	changeIsModalOpened,
	register,
	isValid,
	errors,
	trigger,
}) => {
	const [memberNumStatus, setMemberNumStatus] = useState('notTried')
	const [message, setMessage] = useState('')
	const [isLoading, setIsLoading] = useState(false)

	const memberNumStatusClassname = styles[memberNumStatus]
	const handleCheckMemNum = async () => {
		const isFieldValid = await trigger('memberNumber')

		if (!isFieldValid) {
			// 유효성 검사 실패시 api 호출 중단
			// setMessage(errors.memberNumber?.message || '유효성 검사에 실패했습니다.')
			return
		}

		setIsLoading(true)

		try {
			const result = await checkMemberNumberApI(memberNumberValue)
			if (result.success) {
				setMemberNumStatus('success')
				setMessage(result.message)
			} else {
				setMemberNumStatus('failed')
				setMessage(result.message)
			}
		} catch (error) {
			setMemberNumStatus('failed')
			setMessage('인증중 오류가 발생했습니다')
			console.log('회원번호 인증 오류: ', error)
		} finally {
			setIsLoading(false)
		}
	}

	useEffect(() => {
		// 컴포넌트가 처음 마운트될 때는 실행하지 않고, 'association' 값이 변경될 때만 실행
		// memberNumStatus가 이미 'notTried' 상태가 아니라면 초기화
		if (memberNumStatus !== 'notTried') {
			setMemberNumStatus('notTried')
			setMessage('')
		}
	}, [association]) // 의존성 배열에 association을 추가

	const handleNotHaveNum = useCallback(() => {
		setMemberNumStatus('unknown')
	}, [])

	const handleWaitRegister = useCallback(() => {
		changeIsModalOpened(true)
	}, [changeIsModalOpened])

	useEffect(() => {
		if (memberNumStatus === 'notTried') setMessage('')
		else if (memberNumStatus === 'unknwon')
			setMessage('회원번호를 입력하지 않고 가입을 진행합니다.') //
	}, [memberNumStatus])

	const errorMessage = errors.memberNumber?.message
	return (
		<div className={`${styles.flexCol} ${verifiedStatus === 'success' ? '' : styles.none}`}>
			<div className={styles.member}>
				<a>회원번호</a>
				<span className={styles.notMemberNum} onClick={handleNotHaveNum}>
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
						<button type="button" onClick={handleCheckMemNum} disabled={isLoading}>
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
						<button type="button" onClick={handleCheckMemNum} disabled={isLoading}>
							인증하기
						</button>
					</>
				)}
			</div>
			{errorMessage && <div className={styles.error}>{errorMessage}</div>}
			<div className={`${memberNumStatusClassname}`}>{message}</div>
			<div
				className={`${styles.afterMemberNumCheckContainer} ${memberNumStatus === 'success' || memberNumStatus === 'failed' || memberNumStatus == 'unknown' ? '' : styles.none}`}>
				{memberNumStatus === 'unknown' || memberNumStatus === 'failed' ? (
					<div className={styles.pendingRegisteration}>
						<button type="button">이전</button>
						<button type="button" className={styles.next} onClick={handleWaitRegister}>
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
