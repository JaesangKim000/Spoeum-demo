import React from 'react'
import './layout.scss'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { PencilIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'

export const MainHeader = ({ ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	const navigate = useNavigate()
	const { pathname } = useLocation()

	return (
		<div>
			<div className="header">
				<Link to="/" className="header-brand">
					<img
						src={`/images/main_001_toplogo.png`}
						alt="SPOEUM"
						className="main_001_toplogo"
					/>
				</Link>
				{auth.isAuthentication ? (
					<div className="auth-section">
						<Link to="/" className="header-brand">
							<span>투어 프로</span>
						</Link>
						<div className="buttonBox">
							<Link to="/signup/tour-pro1" className="btn-green">
								종
							</Link>
							<Link to="/login" className="btn-dark">
								프로필사진
							</Link>
						</div>
					</div>
				) : (
					<div className="buttonBox">
						<Link to="/signup/tour-pro1" className="btn-green">
							<PencilIcon style={{ width: '12px', height: '12px', color: 'white' }} />
							<span>공고작성</span>
						</Link>
						<Link to="/login" className="btn-black">
							<MagnifyingGlassIcon
								style={{ width: '12px', height: '12px', color: 'white' }}
							/>
							<span>인재탐색</span>
						</Link>
					</div>
				)}
			</div>
		</div>
	)
}
