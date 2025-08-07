import { Component, useEffect, useState } from 'react'
import styles from './ProInfo.module.scss'
import BackButton from '../../components/buttons/BackButton/BackButton'
import ProDisplay from '../../components/ProDisplay/ProDisplay'
import axios from 'axios'
import { SideOpenedField } from '../../components/fields/SideOpenedField/SideOpenedField'
import BasicField from '../signup/FirstSignup/components/BasicField/BasicField'
import { ProInfos } from './components/ProInfos'
import { FormProvider, useForm } from 'react-hook-form'
import ValidationMap from '../signup/FirstSignup/components/BasicField/ValidationMap'

export const ProInfo = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [proData, setProData] = useState(null)
	const token = JSON.parse(localStorage.getItem('token'))
	const [emailCheckResult, setEmailCheckResult] = useState(null)
	const methods = useForm()
	const handleSave = (original) => {
		// original 객체를 user_tour_pro라는 키로 감싸기
		const wrapped = { user_tour_pro: original }
		// wrapped 객체를 proData에 저장
		setProData(wrapped)
	}

	// Map info.name to actual proData.user_tour_pro property names
	const fieldKeyMap = {
		lastname: 'last_name',
		firstname: 'first_name',
		proCareer: 'career_level',
		mainSponsor: 'main_sponsor',
		agency: 'agency_name',
		businessLicense: 'business_license',
		cancelCount: 'cancel_count',
		tourType: 'tour_type',
		top10Count: 'top10_count',
		cutThroughRate: 'cut_through_rate',
		// Add other mappings as needed
	}

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const response = await axios.get(`${API_ENDPOINT}/users/tour-pro-info`, {
					headers: { Authorization: `Bearer ${token}` },
				})
				console.log('response:', response)
				await handleSave(response.data)
				console.log('proData:', proData)
			} catch (err) {
				console.error(err)
			}
		}
		fetchProfile()
	}, [])
	return (
		<div className={styles.proInfoWrapper}>
			<BackButton />
			<div className={styles.titleBox}>
				<div className={styles.proInfoTitle}>선수 정보</div>
				<div className={styles.explain}>영문명, 회원번호, 스폰서 등</div>
			</div>
			<div>
				<div>캐디가 제안할 때 보이는 내 프로필이에요</div>
				<ProDisplay pro={proData} alreadyOffer={true} />
			</div>
			<div className={styles.sideOpenBox}>
				<SideOpenedField
					position="top"
					label="소속협회"
					value={proData?.user_tour_pro.tour_type}
				/>
				<SideOpenedField
					label="회원번호"
					value={`TP-${proData?.user_tour_pro.full_membership_number}`}
				/>
				<SideOpenedField
					label="중도해지 횟수"
					value={`${proData?.user_tour_pro.cancel_count} 회`}
				/>
			</div>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit()}>
					<div className={styles.inputBox}>
						{ProInfos.map((info) => {
							const Component = info.component || BasicField
							return (
								methods.register && (
									<Component
										name={info.name}
										{...info}
										control={methods.control} // ← SelectField가 받을 control
										validation={ValidationMap[info.validationType]}
										emailCheckResult={emailCheckResult}
										setEmailCheckResult={setEmailCheckResult}
										value={proData?.user_tour_pro[fieldKeyMap[info.name]] ?? ''}
									/>
								)
							)
						})}
					</div>
				</form>
			</FormProvider>
		</div>
	)
}
