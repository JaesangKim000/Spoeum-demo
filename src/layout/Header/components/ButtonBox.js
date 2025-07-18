import React from 'react'
import styles from '../../layout.module.scss'
import { navigateWithSession } from '../../../utils/navigateWithSession'
import { useNavigate } from 'react-router-dom'
import { MagnifyingGlassIcon, PencilIcon } from '@heroicons/react/24/solid'
import { sessionData } from '../../../utils/sessionData'

export const ButtonBox = ({ userType }) => {
	const navigate = useNavigate()
	if (userType === 'tourPro') {
		return (
			<div className={styles.buttonBox}>
				<button
					className={styles.btnGrn}
					onClick={() =>
						navigateWithSession(
							navigate,
							'sessionData',
							sessionData,
							'/test/JobPostFirstPageView',
						)
					}>
					<PencilIcon style={{ width: '12px', height: '12px', color: 'white' }} />
					<span>공고작성</span>
				</button>
				<button
					className={styles.btnBlack}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					<MagnifyingGlassIcon
						style={{ width: '12px', height: '12px', color: 'white' }}
					/>
					<span>인재탐색</span>
				</button>
			</div>
		)
	} else if (userType === 'tourCaddie') {
		return <img></img>
	} else {
		return (
			<div className={styles.buttonBox}>
				<button
					className={styles.btnGreenBorder}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, `/login`)
					}>
					로그인
				</button>
				<button
					className={styles.btnGreen2}
					onClick={() =>
						navigateWithSession(
							navigate,
							'sessionData',
							sessionData,
							`/signup/tour-pro1`,
						)
					}>
					회원가입
				</button>
			</div>
		)
	}
}
