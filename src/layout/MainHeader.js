import React from 'react'
import styles from './layout.module.scss'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, removeCookie, useAuthStatus } from '../utils'
import { PencilIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { navigateWithSession } from '../utils/navigateWithSession'
import { sessionData } from '../utils/sessionData'

export const MainHeader = ({ ...props }) => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [auth, onChangeAuth] = useAuthStatus()
	console.log('auth:', auth)
	const navigate = useNavigate()
	const { pathname } = useLocation()

	return (
		<div>
			{auth.state === 'loaded' &&
				(auth.isAuthentication ? (
					<div className={styles.header}>
						<span
							className={styles.headerBrand}
							onClick={() =>
								navigateWithSession(
									navigate,
									'sessionData',
									sessionData,
									'/landing',
								)
							}>
							<img
								src={`/images/main_001_toplogo.png`}
								alt="SPOEUM"
								className={styles.mainLogo}
							/>
							<span className={styles.headerType}>투어 프로</span>
						</span>
						<div className={styles.authSection}>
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
									<PencilIcon
										style={{ width: '12px', height: '12px', color: 'white' }}
									/>
									<span>공고작성</span>
								</button>
								<button
									className={styles.btnBlack}
									onClick={() =>
										navigateWithSession(
											navigate,
											'sessionData',
											sessionData,
											'/search/talent',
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
					<div className={styles.header}>
						<span
							className={styles.headerBrand}
							onClick={() =>
								navigateWithSession(
									navigate,
									'sessionData',
									sessionData,
									'/landing',
								)
							}>
							<img
								src={`/images/main_001_toplogo.png`}
								alt="SPOEUM"
								className={styles.mainLogo}
							/>
						</span>
						<div className={styles.landingMenu}>
							<span
								className={styles.menuOption}
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/search/talent',
									)
								}>
								채용공고
							</span>
							<span
								className={styles.menuOption}
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/search/talent',
									)
								}>
								캐디 아카데미
							</span>
							<span
								className={styles.menuOption}
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/search/talent',
									)
								}>
								공지사항
							</span>
							<button
								className={styles.btnBlack}
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										'/search/talent',
									)
								}>
								<MagnifyingGlassIcon
									style={{ width: '12px', height: '12px', color: 'white' }}
								/>
								<span>인재탐색</span>
							</button>
						</div>

						<div className={styles.buttonBox}>
							<button
								className={styles.btnGreenBorder}
								onClick={() =>
									navigateWithSession(
										navigate,
										'sessionData',
										sessionData,
										`/login`,
									)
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
					</div>
				))}
		</div>
	)
}
