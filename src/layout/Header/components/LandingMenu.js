import React from 'react'
import styles from '../../layout.module.scss'
import { navigateWithSession } from '../../../utils/navigateWithSession'
import { useNavigate } from 'react-router-dom'
import { sessionData } from '../../../utils/sessionData'
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid'

export const LandingMenu = ({ userType, isLandingMenu }) => {
	const navigate = useNavigate()
	if (userType !== 'tourPro') {
		return (
			<div className={styles.landingMenu}>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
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
							'/training-program',
						)
					}>
					캐디 아카데미
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					공지사항
				</span>
				<button
					className={styles.btnBlack}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					<MagnifyingGlassIcon
						style={{ width: '12px', height: '12px', color: 'white' }}
					/>
					<span>인재탐색</span>
				</button>
			</div>
		)
	} else if (isLandingMenu === true) {
		return (
			<div className={styles.landingMenu}>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/home')
					}>
					홈
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(
							navigate,
							'sessionData',
							sessionData,
							'/test/JobPostFirstPageView',
						)
					}>
					공고관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					제안관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					계약관리
				</span>
				<span
					className={styles.menuOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/search/talent')
					}>
					정산관리
				</span>
			</div>
		)
	} else {
		return null
	}
}
