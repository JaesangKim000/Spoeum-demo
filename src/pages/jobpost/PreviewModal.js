import React from 'react'
import styles from './PreviewModal.module.scss'
import { XMarkIcon } from '@heroicons/react/24/solid'

const PreviewModal = ({ isOpen, onClose, writtenData }) => {
	if (!isOpen) return null

	const setDataForRender = () => {
		const { jobPostTitle, jobPostBrief } = writtenData

		const dataFromThirdPage = sessionStorage.getItem('jobPostThirdPageData')

		const data = {
			jobPostTitle: jobPostTitle,
			jobPostBrief: jobPostBrief,
			jobPostContractType: dataFromThirdPage.jobPostContractType,
			isOverseas: dataFromThirdPage.isOverseasContract,
			isDomestic: dataFromThirdPage.isDomesticContract,
			domesticFormData: dataFromThirdPage?.domesticFormData,
			overseasFormData: dataFromThirdPage?.overseasFormData,
			selectedToursData: dataFromThirdPage?.selectedToursData,
		}

		return data
	}

	return (
		<div className={styles.previewModalContainer}>
			<div className={styles.XButtonContainer}>
				<XMarkIcon className={styles.XMark} onClick={onClose} />
			</div>
		</div>
	)
}

export default PreviewModal
