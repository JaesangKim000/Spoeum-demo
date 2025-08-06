import React from 'react'
import styles from './OfferCaddieFourthPage.module.scss'
import { useState, useEffect } from 'react'
import { useAuthStatus } from '../../utils'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import ProDisplay from '../../components/ProDisplay/ProDisplay'

const OfferCaddieFourthPage = () => {
	const [authStatus] = useAuthStatus()
	const selectedPro = JSON.parse(sessionStorage.getItem('selectedProData'))
	const [text, setText] = useState('')
	const [textAmount, setTextAmount] = useState(0)
	const navigate = useNavigate()
	const [isSuccessMessageOpen, setIsSuccessMessageOpen] = useState(false)

	useEffect(() => {
		const dataFromThirdPage = JSON.parse(sessionStorage.getItem('offerCaddieThirdPageData'))
		console.log('dataFromThirdPage:', dataFromThirdPage)
	}, [])

	const onSubmit = async () => {
		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
		const dataFromThirdPageString = sessionStorage.getItem('offerCaddieThirdPageData')
		const dataFromThirdPage = dataFromThirdPageString ? JSON.parse(dataFromThirdPageString) : {}
		console.log('dataFromThirdPage:', dataFromThirdPage)
		console.log('dataFromThirdPage.contractType:', dataFromThirdPage.contractType)
		console.log('dataFromThirdPage.selectedToursData:', dataFromThirdPage.selectedToursData)
		// 데이터 처리 로직

		// 다음 페이지로 이동
		console.log('4차 authStatus:', authStatus)
		const proData = JSON.parse(sessionStorage.getItem('selectedProData'))

		const userId = authStatus.user.id

		const contractType =
			dataFromThirdPage.contractType === 'short-contract'
				? 'single'
				: dataFromThirdPage.contractType === 'long-contract'
					? 'long_term'
					: dataFromThirdPage.periodType &&
						  dataFromThirdPage.periodType.includes('last') &&
						  dataFromThirdPage.periodType.includes('first')
						? 'both'
						: dataFromThirdPage.periodType &&
							  dataFromThirdPage.periodType.includes('last')
							? 'year_second_half'
							: dataFromThirdPage.periodType &&
								  dataFromThirdPage.periodType.includes('first')
								? 'year_first_half'
								: ''

		let contractStartDate = null
		let contractEndDate = null

		if (dataFromThirdPage.contractType === 'period-no-tour-first-half-last-half') {
			contractStartDate = new Date()
			contractEndDate = new Date(dataFromThirdPage.selectedYear + '-12-31')
		} else if (dataFromThirdPage.contractType === 'period-no-tour-first-half') {
			contractStartDate = new Date()
			contractEndDate = new Date(dataFromThirdPage.selectedYear + '-06-30')
		} else if (dataFromThirdPage.contractType === 'period-no-tour-last-half') {
			contractStartDate = new Date()
			contractEndDate = new Date(dataFromThirdPage.selectedYear + '-12-31')
		} else if (
			dataFromThirdPage.selectedToursData &&
			dataFromThirdPage.selectedToursData.length > 0
		) {
			console.log('대회선택됨')
			contractStartDate = new Date(dataFromThirdPage.selectedToursData[0].startDate)
			contractEndDate = new Date(
				dataFromThirdPage.selectedToursData[
					dataFromThirdPage.selectedToursData.length - 1
				].endDate,
			)
		}

		// dataForSendingServer 선언 이후로 region 관련 코드 이동
		const dataForSendingServer = {
			message: text,
			contractType: contractType,
			contractStartedAt: contractStartDate,
			contractEndedAt: contractEndDate,
			tourIds: dataFromThirdPage.selectedToursData
				? dataFromThirdPage.selectedToursData.map((tour) => tour.id)
				: [],
			contract: {},
			targetUserId: proData.id,
		}

		if (
			dataForSendingServer.contractType === 'single' ||
			dataForSendingServer.contractType === 'long_term'
		) {
			if (dataFromThirdPage.isDomesticContract) {
				const dataFromThirdPageDomesticContract = dataFromThirdPage.domesticFormData
				const dataForSendingServerDomesticContract = {
					isSalaryTaxIncluded:
						dataFromThirdPageDomesticContract.applyTax === 'exclude' ? false : true,
					payrollCycles:
						dataFromThirdPageDomesticContract.payPeriod === 'weekly'
							? 'weekly'
							: 'perGame',
					weeklySalaryCutThrough: Number(dataFromThirdPageDomesticContract.cutPass),
					weeklySalaryCutFail: Number(dataFromThirdPageDomesticContract.cutOut),
					jejuTournamentParticipation: dataFromThirdPageDomesticContract.isTourJejudo,
					expenseReimbursementJeju: dataFromThirdPageDomesticContract.isTourJejudo
						? Number(dataFromThirdPageDomesticContract.jejudoSupport)
						: 0,
					wearSponsoredHat: dataFromThirdPageDomesticContract.sponsorCap,
					incentives: dataFromThirdPageDomesticContract.incentiveSettings.map(
						(incentive) => ({
							startRank: incentive.start,
							endRank: incentive.end === 'CUT' ? 0 : incentive.end,
							percentage: incentive.percentage,
						}),
					),
					prizeType:
						dataFromThirdPageDomesticContract.incentiveTaxOption === 'amountDisplayed'
							? 'displayed'
							: 'actual',
				}
				dataForSendingServer.contract.domesticContract =
					dataForSendingServerDomesticContract
			}
			if (dataFromThirdPage.isOverseasContract) {
				const dataFromThirdPageOverseasContract = dataFromThirdPage.overseasFormData
				const dataForSendingServerOverseasContract = {
					isSalaryTaxIncluded:
						dataFromThirdPageOverseasContract.applyTax === 'exclude' ? false : true,
					payrollCycles:
						dataFromThirdPageOverseasContract.payPeriod === 'weekly'
							? 'weekly'
							: 'perGame',
					weeklySalaryCutThrough: Number(dataFromThirdPageOverseasContract.cutPass),
					weeklySalaryCutFail: Number(dataFromThirdPageOverseasContract.cutOut),
					wearSponsoredHat: dataFromThirdPageOverseasContract.sponsorCap,
					expenseReimbursement: dataFromThirdPageOverseasContract.overseasSupport,
					incentives: dataFromThirdPageOverseasContract.incentiveSettings.map(
						(incentive) => ({
							startRank: incentive.start,
							endRank: incentive.end === 'CUT' ? 0 : incentive.end,
							percentage: incentive.percentage,
						}),
					),
					prizeType:
						dataFromThirdPageOverseasContract.incentiveTaxOption === 'amountDisplayed'
							? 'displayed'
							: 'actual',
				}
				dataForSendingServer.contract.overseasContract =
					dataForSendingServerOverseasContract
			}
		} else {
			const dataFromThirdPagePeriodContract = dataFromThirdPage.generalFormData
			const dataForSendingServerPeriodContract = {
				isSalaryTaxIncluded:
					dataFromThirdPagePeriodContract.applyTax === 'exclude' ? false : true,
				payrollCycles:
					dataFromThirdPagePeriodContract.payPeriod === 'weekly' ? 'weekly' : 'perGame',
				salaryAmountForPeriod: Number(dataFromThirdPagePeriodContract.periodSalary),
				isOverseasIncluded: dataFromThirdPagePeriodContract.overseasTour,
				expenseReimbursement: dataFromThirdPagePeriodContract.overseasSupport,
				incentives: dataFromThirdPagePeriodContract.incentiveSettings.map((incentive) => ({
					startRank: incentive.start,
					endRank: incentive.end,
					percentage: incentive.percentage,
				})),
				prizeType:
					dataFromThirdPagePeriodContract.incentiveTaxOption === 'amountDisplayed'
						? 'displayed'
						: 'actual',
				wearSponsoredHat: dataFromThirdPagePeriodContract.sponsorCap,
			}
			dataForSendingServer.contract.termContract = dataForSendingServerPeriodContract
		}

		// region 설정은 dataForSendingServer 선언 이후에!
		if (
			dataFromThirdPage.contractType === 'short-contract' ||
			dataFromThirdPage.contractType === 'long-contract'
		) {
			if (dataFromThirdPage.isDomesticContract && dataFromThirdPage.isOverseasContract) {
				dataForSendingServer.region = 'BOTH'
			} else if (dataFromThirdPage.isDomesticContract) {
				dataForSendingServer.region = 'DOMESTIC'
			} else if (dataFromThirdPage.isOverseasContract) {
				dataForSendingServer.region = 'INTERNATIONAL'
			}
		}

		console.log('dataForSendingServer:', dataForSendingServer)

		try {
			const response = await axios.post(
				`${API_ENDPOINT}/contract/offer`,
				dataForSendingServer,
				{
					headers: {
						Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
					},
				},
			)
			console.log('response:', response)
			if (response.status >= 200 && response.status < 300) {
				setIsSuccessMessageOpen(true)
				setTimeout(() => {
					setIsSuccessMessageOpen(false)
				}, 2000)
				navigate('/test/SuggestManagementDefaultView')
			} else {
				alert('공고 작성에 실패했습니다.')
			}
		} catch (error) {
			console.error('Error:', error)
			alert('공고 작성에 실패했습니다.')
		}
	}

	return (
		<div className={styles.suggestDefaultPageContainer}>
			{isSuccessMessageOpen && (
				<div className={styles.successMessage}>
					<CheckCircleIcon className={styles.checkFinishIcon} />
					제안하기가 완료되었어요!
				</div>
			)}
			<div className={styles.title}>제안하기</div>
			<div className={styles.margin24}></div>
			<ProDisplay pro={selectedPro} alreadyOffer={true} />
			<div className={styles.progressBar}></div>
			<div className={styles.detailTitle}>간략 제안 메세지를 입력해주세요</div>
			<div className={styles.textWrapper}>
				<div className={styles.textTitle}>메세지</div>
				<textarea
					className={styles.textArea}
					placeholder="예: 김캐디님 김프로입니다. 프로필을 보고 캐디 제안드립니다. (500자 이내)"
					value={text}
					maxLength={500}
					onChange={(e) => {
						setText(e.target.value)
						setTextAmount(e.target.value.length)
					}}
				/>
				<div className={styles.textAmountContainer}>
					<div className={styles.textAmount}>{textAmount} / 500</div>
				</div>
			</div>
			<div className={styles.buttonContainer}>
				<button className={styles.goBackButton} onClick={() => navigate(-1)}>
					이전
				</button>
				<button className={`${styles.nextButton}`} onClick={onSubmit}>
					제안하기
				</button>
			</div>
		</div>
	)
}

export default OfferCaddieFourthPage
