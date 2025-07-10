import React from 'react'
import './layout.scss'
import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { UserCircleIcon } from '@heroicons/react/24/solid'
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
					<UserCircleIcon style={{ width: '12px', height: '12px', color: 'white' }} />
					<span>
						<div>투어프로/KPGA</div>
						<div>홍길동</div>
					</span>
				</div>
				<div className="swithchbox">
					<button className="switch">내정보</button>
					<button className="switch">알림</button>
				</div>
			</div>
			<div className="menu-box">
				<div
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<span>🏠</span> 홈
				</div>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<span>📋</span> 공고관리
				</span>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<span>✉️</span> 제안관리
				</span>
				<span
					className="option"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<span>🔍</span> 계약 및 정산
				</span>
			</div>
			<div className="under-box">밑에 위치할 버튼입니다</div>
		</div>
	)
}
