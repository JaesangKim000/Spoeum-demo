import React from 'react'
import styles from './PreviewModal.module.scss'
import { XMarkIcon } from '@heroicons/react/24/solid'
import { useAuthStatus } from '../../utils'
import axios from 'axios'

const PreviewModal = ({ isOpen, onClose, writtenData }) => {
	const [authStatus] = useAuthStatus()
	const [displayIconContent, setDisplayIconContent] = React.useState(null)

	console.log(authStatus)

	React.useEffect(() => {
		if (!isOpen) return

		const fetchDisplayIcon = async () => {
			const content = await renderDisplayIcon()
			setDisplayIconContent(content)
		}
		fetchDisplayIcon()
	}, [isOpen])

	if (!isOpen) return null

	const renderDisplayIcon = async () => {
		const dataFromThirdPage = JSON.parse(sessionStorage.getItem('ThirdPageData') || '{}')

		const userId = authStatus?.user?.id
		let cutPass = null
		let cutOut = null

		console.log('userId:', userId)

		try {
			const response = await axios.get(
				`${process.env.REACT_APP_API_ENDPOINT}/users/${userId}/preferred-contract`,
			)
			const userPreferredContract = response.data
			console.log('userPreferredContract:', userPreferredContract)

			cutPass =
				userPreferredContract?.domesticContract?.weekly_salary_cut_through ||
				userPreferredContract?.overseasContract?.weekly_salary_cut_through
			console.log('cutPass:', cutPass)

			cutOut =
				userPreferredContract?.domesticContract?.weekly_salary_cut_fail ||
				userPreferredContract?.overseasContract?.weekly_salary_cut_fail
			console.log('cutOut:', cutOut)
		} catch (error) {
			console.error('Error fetching user preferred contract:', error)
		}

		if (dataFromThirdPage?.contractType === 'short-contract') {
			return (
				<>
					<span className={styles.displayIcon}>단기계약</span>
					{dataFromThirdPage.isDomesticContract &&
						(dataFromThirdPage.domesticFormData?.payPeriod === 'weekly' ||
							dataFromThirdPage.domesticFormData?.payPeriod === 'oneTime') && (
							<span className={styles.displayIcon}>
								{dataFromThirdPage.domesticFormData?.payPeriod === 'weekly'
									? '주급'
									: '일시불'}
							</span>
						)}
					{dataFromThirdPage.isOverseasContract &&
						(dataFromThirdPage.overseasFormData?.payPeriod === 'weekly' ||
							dataFromThirdPage.overseasFormData?.payPeriod === 'oneTime') && (
							<span className={styles.displayIcon}>
								{dataFromThirdPage.overseasFormData?.payPeriod === 'weekly'
									? '주급'
									: '일시불'}
							</span>
						)}
					{cutOut && cutPass && (
						<span className={styles.displayIcon}>
							{cutPass} 원 / {cutOut} 원
						</span>
					)}
				</>
			)
		} else if (dataFromThirdPage?.contractType === 'long-contract') {
			const hasWeekly =
				(dataFromThirdPage.isDomesticContract &&
					dataFromThirdPage.domesticFormData?.payPeriod === 'weekly') ||
				(dataFromThirdPage.isOverseasContract &&
					dataFromThirdPage.overseasFormData?.payPeriod === 'weekly')
			const hasOneTime =
				(dataFromThirdPage.isDomesticContract &&
					dataFromThirdPage.domesticFormData?.payPeriod === 'oneTime') ||
				(dataFromThirdPage.isOverseasContract &&
					dataFromThirdPage.overseasFormData?.payPeriod === 'oneTime')

			return (
				<>
					<span className={styles.displayIcon}>장기계약</span>
					{hasWeekly && <span className={styles.displayIcon}>주급</span>}
					{hasOneTime && <span className={styles.displayIcon}>일시불</span>}
					{cutOut && cutPass && (
						<span className={styles.displayIcon}>
							{cutPass} 원 / {cutOut} 원
						</span>
					)}
				</>
			)
		}
	}

	const setDataForRender = () => {
		const { jobPostTitle, jobPostBrief } = writtenData

		const dataFromThirdPage = JSON.parse(sessionStorage.getItem('ThirdPageData') || '{}')

		console.log('writtenData:', writtenData)
		console.log('dataFromThirdPage:', dataFromThirdPage)

		const setMainTitle = () => {
			console.log('jobPostTitle:', jobPostTitle)
			console.log('jobPostContractType:', dataFromThirdPage?.contractType)

			if (dataFromThirdPage?.contractType === 'short-contract') {
				return '[단기계약] ' + (jobPostTitle || '제목 없음')
			} else if (dataFromThirdPage?.contractType === 'long-contract') {
				return '[장기계약] ' + (jobPostTitle || '제목 없음')
			} else if (
				dataFromThirdPage?.contractType &&
				dataFromThirdPage.contractType.includes('period')
			) {
				return '[기간계약] ' + (jobPostTitle || '제목 없음')
			}
			return jobPostTitle || '제목 없음'
		}

		const mainTitle = setMainTitle()
		console.log('mainTitle:', mainTitle)

		const data = {
			jobPostTitle: jobPostTitle,
			jobPostBrief: jobPostBrief,
			jobPostContractType: dataFromThirdPage?.contractType,
			isOverseas: dataFromThirdPage?.isOverseasContract,
			isDomestic: dataFromThirdPage?.isDomesticContract,
			domesticFormData: dataFromThirdPage?.domesticFormData,
			overseasFormData: dataFromThirdPage?.overseasFormData,
			selectedToursData: dataFromThirdPage?.selectedToursData,
			userName: authStatus?.user?.name || '',
			mainTitle: mainTitle,
		}

		return data
	}
	const dataForRender = setDataForRender()

	return (
		<div className={styles.previewModalContainer}>
			<div className={styles.XButtonContainer}>
				<XMarkIcon className={styles.XMark} onClick={onClose} />
			</div>
			<div className={styles.nameHeader}>
				<div className={styles.names}>
					<img src={'/images/postPreview.png'} className={styles.previewImage} />
					<span className={styles.name}>{dataForRender.userName} 선수</span>
				</div>
				<span className={styles.time}>16시간 전</span>
			</div>
			<div className={styles.mainHeader}>
				<div
					className={`${styles.mainTitle} ${!dataForRender.jobPostTitle || dataForRender.mainTitle === '제목 없음' ? styles.mainTitleEmpty : ''}`}>
					{dataForRender.mainTitle}
				</div>
			</div>
			<div className={styles.displayIconContainer}>{displayIconContent}</div>
		</div>
	)
}

export default PreviewModal
