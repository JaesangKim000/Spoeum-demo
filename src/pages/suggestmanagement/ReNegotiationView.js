import React from 'react'
import styles from './ReNegotiationView.module.scss'
import { useState, useEffect, useRef } from 'react'
import { useAuthStatus } from '../../utils'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import GeneralContractInfoSubmitForm from '../offer/GeneralContractInfoSubmitForm'
import DomesticContractInfoSubmitForm from '../offer/DomesticContractInfoSubmitForm'
import OverseasContractInfoSubmitForm from '../offer/OverseasContractInfoSubmitForm'
import { InformationCircleIcon } from '@heroicons/react/24/solid'
import { Tooltip } from 'react-tooltip'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'

const ReNegotiationView = () => {
	const navigate = useNavigate()
	const [authStatus] = useAuthStatus()
	const [userAssociation, setUserAssociation] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)
	const [prevData, setPrevData] = useState(null)
	const [noDataChangedMessageOpen, setNoDataChangedMessageOpen] = useState(false)

	const [informationDisplayOption, setInformationDisplayOption] = useState(null)
	const [previousSessionData, setPreviousSessionData] = useState(null)
	const [jobPostContractStartDate, setJobPostContractStartDate] = useState(null)
	const [jobPostContractEndDate, setJobPostContractEndDate] = useState(null)
	const [formValidations, setFormValidations] = useState({
		general: false,
		domestic: false,
		overseas: false,
	})

	// 폼 refs
	const generalFormRef = useRef()
	const domesticFormRef = useRef()
	const overseasFormRef = useRef()
	const [longContractStartDate, setLongContractStartDate] = useState(null)
	const [longContractEndDate, setLongContractEndDate] = useState(null)
	const [informationForDisplay, setInformationForDisplay] = useState({
		contractType: null,
		selectedTours: null,
		contractStartDate: null,
		contractEndDate: null,
		periodType: null,
		isTourSelected: null,
		currentYear: null,
		isOverseasContract: false,
		isDomesticContract: false,
		isGeneralContract: false,
		isShortContract: false,
		isLongContract: false,
		selectedToursData: [],
	})
	const [jobPostPeriodType, setJobPostPeriodType] = useState(null)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	const handleNoDataChanged = () => {
		setNoDataChangedMessageOpen(true)
		setTimeout(() => {
			setNoDataChangedMessageOpen(false)
		}, 3000)
	}

	// newData를 prevData 구조에 맞게 변환하는 함수
	const convertNewDataToPrevDataFormat = (newData) => {
		const converted = {}

		// termContract 변환
		if (newData?.termContract) {
			converted.termContract = {
				isSalaryTaxIncluded: newData.termContract.applyTax === 'include',
				payrollCycles: newData.termContract.payPeriod === 'weekly' ? 'weekly' : 'perGame',
				salaryAmountForPeriod: parseInt(newData.termContract.periodSalary) || 0,
				wearSponsoredHat: newData.termContract.sponsorCap,
				isOverseasIncluded: newData.termContract.overseasTour,
				expenseReimbursement: newData.termContract.overseasSupport,
				prizeType:
					newData.termContract.incentiveTaxOption === 'amountDisplayed'
						? 'displayed'
						: 'actual',
				incentives:
					newData.termContract.incentiveSettings?.map((incentive) => ({
						startRank: incentive.start,
						endRank: incentive.end === 'CUT' ? 0 : incentive.end,
						percentage: incentive.percentage,
					})) || [],
			}
		} else {
			converted.termContract = null
		}

		// domesticContract 변환
		if (newData?.domesticContract) {
			converted.domesticContract = {
				isSalaryTaxIncluded: newData.domesticContract.applyTax === 'include',
				payrollCycles:
					newData.domesticContract.payPeriod === 'weekly' ? 'weekly' : 'perGame',
				weeklySalaryCutThrough: parseInt(newData.domesticContract.cutPass) || 0,
				weeklySalaryCutFail: parseInt(newData.domesticContract.cutOut) || 0,
				wearSponsoredHat: newData.domesticContract.sponsorCap,
				jejuTournamentParticipation: newData.domesticContract.isTourJejudo,
				expenseReimbursementJeju: parseInt(newData.domesticContract.jejudoSupport) || 0,
				prizeType:
					newData.domesticContract.incentiveTaxOption === 'amountDisplayed'
						? 'displayed'
						: 'actual',
				incentives:
					newData.domesticContract.incentiveSettings?.map((incentive) => ({
						startRank: incentive.start,
						endRank: incentive.end === 'CUT' ? 0 : incentive.end,
						percentage: incentive.percentage,
					})) || [],
			}
		} else {
			converted.domesticContract = null
		}

		// overseasContract 변환
		if (newData?.overseasContract) {
			converted.overseasContract = {
				isSalaryTaxIncluded: newData.overseasContract.applyTax === 'include',
				payrollCycles:
					newData.overseasContract.payPeriod === 'weekly' ? 'weekly' : 'perGame',
				weeklySalaryCutThrough: parseInt(newData.overseasContract.cutPass) || 0,
				weeklySalaryCutFail: parseInt(newData.overseasContract.cutOut) || 0,
				wearSponsoredHat: newData.overseasContract.sponsorCap,
				expenseReimbursement: newData.overseasContract.overseasSupport,
				prizeType:
					newData.overseasContract.incentiveTaxOption === 'amountDisplayed'
						? 'displayed'
						: 'actual',
				incentives:
					newData.overseasContract.incentiveSettings?.map((incentive) => ({
						startRank: incentive.start,
						endRank: incentive.end === 'CUT' ? 0 : incentive.end,
						percentage: incentive.percentage,
					})) || [],
			}
		} else {
			converted.overseasContract = null
		}

		return converted
	}

	const handleRenegotiation = async () => {
		console.log('handleRenegotiation')

		const newData = {}

		if (prevData?.termContract !== null) {
			newData.termContract = generalFormRef.current?.getFormData?.()
		} else {
			newData.termContract = null
		}
		if (prevData?.domesticContract !== null) {
			newData.domesticContract = domesticFormRef.current?.getFormData?.()
		} else {
			newData.domesticContract = null
		}
		if (prevData?.overseasContract !== null) {
			newData.overseasContract = overseasFormRef.current?.getFormData?.()
		} else {
			newData.overseasContract = null
		}

		// newData를 prevData 구조에 맞게 변환
		const newDataConverted = convertNewDataToPrevDataFormat(newData)

		// 디버깅을 위한 로그 추가
		console.log('prevData:', prevData)
		console.log('newDataConverted:', newDataConverted)

		// 각 계약 타입별로 개별 비교
		let hasChanges = false

		// termContract 비교 (id 필드 제외, 깊은 비교)
		if (prevData?.termContract !== null && newDataConverted?.termContract !== null) {
			const {
				id,
				incentives: prevIncentives,
				paymentStatus,
				amount,
				payed_at,
				...prevTermWithoutId
			} = prevData.termContract
			const { incentives: newIncentives, ...newTermWithoutIncentives } =
				newDataConverted.termContract

			// incentives 별도 비교
			const prevIncentivesClean =
				prevIncentives?.map(({ id, termContractId, ...rest }) => rest) || []
			const newIncentivesClean = newIncentives || []

			// incentives 비교
			const incentivesEqual =
				JSON.stringify(prevIncentivesClean) === JSON.stringify(newIncentivesClean)
			console.log('prevIncentivesClean:', JSON.stringify(prevIncentivesClean))
			console.log('newIncentivesClean:', JSON.stringify(newIncentivesClean))
			console.log('term incentives 비교:', incentivesEqual ? '동일' : '변경됨')

			// 나머지 속성 비교 - 속성 순서 정렬
			const normalizeObject = (obj) => {
				const sortedKeys = Object.keys(obj).sort()
				const normalized = {}
				sortedKeys.forEach((key) => {
					normalized[key] = obj[key]
				})
				return normalized
			}
			//eslint

			const deepEqual = (obj1, obj2) => {
				const normalized1 = normalizeObject(obj1)
				const normalized2 = normalizeObject(obj2)
				return JSON.stringify(normalized1) === JSON.stringify(normalized2)
			}

			console.log('prevTermWithoutId:', JSON.stringify(prevTermWithoutId))
			console.log('newTermWithoutIncentives:', JSON.stringify(newTermWithoutIncentives))

			const isEqual =
				deepEqual(prevTermWithoutId, newTermWithoutIncentives) && incentivesEqual
			console.log('termContract 비교:', isEqual ? '동일' : '변경됨')
			if (!isEqual) {
				hasChanges = true
			}
		}

		// domesticContract 비교 (id 필드 제외, 깊은 비교)
		if (prevData?.domesticContract !== null && newDataConverted?.domesticContract !== null) {
			const {
				id,
				incentives: prevIncentives,
				paymentStatus,
				amount,
				payed_at,
				...prevDomesticWithoutId
			} = prevData.domesticContract
			const { incentives: newIncentives, ...newDomesticWithoutIncentives } =
				newDataConverted.domesticContract

			// incentives 별도 비교
			const prevIncentivesClean =
				prevIncentives?.map(({ id, domesticContractId, ...rest }) => rest) || []
			const newIncentivesClean = newIncentives || []

			// incentives 비교
			const incentivesEqual =
				JSON.stringify(prevIncentivesClean) === JSON.stringify(newIncentivesClean)
			console.log('domestic incentives 비교:', incentivesEqual ? '동일' : '변경됨')

			console.log('prevDomesticWithoutId:', JSON.stringify(prevDomesticWithoutId))
			console.log(
				'newDomesticWithoutIncentives:',
				JSON.stringify(newDomesticWithoutIncentives),
			)

			// 나머지 속성 비교 - 속성 순서 정렬
			const normalizeObject = (obj) => {
				const sortedKeys = Object.keys(obj).sort()
				const normalized = {}
				sortedKeys.forEach((key) => {
					normalized[key] = obj[key]
				})
				return normalized
			}

			const deepEqual = (obj1, obj2) => {
				const normalized1 = normalizeObject(obj1)
				const normalized2 = normalizeObject(obj2)
				return JSON.stringify(normalized1) === JSON.stringify(normalized2)
			}

			const isEqual =
				deepEqual(prevDomesticWithoutId, newDomesticWithoutIncentives) && incentivesEqual
			console.log('domesticContract 비교:', isEqual ? '동일' : '변경됨')
			if (!isEqual) {
				hasChanges = true
			}
		}

		// overseasContract 비교 (id 필드 제외, 깊은 비교)
		if (prevData?.overseasContract !== null && newDataConverted?.overseasContract !== null) {
			const {
				id,
				incentives: prevIncentives,
				paymentStatus,
				amount,
				payed_at,
				...prevOverseasWithoutId
			} = prevData.overseasContract
			const { incentives: newIncentives, ...newOverseasWithoutIncentives } =
				newDataConverted.overseasContract

			// incentives 별도 비교
			const prevIncentivesClean =
				prevIncentives?.map(({ id, overseasContractId, ...rest }) => rest) || []
			const newIncentivesClean = newIncentives || []

			// incentives 비교
			const incentivesEqual =
				JSON.stringify(prevIncentivesClean) === JSON.stringify(newIncentivesClean)
			console.log('overseas incentives 비교:', incentivesEqual ? '동일' : '변경됨')
			console.log('prevOverseasWithoutId:', JSON.stringify(prevOverseasWithoutId))
			console.log(
				'newOverseasWithoutIncentives:',
				JSON.stringify(newOverseasWithoutIncentives),
			)

			// 나머지 속성 비교 - 속성 순서 정렬
			const normalizeObject = (obj) => {
				const sortedKeys = Object.keys(obj).sort()
				const normalized = {}
				sortedKeys.forEach((key) => {
					normalized[key] = obj[key]
				})
				return normalized
			}

			const deepEqual = (obj1, obj2) => {
				const normalized1 = normalizeObject(obj1)
				const normalized2 = normalizeObject(obj2)
				return JSON.stringify(normalized1) === JSON.stringify(normalized2)
			}

			const isEqual =
				deepEqual(prevOverseasWithoutId, newOverseasWithoutIncentives) && incentivesEqual
			console.log('overseasContract 비교:', isEqual ? '동일' : '변경됨')
			if (!isEqual) {
				hasChanges = true
			}
		}

		if (!hasChanges) {
			handleNoDataChanged()
			return
		} else {
			console.log('데이터변화 감지됨')
			const contract = {}
			if (prevData.termContract !== null) {
				contract.termContract = newDataConverted.termContract
			}
			if (prevData.domesticContract !== null) {
				contract.domesticContract = newDataConverted.domesticContract
			}
			if (prevData.overseasContract !== null) {
				contract.overseasContract = newDataConverted.overseasContract
			}
			try {
				const response = await axios.post(
					`${API_ENDPOINT}/contract/offer/${prevData.offer.id}/renegotiate`,
					{
						contract: contract,
					},
					{
						headers: {
							Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
						},
					},
				)
				//eslint
				console.log('response : ', response)
				if (response.status >= 200 && response.status < 300) {
					navigate(-1)
				} else if (response.status === 400) {
					handleNoDataChanged()
				}
			} catch {
				console.log('error')
			}
		}
	}

	useEffect(() => {
		const prevData = JSON.parse(sessionStorage.getItem('dataForReNegotiation'))
		console.log('prevData : ', prevData)
		setPrevData(prevData)
	}, [])

	useEffect(() => {
		if (
			informationForDisplay.selectedToursData &&
			informationForDisplay.selectedToursData.length > 0
		) {
			// 시작날짜가 가장 이른 것 찾기
			const earliestStartDate = informationForDisplay.selectedToursData.reduce(
				(earliest, tour) => {
					return tour.startDate < earliest ? tour.startDate : earliest
				},
				informationForDisplay.selectedToursData[0].startDate,
			)

			// 끝날짜가 가장 늦은 것 찾기
			const latestEndDate = informationForDisplay.selectedToursData.reduce((latest, tour) => {
				return tour.endDate > latest ? tour.endDate : latest
			}, informationForDisplay.selectedToursData[0].endDate)

			// 상태 업데이트
			setLongContractStartDate(earliestStartDate)
			setLongContractEndDate(latestEndDate)

			// 지역별 계약 타입 설정
			informationForDisplay.selectedToursData.forEach((tour) => {
				if (tour.region === 'DOMESTIC') {
					setInformationForDisplay((prev) => ({
						...prev,
						isDomesticContract: true,
					}))
				} else if (tour.region === 'INTERNATIONAL') {
					setInformationForDisplay((prev) => ({
						...prev,
						isOverseasContract: true,
					}))
				}
			})
		}
	}, [informationForDisplay.selectedToursData])

	// 이전 계약 데이터 가져오기 - informationForDisplay가 설정된 후에만 실행
	useEffect(() => {
		const fetchSuggestedContract = async () => {
			const prevData = JSON.parse(sessionStorage.getItem('dataForReNegotiation'))
			// console.log('prevData : ', prevData)
		}
		fetchSuggestedContract()
	}, [])

	// validation 상태를 상위 컴포넌트로 전달
	const handleValidationChange = (formType, isValid) => {
		setFormValidations((prev) => ({
			...prev,
			[formType]: isValid,
		}))
	}

	return (
		<div className={styles.jobPostThirdPageContainer}>
			{noDataChangedMessageOpen && (
				<div className={styles.noDataChangedMessage}>
					<ExclamationCircleIcon className={styles.noDataChangedMessageIcon} />
					변경된 항목이 없어요.
				</div>
			)}
			<div className={styles.goBack} onClick={() => navigate(-1)}>
				<ArrowLeftIcon className={styles.goBackIcon} />
				<span className={styles.goBackText}>뒤로가기</span>
			</div>
			<div className={styles.title}>조건 재협상하기</div>
			<div className={styles.tourInformationDisplayWrapper}>
				{prevData?.termContract !== null && (
					<GeneralContractInfoSubmitForm
						ref={generalFormRef}
						onValidationChange={handleValidationChange}
						isOverseas={informationForDisplay.isOverseasContract}
						isReNegotiation={true}
					/>
				)}
				{prevData?.domesticContract !== null && (
					<DomesticContractInfoSubmitForm
						ref={domesticFormRef}
						onValidationChange={handleValidationChange}
						isReNegotiation={true}
					/>
				)}
				{prevData?.overseasContract !== null && (
					<OverseasContractInfoSubmitForm
						ref={overseasFormRef}
						onValidationChange={handleValidationChange}
						isReNegotiation={true}
					/>
				)}
			</div>

			{/* 통합 버튼 */}
			{(prevData?.termContract !== null ||
				prevData?.domesticContract !== null ||
				prevData?.overseasContract !== null) && (
				<div className={styles.whatsNext}>
					<div className={styles.whatsNextButtonContainer}>
						{/* <button
							type="button"
							onClick={() => navigate(-1)}
							className={styles.beforeButton}>
							이전
						</button> */}
						<button
							type="button"
							onClick={() => {
								handleRenegotiation()
							}}
							className={
								(() => {
									// 일반 계약인 경우
									if (prevData?.termContract !== null) {
										return formValidations.general
									}
									// 국내만 있는 경우
									if (
										prevData?.domesticContract !== null &&
										prevData?.overseasContract === null
									) {
										return formValidations.domestic
									}
									// 해외만 있는 경우
									if (
										prevData?.overseasContract !== null &&
										prevData?.domesticContract === null
									) {
										return formValidations.overseas
									}
									// 국내와 해외가 모두 있는 경우 둘 다 통과해야 함
									if (
										prevData?.domesticContract !== null &&
										prevData?.overseasContract !== null
									) {
										return formValidations.domestic && formValidations.overseas
									}
									return false
								})()
									? styles.nextButton
									: styles.nextButtonDisabled
							}>
							제안하기
						</button>
					</div>
				</div>
			)}
		</div>
	)
}
export default ReNegotiationView
