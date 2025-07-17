import React, { useState, useEffect } from 'react'
import styles from './JobPostFourthPageView.module.scss'
import PreviewModal from './PreviewModal'
import { useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../utils'

const JobPostFourthPageView = () => {
	const navigate = useNavigate()
	const [authStatus] = useAuthStatus()
	const [jobPostBriefLength, setJobPostBriefLength] = useState(0)
	const [jobPostTitleLength, setJobPostTitleLength] = useState(0)
	const [jobPostTitle, setJobPostTitle] = useState('')
	const [jobPostBrief, setJobPostBrief] = useState('')
	const [isNextButtonAvailable, setIsNextButtonAvailable] = useState(false)
	const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false)

	useEffect(() => {
		if (jobPostTitleLength > 0 && jobPostBriefLength > 0) {
			setIsNextButtonAvailable(true)
		} else {
			setIsNextButtonAvailable(false)
		}
	}, [jobPostTitleLength, jobPostBriefLength])

	const onSubmit = () => {
		const dataFromThirdPageString = sessionStorage.getItem('ThirdPageData')
		const dataFromThirdPage = dataFromThirdPageString ? JSON.parse(dataFromThirdPageString) : {}
		console.log('dataFromThirdPage:', dataFromThirdPage)
		console.log('dataFromThirdPage.contractType:', dataFromThirdPage.contractType)
		// 데이터 처리 로직
		console.log('제출된 데이터:', { jobPostTitle, jobPostBrief })
		// 다음 페이지로 이동
		console.log('4차 authStatus:', authStatus)

		const userId = authStatus.user.id

		const contractType =
			dataFromThirdPage.jobPostContractType === 'short-contract'
				? 'single'
				: dataFromThirdPage.jobPostContractType === 'long-contract'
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
			contractEndDate = new Date(dataFromThirdPage.selectedYear + '-06-30')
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

		const dataForSendingServer = {
			userId: userId,
			postSubject: jobPostTitle,
			postContent: jobPostBrief,
			contractType: contractType,
			contractStartedAt: contractStartDate,
			contractEndedAt: contractEndDate,
			tourIds: dataFromThirdPage.selectedToursData,
		}

		console.log('dataForSendingServer:', dataForSendingServer)
	}
	return (
		<div className={styles.jobPostFourthPageContainer}>
			<div className={styles.jobPostFourthPageHeader}>
				<div className={styles.title}>공고 작성</div>
				<button className={styles.preview} onClick={() => setIsPreviewModalOpen(true)}>
					미리보기
				</button>
			</div>
			<div className={styles.progressBar}></div>
			<form className={styles.writeJobPostForm}>
				<div className={styles.writeJobPostFormTitle}>공고제목 및 소개를 입력해주세요</div>
				<div className={styles.writeJobPostFormContainer}>
					<div className={styles.writeJobTitle}>공고제목</div>
					<input
						type="text"
						name="jobPostTitle"
						className={styles.writeJobTitleInput}
						placeholder="예시 : KPGA 춘천오픈 5월 단기 캐디 모집"
						maxLength={40}
						autoComplete="off"
						value={jobPostTitle}
						onChange={(e) => {
							setJobPostTitle(e.target.value)
							setJobPostTitleLength(e.target.value.length)
							console.log('jobPostTitleLength:', jobPostTitleLength)
						}}
						onKeyDown={(e) => {
							if (e.key === 'Enter') {
								e.preventDefault()
							}
						}}
					/>
					<div className={styles.writeJobLabel}>간략소개</div>
					<textarea
						name="jobPostBrief"
						className={styles.writeJobBriefInput}
						placeholder="예 : 책임감 있고 프로 정신 투철한 캐디 구합니다. 거리 측정 능숙자 우대. 경력자 환영 (500자 이내)"
						maxLength={500}
						autoComplete="off"
						value={jobPostBrief}
						onChange={(e) => {
							setJobPostBrief(e.target.value)
							setJobPostBriefLength(e.target.value.length)
						}}
					/>
					<div className={styles.jobPostBriefLength}>{jobPostBriefLength} / 500</div>
				</div>
			</form>
			<div className={styles.whatsNext}>
				<div className={styles.buttons}>
					<button className={styles.prevButton} onClick={() => navigate(-1)}>
						이전
					</button>
					<button
						className={`${styles.nextButton} ${
							isNextButtonAvailable ? '' : styles.nextButtonDisabled
						}`}
						onClick={() => {
							onSubmit()
						}}>
						다음
					</button>
				</div>
			</div>
			<PreviewModal
				isOpen={isPreviewModalOpen}
				onClose={() => setIsPreviewModalOpen(false)}
				writtenData={{
					jobPostTitle,
					jobPostBrief,
				}}
			/>
		</div>
	)
}

export default JobPostFourthPageView
