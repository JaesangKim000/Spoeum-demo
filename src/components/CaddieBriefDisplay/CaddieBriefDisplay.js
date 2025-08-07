import React from 'react'
import styles from './CaddieBriefDisplay.module.scss'
import { useState, useEffect } from 'react'

const CaddieBriefDisplay = ({ data }) => {
	const API_URL = process.env.REACT_APP_API_ENDPOINT
	const [caddieDetail, setCaddieDetail] = useState(null)
	const [caddieType, setCaddieType] = useState('')
	const [caddieCareer, setCaddieCareer] = useState('')
	const [caddieTeam, setCaddieTeam] = useState('')

	useEffect(() => {
		const fetchDetailCaddie = async () => {
			try {
				const response = await fetch(
					`${API_URL}/users/user/caddie/search/${data?.caddieName}`,
				)
				const responseData = await response.json()
				console.log('data : ', responseData)
				setCaddieDetail(responseData[0])
			} catch (error) {
				console.error('Error fetching caddie detail:', error)
			}
		}
		fetchDetailCaddie()
	}, [data])

	useEffect(() => {
		const setProfileDetailField = () => {
			console.log('caddieDetail : ', caddieDetail)
			let type = ''
			if (caddieDetail?.user_type === 'tourCaddie') {
				type = '투어'
			} else if (caddieDetail?.user_type === 'houseCaddie') {
				type = '하우스'
			}
			let career = ''
			if (caddieDetail?.user_tour_caddie?.career_level === 'NEWBIE') {
				career = '신입'
			} else if (caddieDetail?.user_tour_caddie?.career_level === 'ONE_TO_THREE') {
				career = '1~3년차'
			} else if (caddieDetail?.user_tour_caddie?.career_level === 'FOUR_TO_SIX') {
				career = '4~6년차'
			} else if (caddieDetail?.user_tour_caddie?.career_level === 'SEVEN_TO_TEN') {
				career = '7~10년차'
			} else if (caddieDetail?.user_tour_caddie?.career_level === 'OVER_TEN') {
				career = '10년이상'
			}
			let caddieTeam = ''
			if (caddieDetail?.user_tour_caddie?.caddie_team_name) {
				caddieTeam = caddieDetail?.user_tour_caddie?.caddie_team_name
			} else {
				caddieTeam = '-'
			}
			console.log('type : ', type)
			console.log('career : ', career)
			console.log('caddieTeam : ', caddieTeam)
			setCaddieType(type)
			setCaddieCareer(career)
			setCaddieTeam(caddieTeam)
		}
		setProfileDetailField()
	}, [caddieDetail])

	const profileDetail = `${caddieType} / ${data?.caddieName} / ${caddieCareer} / ${caddieTeam}`

	return (
		<div className={styles.caddieBriefDisplayContainer}>
			<div className={styles.profileDetail}>프로필 상세</div>
			<div className={styles.mainArea}>
				<div className={styles.profileImageArea}>
					<img src={'/images/caddieImage1.png'} alt="caddie profile" />
				</div>
				<div className={styles.profileDetailArea}>{profileDetail}</div>
			</div>
		</div>
	)
}

export default CaddieBriefDisplay
