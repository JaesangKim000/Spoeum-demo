import React from 'react'
import styles from './OfferDefaultPage.module.scss'
import { CaddieDisplay } from '../../components/CaddieDisplay/CaddieDisplay'
import { useNavigate } from 'react-router-dom'
import { OfferContractSelect } from './OfferContractSelect'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
const SuggestDefaultPage = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const selectedCaddie = JSON.parse(sessionStorage.getItem('selectedCaddieData'))
	const navigate = useNavigate()

	const defineCaddieAvailablePeriod = () => {
		const currentDate = new Date()
		const currentYear = currentDate.getFullYear()
		const currentMonth = currentDate.getMonth() + 1 // 1-12월로 변환

		const currentContractEndedAt = new Date(selectedCaddie.currentContractEndedAt)
		const contractEndYear = currentContractEndedAt.getFullYear()
		const contractEndMonth = currentContractEndedAt.getMonth() + 1 // 1-12월로 변환

		// 작년에 계약이 끝난 경우
		if (contractEndYear < currentYear) {
			return 'both'
		}

		// 올해 상반기에 계약이 끝나는 경우 (1-6월)
		if (contractEndYear === currentYear && contractEndMonth <= 6) {
			return 'last'
		}

		// 올해 하반기에 계약이 끝나는 경우 (7-12월)
		if (contractEndYear === currentYear && contractEndMonth > 6) {
			return 'none'
		}

		// 기본값
		return 'none'
	}

	return (
		<div className={styles.suggestDefaultPageContainer}>
			<div className={styles.goBack} onClick={() => navigate(-1)}>
				<ArrowLeftIcon className={styles.goBackIcon} />
				뒤로
			</div>
			<div className={styles.title}>제안하기</div>
			<CaddieDisplay caddie={selectedCaddie} alreadyOfferPage={true} />
			<div className={styles.progressBar}></div>
			<OfferContractSelect
				API_ENDPOINT={API_ENDPOINT}
				nextPath={'/offer/OfferSecondPage'}
				nextPath_no_checked_tour={'/offer/OfferThirdPage'}
			/>
		</div>
	)
}

// const SuggestDefaultPage = () => {
// 	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
// 	return (
// 		<div>
// 			<div>공고 작성</div>
// 			<div></div>
// 			<UserSelectionContainer
// 				API_ENDPOINT={API_ENDPOINT}
// 				nextPath={'/test/JobPostSecondPageView'}
// 				nextPath_no_checked_tour={'/'}
// 			/>
// 		</div>
// 	)
// }

export default SuggestDefaultPage
