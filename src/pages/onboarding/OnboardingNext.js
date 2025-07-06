import React from 'react'
import styles from './OnboardingNext.module.scss'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useForm, Controller } from 'react-hook-form'
import SimpleInputController from '../../components/simpleInput/SimpleInputController'
import Overseas from './Components/Overseas'
import { useState, useEffect } from 'react'
import IncentiveModal from './IncentiveModal'
import { useLocation, useNavigate } from 'react-router-dom'

const OnboardingNext = () => {
	const navigate = useNavigate()
	const location = useLocation()
	const { selectedTourIds } = location.state

	useEffect(() => {
		if (location.state) {
			console.log('이전 페이지에서 전달받은 state:', location.state)
		} else {
			console.log('이 페이지로 직접 접근했거나, state가 전달되지 않았습니다.')
		}
	}, [location.state])

	const {
		control,
		handleSubmit,
		register,
		watch,
		getValues,
		setValue,
		formState: { errors, isValid },
	} = useForm({
		mode: 'onChange', // 실시간 유효성 검사를 위해 'onChange' 모드 사용을 권장합니다.
		defaultValues: {
			preferWhere: 'local',
			local: {
				applyTax: '',
				payPeriod: '',
				cutPass: '',
				cutOut: '',
				incentiveOption: '',
				incentiveSettings: [],
				sponsorCap: true,
				jejudo: true,
				jejudoMoney: '',
			},
			global: {
				applyTax: '',
				payPeriod: '',
				cutPass: '',
				cutOut: '',
				incentiveOption: '',
				incentiveSettings: [],
				sponsorCap: true,
				overseasSupport: {
					airplane: false,
					accomodation: false,
					food: false,
					insurance: false,
					etc: { isEtc: false, value: '' },
				},
			},
		},
	})

	const preferWhere = watch('preferWhere')
	const localData = watch('local')
	const globalData = watch('global')

	const activeData = preferWhere === 'local' ? localData : globalData

	const jejudo = watch('local.jejudo')
	const jejudoMoney = watch('local.jejudoMoney')

	const overseasSupport = watch('global.overseasSupport')

	const [isLocalValid, setIsLocalValid] = useState(false)
	const [isGlobalValid, setIsGlobalValid] = useState(false)

	useEffect(() => {
		if (preferWhere === 'local') {
			setIsLocalValid(isValid)
		}
	}, [isValid, preferWhere])

	useEffect(() => {
		if (preferWhere === 'global') {
			setIsGlobalValid(isValid)
		}
	}, [isValid, preferWhere])

	const preferWhereOption = [
		{ label: '국내', value: 'local' },
		{ label: '해외', value: 'global' },
	]

	const applyTaxOption = [
		{ label: '세전', value: 'before' },
		{ label: '세후', value: 'after' },
	]

	const payPeriodOption = [
		{ label: '주급', value: 'week' },
		{ label: '일시불제(기간계약)', value: 'single' },
	]

	const jejudoOption = [
		{ label: '지원', value: true },
		{ label: '미지원', value: false },
	]

	const sponsorCapOption = [
		{ label: '착용', value: true },
		{ label: '미착용', value: false },
	]

	const [isModalOpen, setIsModalOpen] = useState(false)

	const handleModalOpen = () => {
		setIsModalOpen(true)
	}

	const handleReturn = () => {
		setIsModalOpen(false)
	}

	const handleFinishSubmit = (option, settingsData) => {
		setValue(`${preferWhere}.incentiveOption`, option)
		setValue(`${preferWhere}.incentiveSettings`, settingsData, { shouldValidate: true })
		setIsModalOpen(false)
	}

	const onSubmit = (data) => {
		const transformedData = { ...data }

		// 1. local.cutPass 변환
		if (transformedData.local && transformedData.local.cutPass) {
			transformedData.local.cutPass = Number(
				String(transformedData.local.cutPass).replace(/[^0-9]/g, ''),
			)
		}

		// 2. local.cutOut 변환
		if (transformedData.local && transformedData.local.cutOut) {
			transformedData.local.cutOut = Number(
				String(transformedData.local.cutOut).replace(/[^0-9]/g, ''),
			)
		}

		// 3. local.jejudoMoney 변환
		if (transformedData.local && transformedData.local.jejudoMoney) {
			transformedData.local.jejudoMoney = Number(
				String(transformedData.local.jejudoMoney).replace(/[^0-9]/g, ''),
			)
		}

		// 4. global.cutPass 변환
		if (transformedData.global && transformedData.global.cutPass) {
			transformedData.global.cutPass = Number(
				String(transformedData.global.cutPass).replace(/[^0-9]/g, ''),
			)
		}
		// 5. global.cutOut 변환
		if (transformedData.global && transformedData.global.cutOut) {
			transformedData.global.cutOut = Number(
				String(transformedData.global.cutOut).replace(/[^0-9]/g, ''),
			)
		}

		console.log('제출할 최종 데이터 (변환 후):', transformedData)
	}

	const isOverallFormValid = isLocalValid || isGlobalValid

	const formatNumberWithCommas = (value) => {
		if (value === null || value === undefined || value === '') return ''
		// 숫자가 아닌 문자를 모두 제거하여 순수 숫자 문자열만 남깁니다.
		const numericValue = String(value).replace(/[^0-9]/g, '')
		if (numericValue === '') return ''

		// 숫자로 변환 후, 한국 로케일 기준으로 천 단위 쉼표 추가
		return new Intl.NumberFormat('ko-KR').format(Number(numericValue))
	}

	const handlePriceInputChange = (event, rkHookFormOnChange) => {
		const inputValue = event.target.value // 사용자가 input에 입력한 원본 값

		// 숫자만 허용하도록 입력 값 정제 (숫자가 아닌 문자 제거)
		const sanitizedValue = inputValue.replace(/[^0-9]/g, '')

		//  정제된 값에 천 원 단위 쉼표 포맷팅 적용
		const formattedValue = formatNumberWithCommas(sanitizedValue)

		//  react-hook-form의 field.onChange를 호출하여 폼 상태 업데이트
		//      이때, UI에 표시될 포맷팅된 값을 넘겨줍니다.
		rkHookFormOnChange(formattedValue)
	}

	return (
		<div className={styles.container}>
			<div className={styles.mainForm}>
				<div className={styles.contractType}>선호하는 계약 정보를 입력해주세요</div>
				<div className={styles.chooseIsDomestic}>
					<ToggleButtonGroupController
						control={control}
						name="preferWhere"
						label=""
						toggleOption={preferWhereOption}
						styleMode={styles}
						rules={{ required: '선호하는 계약 종류를 선택해주세요.' }}
					/>
				</div>
				{preferWhere === 'local' && (
					<>
						<div className={styles.applyTax}>
							<ToggleButtonGroupController
								control={control}
								name="local.applyTax"
								toggleFieldLabel="임금 세금 포함 여부"
								toggleOption={applyTaxOption}
								rules={{ required: '임금 세금포함여부 골라주세요' }}
							/>
						</div>
						<div className={styles.payPeriod}>
							<ToggleButtonGroupController
								control={control}
								name="local.payPeriod"
								toggleFieldLabel="임금 지급 주기"
								toggleOption={payPeriodOption}
								rules={{ required: '임금 지급 주기 골라주세요' }}
							/>
						</div>
						<div className={styles.cutPass}>
							<SimpleInputController
								control={control}
								name="local.cutPass"
								rules={{ required: '컷 통과 금액을 입력해주세요' }}
								inputLabel="컷통과"
								inputPlaceholder="컷 통과시 지급할 금액을 입력해주세요"
								onChange={handlePriceInputChange}
							/>
						</div>
						<div className={styles.cutOut}>
							<SimpleInputController
								control={control}
								name="local.cutOut"
								rules={{ required: '컷 탈락 금액을 입력해주세요' }}
								inputLabel="컷탈락"
								inputPlaceholder="컷 탈락시 지급할 금액을 입력해주세요"
								onChange={handlePriceInputChange}
							/>
						</div>
						<div className={styles.incentive}>
							인센티브
							<button type="button" onClick={handleModalOpen}>
								입력하기
							</button>
						</div>
						<Controller
							name="local.incentiveSettings"
							control={control}
							rules={{
								validate: (value) =>
									value && value.length > 0
										? true
										: '인센티브 설정을 입력해주세요.',
							}}
							render={({ field }) => <input type="hidden" {...field} />}
						/>
						{activeData?.incentiveSettings &&
							activeData?.incentiveSettings.length > 0 && (
								<div className={styles.incentiveDisplaySection}>
									{activeData.incentiveSettings.map((setting) => {
										if (setting.percentage === null && setting.end === null)
											return null
										const displayRank =
											setting.id === 1
												? '우승 '
												: setting.start +
													(setting.end !== null
														? ` ~ ${setting.end} `
														: '~ ')
										const displayPercentage =
											setting.percentage !== null
												? `${setting.percentage}%`
												: '미입력'
										return (
											<div
												key={setting.id}
												className={styles.incentiveDisplayItem}>
												<span>{displayRank}</span>
												<span>: {displayPercentage}</span>
											</div>
										)
									})}
								</div>
							)}
						<div className={styles.sponsorCap}>
							<ToggleButtonGroupController
								control={control}
								name="local.sponsorCap"
								toggleFieldLabel="선수 스폰서 모자 착용"
								toggleOption={sponsorCapOption}
							/>
						</div>
						<div className={styles.jejudo}>
							<ToggleButtonGroupController
								control={control}
								name="local.jejudo"
								toggleFieldLabel="제주대회 출전 시"
								toggleOption={jejudoOption}
							/>
							<div className={`${jejudo ? styles.jejudoInput : styles.none}`}>
								<SimpleInputController
									control={control}
									name="local.jejudoMoney"
									isLabel={false}
									inputPlaceholder="제주대회 지원금액을 입력해주세요"
									onChange={handlePriceInputChange}
									rules={{
										validate: (value) => {
											if (jejudo) {
												return value && value.trim() !== ''
													? true
													: '제주대회 지원금액을 입력해주세요.'
											}
											return true
										},
									}}
								/>
							</div>
						</div>
					</>
				)}
				{preferWhere === 'global' && (
					<>
						<div className={styles.applyTax}>
							<ToggleButtonGroupController
								control={control}
								name="global.applyTax"
								toggleFieldLabel="임금 세금 포함 여부"
								toggleOption={applyTaxOption}
							/>
						</div>
						<div className={styles.payPeriod}>
							<ToggleButtonGroupController
								control={control}
								name="global.payPeriod"
								toggleFieldLabel="임금 지급 주기"
								toggleOption={payPeriodOption}
							/>
						</div>
						<div className={styles.cutPass}>
							<SimpleInputController
								control={control}
								name="global.cutPass"
								rules={{ required: '컷 통과 금액을 입력해주세요' }}
								inputLabel="컷통과"
								inputPlaceholder="컷 통과시 지급할 금액을 입력해주세요"
								onChange={handlePriceInputChange}
							/>
						</div>
						<div className={styles.cutOut}>
							<SimpleInputController
								control={control}
								name="global.cutOut"
								rules={{ required: '컷 탈락 금액을 입력해주세요' }}
								inputLabel="컷탈락"
								inputPlaceholder="컷 탈락시 지급할 금액을 입력해주세요"
								onChange={handlePriceInputChange}
							/>
						</div>
						<div className={styles.incentive}>
							인센티브
							<button type="button" onClick={handleModalOpen}>
								입력하기
							</button>
						</div>
						<Controller
							name="global.incentiveSettings"
							control={control}
							rules={{
								validate: (value) =>
									value && value.length > 0
										? true
										: '인센티브 설정을 입력해주세요.',
							}}
							render={({ field }) => <input type="hidden" {...field} />}
						/>
						{activeData?.incentiveSettings &&
							activeData.incentiveSettings.length > 0 && (
								<div className={styles.incentiveDisplaySection}>
									{activeData.incentiveSettings.map((setting) => {
										if (setting.percentage === null && setting.end === null)
											return null
										const displayRank =
											setting.id === 1
												? '우승 '
												: setting.start +
													(setting.end !== null
														? ` ~ ${setting.end} `
														: '~ ')
										const displayPercentage =
											setting.percentage !== null
												? `${setting.percentage}%`
												: '미입력'
										return (
											<div
												key={setting.id}
												className={styles.incentiveDisplayItem}>
												<span>{displayRank}</span>
												<span>: {displayPercentage}</span>
											</div>
										)
									})}
								</div>
							)}
						<div className={styles.sponsorCap}>
							<ToggleButtonGroupController
								control={control}
								name="global.sponsorCap" // 'global' 객체 내부의 고정된 이름
								toggleFieldLabel="선수 스폰서 모자 착용"
								toggleOption={sponsorCapOption}
							/>
						</div>
						<div className={styles.overseas}>
							<Controller
								name="global.overseasSupport"
								control={control}
								rules={{
									validate: (value) => {
										if (value && value.etc.isEtc) {
											return value.etc.value && value.etc.value.trim() !== ''
												? true
												: '기타 지원 항목 내용을 입력해주세요.'
										}
										return true
									},
								}}
								render={({ field }) => (
									<Overseas value={field.value} onChange={field.onChange} />
								)}
							/>
						</div>
					</>
				)}
				<div className={styles.nextSection}>
					<button
						className={styles.skip}
						type="button"
						onClick={() => navigate('/tour-pro/home')}>
						Skip
					</button>
					<div className={styles.beforeSuccess}>
						<button
							className={styles.before}
							type="button"
							onClick={() => navigate(-1)}>
							이전
						</button>
						<button
							className={styles.success}
							type="submit"
							disabled={!isOverallFormValid}
							onClick={handleSubmit(onSubmit)}>
							완료
						</button>
					</div>
				</div>
				<IncentiveModal
					isModalOpen={isModalOpen}
					onFinish={handleFinishSubmit}
					onReturn={handleReturn}
					initialSettings={activeData?.incentiveSettings}></IncentiveModal>
			</div>
		</div>
	)
}

export default OnboardingNext
