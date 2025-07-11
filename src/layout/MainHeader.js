import React from 'react'
import './layout.scss'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { PencilIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { navigateWithSession } from '../utils/navigateWithSession'
import { sessionData } from '../utils/sessionData'

export const MainHeader = ({ ...props }) => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [auth, onChangeAuth] = useAuthStatus()

	const navigate = useNavigate()
	const { pathname } = useLocation()

	return (
		<div>
			{auth.isAuthentication ? (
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
						<span>투어 프로</span>
					</span>
					<div className="auth-section">
						<div className="buttonBox">
							<button
								className="btn-green"
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/home',
									)
								}>
								<PencilIcon
									style={{ width: '12px', height: '12px', color: 'white' }}
								/>
								<span>공고작성</span>
							</button>
							<button
								className="btn-black"
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/home',
									)
								}>
								<MagnifyingGlassIcon
									style={{ width: '12px', height: '12px', color: 'white' }}
								/>
								<span>인재탐색</span>
							</button>
						</div>
					</div>
				</div>
			) : (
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
					<div className="buttonBox">
						<button
							className="btn-green-border"
							onClick={() =>
								navigateWithSession(
									navigate,
									'sessionData',
									sessionData,
									`${API_ENDPOINT}/signup`,
								)
							}>
							로그인
						</button>
						<button
							className="btn-green2"
							onClick={() =>
								navigateWithSession(
									navigate,
									'sessionData',
									sessionData,
									`${API_ENDPOINT}/login`,
								)
							}>
							회원가입
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
