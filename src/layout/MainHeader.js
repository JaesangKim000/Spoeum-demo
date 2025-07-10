import React from 'react'
import './layout.scss'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { PencilIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { navigateWithSession } from '../utils/navigateWithSession'
import { sessionData } from '../utils/sessionData'

export const MainHeader = ({ ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	const navigate = useNavigate()
	const { pathname } = useLocation()

	return (
		<div>
			<div className="header">
				<span
					className="header-brand"
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					<img
						src={`/images/main_001_toplogo.png`}
						alt="SPOEUM"
						className="main_001_toplogo"
					/>
				</span>
				{auth.isAuthentication ? (
					<div className="auth-section">
						<span
							className="header-brand"
							onClick={() =>
								navigateWithSession(navigate, 'sessionData', sessionData, '/home')
							}>
							<span>투어 프로</span>
						</span>
						<div className="buttonBox">
							<span
								className="btn-green"
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/home',
									)
								}>
								종
							</span>
							<span
								className="btn-dark"
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/home',
									)
								}>
								프로필사진
							</span>
						</div>
					</div>
				) : (
					<div className="buttonBox">
						<span
							className="btn-green"
							onClick={() =>
								navigateWithSession(navigate, 'sessionData', sessionData, '/home')
							}>
							<PencilIcon style={{ width: '12px', height: '12px', color: 'white' }} />
							<span>공고작성</span>
						</span>
						<span
							className="btn-black"
							onClick={() =>
								navigateWithSession(navigate, 'sessionData', sessionData, '/home')
							}>
							<MagnifyingGlassIcon
								style={{ width: '12px', height: '12px', color: 'white' }}
							/>
							<span>인재탐색</span>
						</span>
					</div>
				)}
			</div>
		</div>
	)
}
