import React from 'react'
import styles from '../../layout.module.scss'
import { navigateWithSession } from '../../../utils/navigateWithSession'
import { useNavigate } from 'react-router-dom'
import { sessionData } from '../../../utils/sessionData'
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { useAuthStatus } from '../../../utils/auth'

export const LandingMenu = ({ userType, isLandingMenu }) => {
	const navigate = useNavigate()
	const [auth] = useAuthStatus()

	if (userType !== 'tourPro') {
		return (
			<div className={styles.landingMenu}>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/search/talent')
						} else {
							navigate('/login')
						}
					}}>
					채용공고
				</span>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/training-program')
						} else {
							navigate('/login')
						}
					}}>
					캐디 아카데미
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/notice')
					}>
					공지사항
				</span>
				{userType === 'tourCaddie' && (
					<button
						className={styles.btnBlack}
						onClick={() => {
							if (auth.isAuthentication) {
								navigate('/search/pro')
							} else {
								navigate('/login')
							}
						}}>
						<MagnifyingGlassIcon
							style={{ width: '12px', height: '12px', color: 'white' }}
						/>
						<span>프로탐색</span>
					</button>
				)}
			</div>
		)
	} else if (isLandingMenu === true) {
		return (
			<div className={styles.landingMenu}>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/home')
						} else {
							navigate('/login')
						}
					}}>
					홈
				</span>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/test/postManageDefaultView')
						} else {
							navigate('/login')
						}
					}}>
					공고관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/test/SuggestManagementDefaultView')
						} else {
							navigate('/login')
						}
					}}>
					제안관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/test/ContractManagementListView')
						} else {
							navigate('/login')
						}
					}}>
					계약관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() => {
						if (auth.isAuthentication) {
							navigate('/test/PaymentManageDefaultPage')
						} else {
							navigate('/login')
						}
					}}>
					정산관리
				</span>
			</div>
		)
	} else {
		return null
	}
}
