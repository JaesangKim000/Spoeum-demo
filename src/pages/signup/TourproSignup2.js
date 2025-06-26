import React from 'react'
import styles from './TourproSignup.module.scss'
import SelfVerification from './SelfVerification'
import { useState } from 'react'
import ChooseAssociation from './ChooseAssociation'
import MembershipNumber from './MembershipNumber'
import Modal from './Modal'

const TourproSignup2 = () => {
	const [verified_status, set_verified_status] = useState('not_tried')
	const [info, set_info] = useState({ name: '', phone_number: '' })
	const [association, set_association] = useState('KLPGA')
	const [member_num_status, set_member_num_status] = useState('not_tried')
	const [is_modal_opened, set_is_modal_opened] = useState(false)

	return (
		<div className={styles.container}>
			<div className={styles.main_form}>
				<div className={styles.title}>투어프로 회원가입</div>
				<ChooseAssociation
					association={association}
					change_association={set_association}></ChooseAssociation>
				{/* <div>소속협회</div>
				<div className={styles.gender_container}>
					<button className={styles.button_gender}>KLPGA(여자)</button>
					<button className={styles.button_gender}>KPGA(남자)</button>
				</div> */}
				<SelfVerification
					verified_status={verified_status}
					change_verified_status={set_verified_status}
					info={info}
					change_info={set_info}></SelfVerification>
				<MembershipNumber
					verified_status={verified_status}
					association={association}
					member_num_status={member_num_status}
					change_member_num_status={set_member_num_status}
					is_modal_opened={is_modal_opened}
					change_is_modal_opened={set_is_modal_opened}></MembershipNumber>
			</div>
			<Modal is_open={is_modal_opened} change_is_modal_opened={set_is_modal_opened}></Modal>
		</div>
	)
}

export default TourproSignup2
