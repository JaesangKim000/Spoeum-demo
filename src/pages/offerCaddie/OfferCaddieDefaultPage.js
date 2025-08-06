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
	const [proAvailablePeriod, setProAvailablePeriod] = useState(null)

	useEffect(() => {
		const selectedPro = JSON.parse(sessionStorage.getItem('selectedProData'))
		setProData(selectedPro)
		console.log('proData:', selectedPro)
	}, [])

	useEffect(() => {
		if (proData) {
			defineProAvailablePeriod()
		}
	}, [proData])

	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	const navigate = useNavigate()

	const defineProAvailablePeriod = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/contract/contract/${proData?.id}`)
			console.log('응답 : ', response.data)

			const filteredPeriodContract = response.data.filter(
				(contract) =>
					contract.contract_type === 'year_first_half' ||
					contract.contract_type === 'year_second_half' ||
					contract.contract_type === 'both',
			)
			console.log('filteredPeriodContract : ', filteredPeriodContract)
			let firstPeriod = true
			let secondPeriod = true

			const currentDate = new Date()
			const currentYear = currentDate.getFullYear()
			const currentMonth = currentDate.getMonth()
			const currentDay = currentDate.getDate()
			const currentDateString = `${currentYear}-${currentMonth}-${currentDay}`
			console.log('currentDateString : ', currentDateString)

			if (currentDate > new Date(`${currentYear}-06-30`)) {
				firstPeriod = false
			}

			filteredPeriodContract.forEach((contract) => {
				if (contract.contract_type === 'both') {
					firstPeriod = false
					secondPeriod = false
				} else if (contract.contract_type === 'year_first_half') {
					firstPeriod = false
				} else if (contract.contract_type === 'year_second_half') {
					secondPeriod = false
				}
			})

			if (firstPeriod && secondPeriod) {
				setProAvailablePeriod('both')
			} else if (firstPeriod) {
				setProAvailablePeriod('year_first_half')
			} else if (secondPeriod) {
				setProAvailablePeriod('year_second_half')
			} else {
				setProAvailablePeriod('none')
			}
		} catch (error) {
			console.error('Error defining pro available period:', error)
		}
	}

	useEffect(() => {
		console.log('proAvailablePeriod : ', proAvailablePeriod)
	}, [proAvailablePeriod])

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
				defineCaddieAvailablePeriod={proAvailablePeriod}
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
