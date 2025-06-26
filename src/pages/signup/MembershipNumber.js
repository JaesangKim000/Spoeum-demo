import React, { useEffect } from 'react'
import styles from './TourproSignup.module.scss'
import { useState } from 'react'

const checkMemberNum = (input_mem_num, change_member_num_status) => {
	const random_number = Math.random()
	if (random_number < 0.5) {
		change_member_num_status('success')
	} else {
		change_member_num_status('failed')
	}
}

const onChange_KPGA = (e, set_input_mem_num) => {
	set_input_mem_num(`TP-${e.target.value}`)
}

const onChange_KLPGA = (e, set_input_mem_num) => {
	set_input_mem_num(e.target.value)
}

const not_have_num = (change_member_num_status) => {
	change_member_num_status('unknown')
}

const wait_register = (change_is_modal_opened) => {
	change_is_modal_opened(true)
}

const MembershipNumber = ({
	verified_status,
	association,
	member_num_status,
	change_member_num_status,
	is_modal_opened,
	change_is_modal_opened,
}) => {
	const verified_status_classname = styles[member_num_status]
	const [message, set_message] = useState('')
	const [input_mem_num, set_input_mem_num] = useState('')

	useEffect(() => {
		if (member_num_status === 'not_tried') set_message('')
		else if (member_num_status === 'success') set_message('인증이 완료되었어요')
		else if (member_num_status === 'failed')
			set_message('등록된 회원번호가 아니에요. 관리자 승인 후 가입이 완료되요')
	}, [member_num_status])

	return (
		<div className={`${styles.flex_col} ${verified_status === 'success' ? '' : styles.none}`}>
			<div className={styles.member}>
				<a>회원번호</a>
				<span
					className={styles.not_member_num}
					onClick={() => not_have_num(change_member_num_status)}>
					회원번호가 없어요
				</span>
			</div>
			<div className={styles.input_wrapper}>
				{association === 'KLPGA' ? (
					<>
						<input
							type="text"
							placeholder="회원번호 5자리를 입력해주세요"
							maxLength="5"
							onChange={(e) => onChange_KLPGA(e, set_input_mem_num)}
							value={input_mem_num}></input>
						<button
							onClick={() => checkMemberNum(input_mem_num, change_member_num_status)}>
							인증하기
						</button>
					</>
				) : (
					<>
						<span className={`${styles.text_center} ${styles.margin_left_12px}`}>
							TP -{''}
						</span>
						<input
							type="text"
							placeholder="회원번호 5자리를 입력해주세요"
							maxLength="6"
							onChange={(e) => onChange_KPGA(e, set_input_mem_num)}
							value={input_mem_num}></input>
						<button
							onClick={() => checkMemberNum(input_mem_num, change_member_num_status)}>
							인증하기
						</button>
					</>
				)}
			</div>
			<div className={`${verified_status_classname}`}>{message}</div>
			<div
				className={`${styles.after_member_num_check_container} ${member_num_status === 'success' || member_num_status === 'failed' || member_num_status == 'unknown' ? '' : styles.none}`}>
				{member_num_status === 'unknown' || member_num_status === 'failed' ? (
					<div className={styles.pending_registeration}>
						<button>이전</button>
						<button
							className={styles.next}
							onClick={() => wait_register(change_is_modal_opened)}>
							가입 대기하기
						</button>
						<div className={styles.show_detail}>
							입력하신 휴대폰 번호로 가입 승인 현황을 알려드려요.
						</div>
					</div>
				) : (
					<div className={`${styles.buttons}`}>
						<button>이전</button>
						<button className={styles.next}>다음</button>
					</div>
				)}
			</div>
		</div>
	)
}

export default MembershipNumber
