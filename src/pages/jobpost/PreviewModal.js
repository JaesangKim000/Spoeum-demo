import React from 'react'
import styles from './PreviewModal.module.scss'
import { XMarkIcon } from '@heroicons/react/24/solid'
import { useAuthStatus } from '../../utils'
import axios from 'axios'

const PreviewModal = ({ isOpen, onClose, writtenData }) => {
	const [authStatus] = useAuthStatus()
	console.log(authStatus)
	if (!isOpen) return null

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
				<div className={styles.mainTitle}>{dataForRender.mainTitle}</div>
			</div>
		</div>
	)
}

export default PreviewModal
