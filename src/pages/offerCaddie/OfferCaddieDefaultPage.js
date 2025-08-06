import React from 'react'
import styles from './OfferCaddieDefaultPage.module.scss'
import { useNavigate } from 'react-router-dom'
import { OfferContractSelect } from '../offer/OfferContractSelect'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import ProDisplay from '../../components/ProDisplay/ProDisplay'
import axios from 'axios'
import { useState, useEffect } from 'react'

const OfferCaddieDefaultPage = () => {
	const [proData, setProData] = useState(null)

	useEffect(() => {
		const selectedPro = JSON.parse(sessionStorage.getItem('selectedProData'))
		setProData(selectedPro)
		console.log('proData:', proData)
		defineProAvailablePeriod()
	}, [])

	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	const navigate = useNavigate()

	const defineProAvailablePeriod = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/contract/contract/${proData.id}`, {})
			console.log(response.data)
		} catch (error) {
			console.error('Error defining pro available period:', error)
		}
	}

	return (
		<div className={styles.suggestDefaultPageContainer}>
			<div className={styles.goBack} onClick={() => navigate(-1)}>
				<ArrowLeftIcon className={styles.goBackIcon} />
				뒤로
			</div>
			<div className={styles.title}>제안하기</div>
			<ProDisplay pro={proData} alreadyOffer={true} />
			<div className={styles.progressBar}></div>
			<OfferContractSelect
				defineCaddieAvailablePeriod={'last'}
				API_ENDPOINT={API_ENDPOINT}
				nextPath={'/caddieView/offerCaddieSecondPage'}
				nextPath_no_checked_tour={'/caddieView/offerCaddieSecondPage'}
				caddieViewPeriodContractPath={'/caddieView/offerCaddieThirdPage'}
				isCaddieView={true}
				prodata={proData}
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

export default OfferCaddieDefaultPage
