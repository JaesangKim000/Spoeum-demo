import React from 'react'
import styles from './JobPostThirdPageView.module.scss'
import { useState } from 'react'

const JobPostThirdPageView = () => {
	return (
		<div className={styles.jobPostThirdPageContainer}>
			<div className={styles.title}>공고 작성</div>
			<div className={styles.progressBar}></div>
			<div className={styles.tourInformationDisplayWrapper}>
				<span className={styles.tourInformationDisplayWrapperTitle}>
					계약 기간 및 대회정보를 확인해주세요
				</span>
				<div className={styles.tourInformationContainer}></div>
			</div>
		</div>
	)
}
export default JobPostThirdPageView
