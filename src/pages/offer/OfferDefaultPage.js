import React from 'react'
import styles from './OfferDefaultPage.module.scss'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'
import { useNavigate } from 'react-router-dom'
import { OfferContractSelect } from './OfferContractSelect'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
const SuggestDefaultPage = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const selectedCaddie = JSON.parse(sessionStorage.getItem('selectedCaddieData'))
	const navigate = useNavigate()

	const defineCaddieAvailablePeriod = () => {
		const currentDate = new Date()
		let currentYear = currentDate.getFullYear()
		let currentMonth = currentDate.getMonth() + 1 // 1-12월로 변환
		let currentDay = currentDate.getDate()

		const currentContractEndedAt = new Date(
			selectedCaddie.user_tour_caddie.current_contract_ended_at,
		)
		const contractEndYear = currentContractEndedAt.getFullYear()
		const contractEndMonth = currentContractEndedAt.getMonth() + 1 // 1-12월로 변환
		const contractEndDay = currentContractEndedAt.getDate()

		console.log('contractEndDay:', currentContractEndedAt)
		console.log(selectedCaddie.currentContractEndedAt)
		console.log(selectedCaddie)

		// 올해 12월 31일인 경우 다음 해로 넘어가기
		if (currentMonth === 12 && currentDay === 31) {
			currentYear += 1
			currentMonth = 1
			currentDay = 1
		}

		if (contractEndYear > currentYear) {
			console.log('none period')
			return 'none'
		}

		// 작년에 계약이 끝난 경우
		if (contractEndYear < currentYear) {
			// 이미 상반기가 지난 경우
			if (currentMonth > 6) {
				console.log('last period')
				return 'last'
			} else {
				// 상반기가 아직 남은 경우
				console.log('both period')
				return 'both'
			}
		}

		// 올해 상반기에 계약이 끝나는 경우 (1-6월)
		if (contractEndYear === currentYear && contractEndMonth <= 6) {
			// 이미 상반기가 지난 경우
			if (currentMonth > 6) {
				console.log('last period')
				return 'last'
			} else {
				// 6월 30일에 끝나는 경우는 하반기만 가능
				if (contractEndMonth === 6 && contractEndDay === 30) {
					console.log('last period')
					return 'last'
				} else {
					// 상반기가 아직 남은 경우
					console.log('both period')
					return 'both'
				}
			}
		}

		// 올해 하반기에 계약이 끝나는 경우 (7-12월)
		if (contractEndYear === currentYear && contractEndMonth > 6) {
			// 12월 31일에 끝나는 경우는 다음 해 상반기만 가능
			if (contractEndMonth === 12 && contractEndDay === 31) {
				console.log('none period')
				return 'none'
			} else {
				console.log('last period')
				return 'last'
			}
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
				defineCaddieAvailablePeriod={defineCaddieAvailablePeriod()}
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
