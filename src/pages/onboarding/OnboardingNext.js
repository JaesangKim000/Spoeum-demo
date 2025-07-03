import React from 'react'
import styles from './OnboardingNext.module.scss'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useForm, Controller } from 'react-hook-form'
import SimpleInputController from '../../components/simpleInput/SimpleInputController'
import Overseas from './Components/Overseas'
import { useState } from 'react'
import IncentiveModal from './IncentiveModal'

const OnboardingNext = () => {
	const {
		control,
		handleSubmit,
		register,
		watch,
		getValues,
		formState: { errors, isValid },
	} = useForm({
		mode: 'onSubmit',
		defaultValues: { applyTax: 'before', payPeriod: 'week', jejudo: true, sponsorCap: true },
	})

	const isDomestic = watch('isDomestic')
	const applyTax = watch('applyTax')
	const payPeriod = watch('payPeriod')
	const jejudo = watch('jejudo')

	const isDomesticOption = [
		{ label: '국내', value: true },
		{ label: '해외', value: false },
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

	const handleFinishSubmit = () => {}

	const handleReturn = () => {}

	return (
		<div className={styles.container}>
			<div className={styles.mainForm}>
				<div className={styles.contractType}>선호하는 계약 정보를 입력해주세요</div>
				<div className={styles.chooseIsDomestic}>
					<ToggleButtonGroupController
						control={control}
						name="isDomestic"
						label=""
						toggleOption={isDomesticOption}
						styleMode={styles}
					/>
				</div>
				<div className={styles.applyTax}>
					<ToggleButtonGroupController
						control={control}
						name="applyTax"
						toggleFieldLabel="임금 세금 포함 여부"
						toggleOption={applyTaxOption}></ToggleButtonGroupController>
				</div>
				<div className={styles.payPeriod}>
					<ToggleButtonGroupController
						control={control}
						name="payPeriod"
						toggleFieldLabel="임금 지급 주기"
						toggleOption={payPeriodOption}></ToggleButtonGroupController>
				</div>
				<div className={styles.cutPass}>
					<SimpleInputController
						control={control}
						name="cutPass"
						inputLabel="컷통과"
						inputPlaceholder="컷 통과시 지급할 금액을 입력해주세요"></SimpleInputController>
				</div>
				<div className={styles.cutOut}>
					<SimpleInputController
						control={control}
						name="cutOut"
						inputLabel="컷탈락"
						inputPlaceholder="컷 탈락시 지급할 금액을 입력해주세요"></SimpleInputController>
				</div>
				<div className={styles.incentive}>
					인센티브
					<button type="button" onClick={() => handleModalOpen()}>
						입력하기
					</button>
				</div>
				<div className={`${styles.jejudo} ${isDomestic ? '' : styles.none}`}>
					<ToggleButtonGroupController
						control={control}
						name="jejudo"
						toggleFieldLabel="제주대회 출전 시"
						toggleOption={jejudoOption}></ToggleButtonGroupController>
					<div className={`${jejudo ? styles.jejudoInput : styles.none}`}>
						<SimpleInputController
							control={control}
							name="jejudoMoney"
							isLabel={false}
							inputPlaceholder="제주대회 지원금액을 입력해주세요"></SimpleInputController>
					</div>
				</div>
				<div
					className={`${styles.overseas} ${isDomestic || isDomestic === undefined ? styles.none : ''}`}>
					<Overseas></Overseas>
				</div>
				<div className={styles.sponsorCap}>
					<ToggleButtonGroupController
						control={control}
						name="sponsorCap"
						toggleFieldLabel="선수 스폰서 모자 착용"
						toggleOption={sponsorCapOption}></ToggleButtonGroupController>
				</div>
				<IncentiveModal
					isModalOpen={isModalOpen}
					onFinish={handleFinishSubmit}
					onReturn={handleReturn}></IncentiveModal>
			</div>
		</div>
	)
}

export default OnboardingNext
