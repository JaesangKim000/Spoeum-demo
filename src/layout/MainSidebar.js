import React from 'react'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'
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
import { navigateWithLocal } from '../utils/navigateWithLocal'
export const MainSidebar = ({ ...props }) => {
	const [auth, onChangeAuth, handleLogout] = useAuthStatus()
	const token = localStorage.getItem('token')
	const BASE_URL = process.env.REACT_APP_CDN_ENDPOINT
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const navigate = useNavigate()
	const { pathname } = useLocation()
	const userName = auth.user?.name
	const [proUser, setProUser] = useState(null)
	const [loading, setLoading] = useState(true)
	const [caddieUser, setCaddieUser] = useState(null)
	const [notifications, setNotifications] = useState(null)
	const [unreadNotifications, setUnreadNotifications] = useState(null)
	useEffect(() => {
		if (!userName) return
		console.log('auth : ', auth)
		const loadUserInfo = async () => {
			if (auth.user?.userType === 'tourPro') {
				try {
					setLoading(true)
					const response = await axios.get(
						`${API_ENDPOINT}/users/user/pro/search/${userName}`,
					)
					const userInfo = response.data[0]
					console.log('user:', userInfo)
					setProUser(userInfo)
					console.log('proUser:', proUser)
				} catch (err) {
					console.log('error: ', err)
				} finally {
					setLoading(false)
				}
			} else if (auth.user?.userType === 'tourCaddie') {
				try {
					setLoading(true)
					const response = await axios.get(
						`${API_ENDPOINT}/users/user/caddie/search/${userName}`,
					)
					const userInfo = response.data[0]
					console.log('user:', userInfo)
					setCaddieUser(userInfo)
					console.log('caddieUser:', caddieUser)
				} catch (err) {
					console.log('error: ', err)
				} finally {
					setLoading(false)
				}
			}
		}
		loadUserInfo()
	}, [])

	useEffect(() => {
		if (notifications) {
			const unreadNotifications = notifications.filter(
				(notification) => notification.is_read === false,
			)
			console.log('unreadNotifications:', unreadNotifications)
			setUnreadNotifications(unreadNotifications)
		}
	}, [notifications])

	useEffect(() => {
		const fetchNotification = async () => {
			const response = await axios.get(`${API_ENDPOINT}/notifications`, {
				headers: {
					Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
				},
			})
			console.log('response:', response.data)
			setNotifications(response.data.notifications)
		}
		fetchNotification()
	}, [proUser, caddieUser, loading, pathname])

	// if (auth.user?.userType !== 'tourPro' || pathname === `/`) {
	// 	return null
	// }
	if (pathname === '/') {
		return null
	}
	if (loading) {
		console.log('loading')
		return null
	}

	if (auth.user?.userType === 'tourPro' && pathname !== '/') {
		return (
			<div className={styles.sidebar}>
				<div className={styles.profileBox}>
					<div className={styles.profileInfo}>
						<UserCircleIcon style={{ width: '40px', height: '40px', color: 'green' }} />
						<span className={styles.user}>
							<div className={styles.userType}>
								{proUser.user_type === 'tourPro' ? '투어프로' : ''} /{' '}
								{proUser.user_tour_pro.tour_type}
							</div>
							<div className={styles.userName}>{proUser.name}</div>
						</span>
					</div>
					<div className={styles.switchBox}>
						<span
							className={styles.switchLeft}
							onClick={() => navigate('/test/myinfo')}>
							<UserCircleIcon
								style={{ width: '18px', height: '18px', color: '4B4A48' }}
							/>
							<span>내정보</span>
						</span>
						<span
							className={styles.switchRight}
							onClick={() => navigate('/notification')}>
							<div style={{ position: 'relative' }}>
								<BellIcon
									style={{ width: '18px', height: '18px', color: '4B4A48' }}
								/>
								{unreadNotifications?.length > 0 && (
									<span className={styles.notificationCount}>
										{unreadNotifications?.length}
									</span>
								)}
							</div>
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
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/postManageDefaultView',
							)
						}>
						<ClipboardIcon
							style={{ width: '18px', height: '18px', color: '#4B4A48' }}
						/>
						<span>공고관리</span>
					</span>
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/SuggestManagementDefaultView',
							)
						}>
						<EnvelopeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
						<span>제안관리</span>
					</span>
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/ContractManagementListView',
							)
						}>
						<DocumentCheckIcon
							style={{ width: '18px', height: '18px', color: '#4B4A48' }}
						/>
						<span>계약관리</span>
					</span>
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/PaymentManageDefaultPage',
							)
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
	} else if (auth.user?.userType === 'tourCaddie' && pathname !== '/') {
		console.log('tourCaddie')
		return (
			<div className={styles.sidebar}>
				<div className={styles.profileBox}>
					<div className={styles.profileInfo}>
						<UserCircleIcon style={{ width: '40px', height: '40px', color: 'green' }} />
						<span className={styles.user}>
							<div className={styles.userType}>
								{caddieUser.user_type === 'tourCaddie' ? '투어캐디' : ''} /{' '}
								{caddieUser.user_tour_caddie.caddie_team_name
									? caddieUser.user_tour_caddie.caddie_team_name
									: '-'}
							</div>
							<div className={styles.userName}>{caddieUser.name}</div>
						</span>
					</div>
					<div className={styles.switchBox}>
						<span className={styles.switchLeft}>
							<UserCircleIcon
								style={{ width: '18px', height: '18px', color: '4B4A48' }}
							/>
							<span>내정보</span>
						</span>
						<span
							className={styles.switchRight}
							onClick={() => navigate('/notification')}>
							<div style={{ position: 'relative' }}>
								<BellIcon
									style={{ width: '18px', height: '18px', color: '4B4A48' }}
								/>
								{unreadNotifications?.length > 0 && (
									<span className={styles.notificationCount}>
										{unreadNotifications?.length}
									</span>
								)}
							</div>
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
					{/* <span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/postManageDefaultView',
							)
						}>
						<ClipboardIcon
							style={{ width: '18px', height: '18px', color: '#4B4A48' }}
						/>
						<span>공고관리</span>
					</span> */}
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/SuggestManagementDefaultView',
							)
						}>
						<EnvelopeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
						<span>제안관리</span>
					</span>
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/ContractManagementListView',
							)
						}>
						<DocumentCheckIcon
							style={{ width: '18px', height: '18px', color: '#4B4A48' }}
						/>
						<span>계약관리</span>
					</span>
					<span
						className={styles.option}
						onClick={() =>
							navigateWithSession(
								navigate,
								'sessionData',
								sessionData,
								'/test/PaymentManageDefaultPage',
							)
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
}
