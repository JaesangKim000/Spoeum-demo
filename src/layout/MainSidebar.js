import React from 'react'
import './layout.scss'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { UserCircleIcon, DocumentCheckIcon } from '@heroicons/react/24/solid'
import { HomeIcon, ClipboardIcon, EnvelopeIcon } from '@heroicons/react/20/solid'
import { BellIcon } from '@heroicons/react/24/outline'
import { navigateWithSession } from '../utils/navigateWithSession'
import { sessionData } from '../utils/sessionData'

export const MainSidebar = ({ ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	const navigate = useNavigate()
	const { pathname } = useLocation()

	return (
		<div className="sidebar">
			<div className="profile-box">
				<div className="profile-info">
					<UserCircleIcon style={{ width: '40px', height: '40px', color: 'green' }} />
					<span className="user">
						<div className="user-type">투어프로/KPGA</div>
						<div className="user-name">홍길동</div>
					</span>
				</div>
				<div className="switchbox">
					<span className="switch-left">
						<UserCircleIcon
							style={{ width: '18px', height: '18px', color: '4B4A48' }}
						/>
						<span>내정보</span>
					</span>
					<span className="switch-right">
						<BellIcon style={{ width: '18px', height: '18px', color: '4B4A48' }} />
						<span>알림</span>
					</span>
				</div>
			</div>
			<div className="menu-box">
				<div
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<HomeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>홈</span>
				</div>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<ClipboardIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>공고관리</span>
				</span>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<EnvelopeIcon style={{ width: '18px', height: '18px', color: '#4B4A48' }} />
					<span>제안관리</span>
				</span>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<DocumentCheckIcon
						style={{ width: '18px', height: '18px', color: '#4B4A48' }}
					/>
					<span>계약 및 정산</span>
				</span>
			</div>
			<div className="under-box">
				<span className="btn-gray-border">로그아웃</span>
				<span className="btn-gray-border2">채용공고</span>
			</div>
		</div>
	)
}
