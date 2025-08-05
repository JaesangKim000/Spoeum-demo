import React from 'react'
import styles from './ProDisplay.module.scss'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
const ProDisplay = ({ pro, alreadyOffer = false }) => {
	const API_URL = process.env.REACT_APP_API_ENDPOINT
	const [isFavorite, setIsFavorite] = useState(false)
	const [firstText, setFirstText] = useState('')
	const [secondText, setSecondText] = useState('')
	const [displayIcon, setDisplayIcon] = useState(null)
	const navigate = useNavigate()
	useEffect(() => {
		console.log(pro)
		const defineFirstText = () => {
			let firstText = ''
			let careerText = ''
			if (pro?.user_tour_pro?.tour_type) {
				firstText = pro?.user_tour_pro?.tour_type + ' / '
			}
			if (pro?.user_tour_pro?.career_level === 'NEWBIE') {
				careerText = '신입'
			} else if (pro?.user_tour_pro?.career_level === 'ONE_TO_THREE') {
				careerText = '1~3년차'
			} else if (pro?.user_tour_pro?.career_level === 'FOUR_TO_SIX') {
				careerText = '4~6년차'
			} else if (pro?.user_tour_pro?.career_level === 'SEVEN_TO_TEN') {
				careerText = '7~10년차'
			} else if (pro?.user_tour_pro?.career_level === 'OVER_TEN') {
				careerText = '10년 이상'
			}
			firstText += careerText + ' / '
			if (pro?.name) {
				firstText += pro?.name
			}
			setFirstText(firstText)
		}
		defineFirstText()
	}, [pro])

	useEffect(() => {
		const defineSecondText = () => {
			let secondText = ''
			if (pro?.user_tour_pro?.agency_name) {
				secondText = pro?.user_tour_pro?.agency_name + ' / '
			} else {
				secondText = '무소속' + ' / '
			}
			if (pro?.user_tour_pro?.main_sponsor) {
				secondText += pro?.user_tour_pro?.main_sponsor
			} else {
				secondText += ' -'
			}
			setSecondText(secondText)
		}
		defineSecondText()
	}, [pro])

	const [jobPostCount, setJobPostCount] = useState(0)

	const fetchJobPostCount = async () => {
		try {
			const response = await axios.get(`${API_URL}/job-post/user/${pro?.id}`)
			console.log(response.data)
			console.log('공고 횟수', response.data.length)
			setJobPostCount(response.data.length)
		} catch (error) {
			console.log(error)
			setJobPostCount(0)
		}
	}

	useEffect(() => {
		if (pro?.id) {
			fetchJobPostCount()
		}
	}, [pro?.id])

	const renderDisplayIcon = () => {
		return (
			<>
				<div className={styles.displayIcon}>
					{pro?.user_tour_pro?.top10_count
						? `TOP10${pro?.user_tour_pro?.top10_count}회`
						: 'TOP10-회'}
				</div>
				<div className={styles.displayIcon}>
					{pro?.user_tour_pro?.cut_through_rate
						? `컷통과${pro?.user_tour_pro?.cut_through_rate}회`
						: '컷통과-회'}
				</div>
				{jobPostCount > 0 && (
					<div className={`${styles.displayIcon} ${styles.jobPostCount}`}>
						진행중인 공고 {jobPostCount}건
						<ChevronRightIcon className={styles.chevronIcon} />
					</div>
				)}
			</>
		)
	}

	useEffect(() => {
		setDisplayIcon(renderDisplayIcon())
	}, [pro, jobPostCount])

	return (
		<div className={styles.proDisplayContainer}>
			<div className={styles.firstLayer}>
				<div className={styles.firstLayerLeft}>
					<div className={styles.profileImageArea}>
						<img src={'/images/caddieImage1.png'} alt="pro profile" />
					</div>
					<div className={styles.firstLayerTextArea}>
						<div className={styles.firstLayerFirstText}>{firstText}</div>
						<div className={styles.firstLayerSecondText}>{secondText}</div>
					</div>
				</div>
				{!alreadyOffer && (
					<>
						{!isFavorite ? (
							<StarIconOutline
								className={`${styles.starIcon}`}
								onClick={(e) => {
									e.stopPropagation()
									setIsFavorite(!isFavorite)
								}}
							/>
						) : (
							<StarIconSolid
								className={` ${styles.isFavorite}`}
								onClick={(e) => {
									e.stopPropagation()
									setIsFavorite(!isFavorite)
								}}
							/>
						)}
					</>
				)}
			</div>
			<div className={styles.secondLayer}>
				<div className={styles.secondLayerLeft}>{displayIcon}</div>
				{!alreadyOffer && (
					<div
						className={styles.secondLayerRight}
						onClick={() => {
							sessionStorage.setItem('selectedProData', JSON.stringify(pro))
							navigate('/caddieView/offerCaddieDefaultPage')
						}}>
						제안하기
					</div>
				)}
			</div>
		</div>
	)
}

export default ProDisplay
