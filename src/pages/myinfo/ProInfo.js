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
import { useNavigate } from 'react-router-dom'

export const ProInfo = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const navigate = useNavigate()
	const [proData, setProData] = useState(null)
	const token = JSON.parse(localStorage.getItem('token'))
	const [emailCheckResult, setEmailCheckResult] = useState(null)
	const methods = useForm({ mode: 'onChange', reValidateMode: 'onChange' })

	const handleWrap = (original) => {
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
		// Add other mappings as needed
	}

	const requiredFields = ProInfos.filter(
		(info) => ValidationMap[info.validationType]?.required,
	).map((info) => info.name)

	const toFormValues = (userTourPro) =>
		ProInfos.reduce((acc, info) => {
			const key = fieldKeyMap[info.name]
			acc[key] = userTourPro?.[info.name]
			return acc
		}, {})

	const onSave = async (data) => {
		//이 데이터가 뭐지? onSave가 실행된다면 콘솔에 찍히겠군
		console.log('제출된 데이터:', data)
		//sessionStorage.setItem('SignupFirstData', JSON.stringify(data))
		// ✅ 서버값을 폼에 주입 + 즉시 검증
		const initialValues = await toFormValues(data)
		methods.reset(initialValues, { keepDirty: false })
		console.log('initialValues:', initialValues)
		const okay = await methods.trigger(requiredFields)
		if (okay) {
			try {
			} catch (err) {
				console.error(err)
			}
		}
		navigate(-1)
	}

	//Todo
	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const response = await axios.get(`${API_ENDPOINT}/users/tour-pro-info`, {
					headers: { Authorization: `Bearer ${token}` },
				})
				console.log('response:', response)
				await handleWrap(response.data)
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
				<form
					noValidate
					onSubmit={methods.handleSubmit(onSave, (errs) => {
						console.log('submit invalid', errs)
					})}>
					{' '}
					<div className={styles.inputBox}>
						{ProInfos.map((info) => {
							const Component = info.component || BasicField
							methods.setValue(
								info.name,
								proData?.user_tour_pro?.[fieldKeyMap[info.name]],
							)
							return (
								methods.register && (
									<Component
										name={info.name}
										{...info}
										control={methods.control} // ← SelectField가 받을 control
										validation={ValidationMap[info.validationType]}
										emailCheckResult={emailCheckResult}
										setEmailCheckResult={setEmailCheckResult}
										value={
											proData?.user_tour_pro?.[fieldKeyMap[info.name]] ?? ''
										} //이렇게 value로 전달하는거 말고 다른걸 할 수 있지 않을까? register로 FormState에 저장한다던지
										width="520px"
									/>
								)
							)
						})}
					</div>
					<button
						className={styles.nextButton}
						type="submit"
						style={{
							backgroundColor: methods.formState.isValid ? '#1b1b1b' : '#e4e4e4',
						}}
						disabled={!methods.formState.isValid}>
						저장
					</button>
				</form>
			</FormProvider>
		</div>
	)
}
