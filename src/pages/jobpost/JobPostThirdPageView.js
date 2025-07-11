import React from 'react'
import styles from './JobPostThirdPageView.module.scss'
import { useState, useEffect } from 'react'
import { useAuthStatus } from '../../utils'
import axios from 'axios'
import GeneralContractInfoSubmitForm from './GeneralContractInfoSubmitForm'

const JobPostThirdPageView = () => {
	const [authStatus] = useAuthStatus()
	const [userAssociation, setUserAssociation] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState(null)

	const [informationDisplayOption, setInformationDisplayOption] = useState(null)
	const [previousSessionData, setPreviousSessionData] = useState(null)
	const [jobPostContractStartDate, setJobPostContractStartDate] = useState(null)
	const [jobPostContractEndDate, setJobPostContractEndDate] = useState(null)
	const [informationForDisplay, setInformationForDisplay] = useState({
		contractType: null,
		selectedTours: null,
		contractStartDate: null,
		contractEndDate: null,
		periodType: null,
		isTourSelected: null,
		currentYear: null,
		isOverseasContract: null,
		isDomesticContract: null,
		isGeneralContract: null,
	})

	const setDataFromPreviousPage = () => {
		const jobPostContractType = sessionStorage.getItem('JobPostContractType')
		const jobPostSelectedTours = sessionStorage.getItem('JobPostSelectedTours')
		const jobPostCurrentYear = sessionStorage.getItem('JobPostCurrentYear')
		const jobPostPeriodType = sessionStorage.getItem('JobPostPeriodType')

		console.log('계약 타입:', jobPostContractType)
		console.log('선택된 투어:', jobPostSelectedTours)
		// console.log('기간 타입:', jobPostPeriodType)

		if (jobPostContractType === 'period' && jobPostSelectedTours === '[]') {
			const isGeneralContract = true
			console.log('선택된 투어가 없습니다.')

			let endDate = ''
			let displayOption = ''

			if (
				jobPostPeriodType.includes('last-half') &&
				jobPostPeriodType.includes('first-half')
			) {
				console.log('상하반기 선택됨')
				endDate = `${jobPostCurrentYear}-12-31`
				displayOption = 'period-no-tour-first-half-last-half'
			} else if (jobPostPeriodType.includes('first-half')) {
				console.log('상반기 선택됨')
				endDate = `${jobPostCurrentYear}-06-30`
				displayOption = 'period-no-tour-first-half'
			} else if (jobPostPeriodType.includes('last-half')) {
				console.log('하반기 선택됨')
				endDate = `${jobPostCurrentYear}-12-31`
				displayOption = 'period-no-tour-last-half'
			}

			setInformationForDisplay({
				contractType: jobPostContractType,
				selectedTours: jobPostSelectedTours,
				contractStartDate: '계약일',
				contractEndDate: endDate,
				periodType: jobPostPeriodType,
				isTourSelected: false,
				currentYear: jobPostCurrentYear,
				isGeneralContract: isGeneralContract,
			})

			setInformationDisplayOption(displayOption)
			console.log('설정된 정보:', {
				contractType: jobPostContractType,
				selectedTours: jobPostSelectedTours,
				contractStartDate: '계약일',
				contractEndDate: endDate,
				periodType: jobPostPeriodType,
				isTourSelected: false,
				currentYear: jobPostCurrentYear,
			})
			console.log('설정할 displayOption : ', displayOption)
		}
	}

	useEffect(() => {
		setDataFromPreviousPage()

		const fetchData = async () => {
			// 인증 상태가 로드되었고 사용자가 인증된 경우에만 요청
			if (authStatus.state === 'loaded' && authStatus.isAuthentication && authStatus.user) {
				const userId = authStatus.user.id

				if (userId) {
					setLoading(true)
					setError(null)

					try {
						// API 엔드포인트는 실제 백엔드 구조에 맞게 수정하세요
						const response = await axios.get(
							`${process.env.REACT_APP_API_ENDPOINT}/users/player/email?userId=${userId}`,
						)

						setUserAssociation(response.data.playerType)
					} catch (err) {
						console.error('데이터 가져오기 실패:', err)
						console.error(
							'에러 메시지:',
							err.message || '데이터를 가져오는데 실패했습니다.',
						)
					} finally {
						setLoading(false)
					}
				}
			} else if (authStatus.state === 'loaded' && !authStatus.isAuthentication) {
				console.log('사용자가 로그인되지 않았습니다.')
			}
		}

		fetchData()
	}, [authStatus])

	// informationDisplayOption 상태 변화 감지
	useEffect(() => {
		console.log('informationDisplayOption 상태 업데이트됨:', informationDisplayOption)
	}, [informationDisplayOption])

	return (
		<div className={styles.jobPostThirdPageContainer}>
			<div className={styles.title}>공고 작성</div>
			<div className={styles.progressBar}></div>
			<div className={styles.tourInformationDisplayWrapper}>
				<span className={styles.tourInformationDisplayWrapperTitle}>
					계약 기간 및 대회정보를 확인해주세요
				</span>
				<div className={styles.tourInformationContainer}>
					{authStatus.state === 'loaded' && authStatus.isAuthentication && (
						<>
							{userAssociation && (
								<span className={styles.userAssociation}>{userAssociation}</span>
							)}
							{informationDisplayOption === 'period-no-tour-last-half' && (
								<>
									<div>
										<span className={styles.contractType}>기간계약</span>
										<span className={styles.contractTypeDetail}>
											(하반기,대회미정)
										</span>
									</div>
									<span className={styles.contractPeriod}>
										{`계약일 ~ ${informationForDisplay.currentYear}-12-31`}
									</span>
								</>
							)}
							{informationDisplayOption === 'period-no-tour-first-half' && (
								<>
									<div>
										<span className={styles.contractType}>기간계약</span>
										<span className={styles.contractTypeDetail}>
											(상반기,대회미정)
										</span>
									</div>
									<span className={styles.contractPeriod}>
										{`계약일 ~ ${informationForDisplay.currentYear}-06-30`}
									</span>
								</>
							)}
							{informationDisplayOption === 'period-no-tour-first-half-last-half' && (
								<>
									<div>
										<span className={styles.contractType}>기간계약</span>
										<span className={styles.contractTypeDetail}>
											(상반기,하반기,대회미정)
										</span>
									</div>
									<span className={styles.contractPeriod}>
										{`계약일 ~ ${informationForDisplay.currentYear}-12-31`}
									</span>
								</>
							)}
						</>
					)}
				</div>
				{informationForDisplay.isGeneralContract && <GeneralContractInfoSubmitForm />}
			</div>
		</div>
	)
}
export default JobPostThirdPageView
