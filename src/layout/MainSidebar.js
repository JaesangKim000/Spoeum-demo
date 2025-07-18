import React from 'react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { UserCircleIcon, DocumentCheckIcon } from '@heroicons/react/24/solid'
import {
	HomeIcon,
	ClipboardIcon,
	EnvelopeIcon,
	CurrencyDollarIcon,
} from '@heroicons/react/20/solid'
import { BellIcon } from '@heroicons/react/24/outline'
import { navigateWithSession } from '../utils/navigateWithSession'
import { sessionData } from '../utils/sessionData'
import styles from './layout.module.scss'
export const MainSidebar = ({ ...props }) => {
	const [auth, onChangeAuth, handleLogout] = useAuthStatus()
	const BASE_URL = process.env.REACT_APP_CDN_ENDPOINT
	const navigate = useNavigate()
	const { pathname } = useLocation()

	if (auth.user?.userType !== 'tourPro' || pathname === `/`) {
		return null
	}

	return (
		<div className={styles.sidebar}>
			<div className={styles.profileBox}>
				<div className={styles.profileInfo}>
					<UserCircleIcon style={{ width: '40px', height: '40px', color: 'green' }} />
					<span className={styles.user}>
						<div className={styles.userType}>투어프로/KPGA</div>
						<div className={styles.userName}>홍길동</div>
					</span>
				</div>
				<div className={styles.switchBox}>
					<span className={styles.switchLeft}>
						<UserCircleIcon
							style={{ width: '18px', height: '18px', color: '4B4A48' }}
						/>
						<span>내정보</span>
					</span>
					<span className={styles.switchRight}>
						<BellIcon style={{ width: '18px', height: '18px', color: '4B4A48' }} />
						<span>알림</span>
					</span>
				</div>
			</div>
			<div className={styles.menuBox}>
				<div
					className={styles.option}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<HomeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>홈</span>
				</div>
				<span
					className={styles.option}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<ClipboardIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>공고관리</span>
				</span>
				<span
					className={styles.option}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<EnvelopeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>제안관리</span>
				</span>
				<span
					className={styles.option}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<DocumentCheckIcon
						style={{ width: '18px', height: '18px', color: '#4B4A48' }}
					/>
					<span>계약관리</span>
				</span>
				<span
					className={styles.option}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<CurrencyDollarIcon
						style={{ width: '18px', height: '18px', color: '#4B4A48' }}
					/>
					<span>정산관리</span>
				</span>
			</div>
			<div className={styles.underBox}>
				<span
					className={styles.btnGrayBorder}
					onClick={() => {
						handleLogout()
					}}>
					로그아웃
				</span>
				<span className={styles.btnGrayBorder2}>채용공고</span>
			</div>
		</div>
	)
}
