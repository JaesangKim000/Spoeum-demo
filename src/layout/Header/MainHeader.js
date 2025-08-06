import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import styles from '../layout.module.scss'
import { LandingMenu } from './components/LandingMenu'
import { ButtonBox } from './components/ButtonBox'
import { navigateWithSession } from '../../utils/navigateWithSession'
import { sessionData } from '../../utils/sessionData'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../../utils'

export const MainHeader = ({ ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()
	const userType = auth.user?.userType
	const BASE_URL = process.env.REACT_APP_CDN_ENDPOINT
	const navigate = useNavigate()
	const { pathname } = useLocation()
	const isLandingMenu = pathname === `/`
	if (pathname.includes('/onboarding')) {
		return null
	} else {
		return (
			<div>
				<div className={styles.header}>
					<span
						className={styles.headerBrand}
						onClick={() =>
							navigateWithSession(navigate, 'sessionData', sessionData, '/')
						}>
						<img
							src={`/images/main_001_toplogo.png`}
							alt="SPOEUM"
							className={styles.mainLogo}
						/>
						{auth.isAuthentication ? (
							userType === 'tourPro' ? (
								<span className={styles.headerType}>투어 프로</span>
							) : (
								<span className={styles.headerType}>투어 캐디</span>
							)
						) : (
							''
						)}
					</span>
					<LandingMenu userType={userType} isLandingMenu={isLandingMenu} />
					<ButtonBox userType={userType} />
				</div>
			</div>
		)
	}
}

/*
import React from 'react'


import { PencilIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'



export const MainHeader = ({ ...props }) => {
	

	return (
		<div>
			{auth.state === 'loaded' &&
				(auth.isAuthentication ? (
					<div className={styles.header}>
						
						<div className={styles.authSection}>
							
						</div>
					</div>
				) : (
					<div className={styles.header}>
						<span
							className={styles.headerBrand}
							onClick={() =>
								navigateWithSession(navigate, 'sessionData', sessionData, '/')
							}>
							<img
								src={`/images/main_001_toplogo.png`}
								alt="SPOEUM"
								className={styles.mainLogo}
							/>
						</span>
						
							{pathname === `/` ? (
								<div>
									
							) : (
								''
							)}
							
						</div>
								
						
					</div>
				))}
		</div>
	)
}
*/
