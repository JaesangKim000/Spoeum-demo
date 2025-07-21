import React from 'react'
import styles from '../../layout.module.scss'
import { navigateWithSession } from '../../../utils/navigateWithSession'
import { useNavigate } from 'react-router-dom'
import { MagnifyingGlassIcon, PencilIcon } from '@heroicons/react/24/solid'
import { sessionData } from '../../../utils/sessionData'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../../../utils/auth'
export const ButtonBox = ({ userType }) => {
	const navigate = useNavigate()
	const [auth, onChangeAuth, handleLogout] = useAuthStatus()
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
		return (
			<div className={styles.buttonBox}>
				<span
					className={styles.btnGrayBorder}
					onClick={() => {
						handleLogout()
					}}>
					로그아웃
				</span>
			</div>
		)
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
