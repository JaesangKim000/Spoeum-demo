import React from 'react'
import styles from './PostManageEdit.module.scss'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import PreviewModal from '../../components/postItem/PreviewModal'
import axios from 'axios'

const PostManageEdit = () => {
	const [itemData, setItemData] = useState(null)
	const [itemTitle, setItemTitle] = useState('')
	const [timePassed, setTimePassed] = useState(null)
	const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false)
	const modalRef = useRef(null)
	const [isDragging, setIsDragging] = useState(false)
	const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
	const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
	const [hasBeenDragged, setHasBeenDragged] = useState(false)
	const navigate = useNavigate()
	const [jobPostTitle, setJobPostTitle] = useState('')
	const [jobPostBrief, setJobPostBrief] = useState('')
	const [isNextButtonAvailable, setIsNextButtonAvailable] = useState(false)
	const [jobPostTitleLength, setJobPostTitleLength] = useState(0)
	const [jobPostBriefLength, setJobPostBriefLength] = useState(0)
	const [initialJobPostTitle, setInitialJobPostTitle] = useState('')
	const [initialJobPostBrief, setInitialJobPostBrief] = useState('')
	const [isSuccessMessageOpen, setIsSuccessMessageOpen] = useState(false)

	const handleMouseDown = (e) => {
		if (modalRef.current) {
			const rect = modalRef.current.getBoundingClientRect()
			setDragOffset({
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
			})
			setIsDragging(true)
		}
	}

	const handleMouseMove = (e) => {
		if (isDragging && modalRef.current) {
			const newX = e.clientX - dragOffset.x
			const newY = e.clientY - dragOffset.y

			// 화면 경계 체크
			const maxX = window.innerWidth - modalRef.current.offsetWidth
			const maxY = window.innerHeight - modalRef.current.offsetHeight

			const clampedX = Math.max(0, Math.min(newX, maxX))
			const clampedY = Math.max(0, Math.min(newY, maxY))

			modalRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`

			// 위치 업데이트
			setModalPosition({ x: clampedX, y: clampedY })
			setHasBeenDragged(true)
		}
	}

	const handleMouseUp = () => {
		setIsDragging(false)
	}

	useEffect(() => {
		if (isDragging) {
			document.addEventListener('mousemove', handleMouseMove)
			document.addEventListener('mouseup', handleMouseUp)
			return () => {
				document.removeEventListener('mousemove', handleMouseMove)
				document.removeEventListener('mouseup', handleMouseUp)
			}
		}
	}, [isDragging, dragOffset])

	// 모달이 열릴 때 위치 설정
	useEffect(() => {
		if (isPreviewModalOpen && modalRef.current) {
			let targetX, targetY

			if (hasBeenDragged) {
				// 이전에 드래그한 위치가 있으면 그 위치 사용
				targetX = modalPosition.x
				targetY = modalPosition.y
			} else {
				// 처음 열리는 경우 화면 중앙에 위치
				const modalWidth = 360
				const modalHeight = 640
				targetX = (window.innerWidth - modalWidth) / 2
				targetY = (window.innerHeight - modalHeight) / 2
			}

			modalRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
		}
	}, [isPreviewModalOpen, hasBeenDragged, modalPosition])

	// 컴포넌트가 언마운트될 때 모달 위치 초기화
	useEffect(() => {
		return () => {
			setHasBeenDragged(false)
			setModalPosition({ x: 0, y: 0 })
		}
	}, [])

	useEffect(() => {
		const editPostItem = JSON.parse(sessionStorage.getItem('editPostItem'))
		const timePassed = sessionStorage.getItem('timePassed')
		console.log('editPostItem:', editPostItem)
		setItemData(editPostItem)
		setTimePassed(timePassed)
	}, [])

	useEffect(() => {
		const defineItemTitle = () => {
			console.log('itemData', itemData)
			let title = ''
			if (itemData?.contractType === 'single') {
				title = '[단기계약] ' + itemData?.subject
			} else if (itemData?.contractType === 'long_term') {
				title = '[장기계약] ' + itemData?.subject
			} else if (itemData?.contractType === 'year_first_half') {
				title = '[기간계약(상반기)] ' + itemData?.subject
			} else if (itemData?.contractType === 'year_second_half') {
				title = '[기간계약(하반기)] ' + itemData?.subject
			} else if (itemData?.contractType === 'both') {
				title = '[기간계약(상반기/하반기)] ' + itemData?.subject
			}
			setItemTitle(title)
			console.log('title', title)
		}
		defineItemTitle()
	}, [itemData])

	useEffect(() => {
		setInitialJobPostTitle(itemData?.subject)
		setInitialJobPostBrief(itemData?.content)
		setJobPostTitle(itemData?.subject)
		setJobPostBrief(itemData?.content)
		setJobPostTitleLength(itemData?.subject?.length)
		setJobPostBriefLength(itemData?.content?.length)
	}, [itemData])

	useEffect(() => {
		if (jobPostTitle === initialJobPostTitle && jobPostBrief === initialJobPostBrief) {
			setIsNextButtonAvailable(false)
		} else {
			setIsNextButtonAvailable(true)
		}
	}, [jobPostTitle, jobPostBrief])

	const onSubmit = async () => {
		console.log('onSubmit')
		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
		console.log('API_ENDPOINT: ', API_ENDPOINT)
		try {
			const response = await axios.patch(
				`${API_ENDPOINT}/job-post/${itemData?.id}`,
				{
					postSubject: jobPostTitle,
					postContent: jobPostBrief,
				},
				{
					headers: {
						Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
					},
				},
			)
			console.log('response: ', response)
			if (response.status >= 200 && response.status < 300) {
				// alert('공고 수정이 완료되었어요!')
				sessionStorage.removeItem('editPostItem')
				sessionStorage.removeItem('timePassed')
				setIsSuccessMessageOpen(true)
				setTimeout(() => {
					setIsSuccessMessageOpen(false)
					navigate(-1)
				}, 2000)
			} else {
				alert('공고 수정에 실패했습니다.')
			}
		} catch (error) {
			console.error('Error submitting job post:', error)
		}
	}

	const formatNumber = (num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	const renderDisplayIcon = () => {
		const isTerm = itemData?.termContract !== null
		const isDomestic = itemData?.domesticContract !== null
		const isOverseas = itemData?.overseasContract !== null

		if (itemData?.contractType === 'single') {
			return (
				<>
					<span className={styles.displayIcon}>단기계약</span>
					{isDomestic && (
						<span className={styles.displayIcon}>
							{itemData?.domesticContract?.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{itemData?.overseasContract?.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{isDomestic && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData?.domesticContract?.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData?.domesticContract?.weeklySalaryCutFail)}원
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData?.overseasContract?.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData?.overseasContract?.weeklySalaryCutFail)}원
						</span>
					)}
				</>
			)
		} else if (itemData?.contractType === 'long_term') {
			return (
				<>
					<span className={styles.displayIcon}>장기계약</span>
					{isDomestic && (
						<span className={styles.displayIcon}>
							{itemData?.domesticContract?.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{itemData?.overseasContract?.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{isDomestic && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData?.domesticContract?.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData?.domesticContract?.weeklySalaryCutFail)}원
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData?.overseasContract?.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData?.overseasContract?.weeklySalaryCutFail)}원
						</span>
					)}
				</>
			)
		} else if (itemData?.contractType === 'year_first_half') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (상반기)</span>
					<span className={styles.displayIcon}>
						{itemData?.termContract?.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData?.termContract?.salaryAmountForPeriod)}원
					</span>
				</>
			)
		} else if (itemData?.contractType === 'year_second_half') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (하반기)</span>
					<span className={styles.displayIcon}>
						{itemData?.termContract?.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData?.termContract?.salaryAmountForPeriod)}원
					</span>
				</>
			)
		} else if (itemData?.contractType === 'both') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (상반기/하반기)</span>
					<span className={styles.displayIcon}>
						{itemData?.termContract?.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData?.termContract?.salaryAmountForPeriod)}원
					</span>
				</>
			)
		}
	}

	return (
		<div className={styles.jobPostFourthPageContainer}>
			{isSuccessMessageOpen && (
				<div className={styles.successMessage}>
					<span>공고가 등록이 완료되었어요!</span>
				</div>
			)}
			<div
				className={styles.backButton}
				onClick={() => {
					sessionStorage.removeItem('editPostItem')
					sessionStorage.removeItem('timePassed')
					navigate(-1)
				}}>
				<ArrowLeftIcon className={styles.backButtonIcon} />
				<span className={styles.backButtonText}>뒤로</span>
			</div>
			<div className={styles.jobPostFourthPageHeader}>
				<div className={styles.title}>공고 수정</div>
				<button
					className={styles.preview}
					onClick={(e) => {
						e.stopPropagation()
						if (isPreviewModalOpen) {
							setIsPreviewModalOpen(false)
						} else {
							setIsPreviewModalOpen(true)
						}
					}}>
					미리보기
				</button>
			</div>
			<div className={styles.jobPostDisplayContainer}>
				<div className={styles.jobPostDisplayTitle}>{itemTitle}</div>
				<div className={styles.jobPostDisplayIconContainer}>{renderDisplayIcon()}</div>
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
					{/* {isSuccessMessageOpen && (
						<div className={styles.successMessage}>
							<span>공고가 등록이 완료되었어요!</span>
						</div>
					)} */}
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
					<div className={styles.jobPostBriefLength}>
						<span className={styles.jobPostBriefLengthNumber}>
							{jobPostBriefLength}
						</span>{' '}
						/ 500
					</div>
				</div>
			</form>
			<div className={styles.whatsNext}>
				<div className={styles.buttons}>
					<button
						className={`${styles.nextButton} ${
							isNextButtonAvailable ? '' : styles.nextButtonDisabled
						}`}
						onClick={() => {
							onSubmit()
						}}>
						완료
					</button>
				</div>
			</div>
			{isPreviewModalOpen && (
				<div
					ref={modalRef}
					style={{
						position: 'fixed',
						top: 0,
						left: 0,
						zIndex: 1000,
						cursor: 'default',
					}}
					onClick={(e) => e.stopPropagation()}
					onMouseDown={handleMouseDown}>
					<PreviewModal
						isOpen={isPreviewModalOpen}
						onClose={() => setIsPreviewModalOpen(false)}
						writtenData={{
							jobPostTitle: jobPostTitle,
							jobPostBrief: jobPostBrief,
						}}
						data={itemData}
						timePassed={timePassed}
					/>
				</div>
			)}
		</div>
	)
}

export default PostManageEdit
