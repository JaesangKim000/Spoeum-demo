import React from 'react'
import styles from './Onboarding2.module.scss'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useForm, Controller } from 'react-hook-form'
import SimpleInputController from '../../components/simpleInput/SimpleInputController'

const Onboarding2 = () => {
	const {
		control,
		handleSubmit,
		register,
		watch,
		getValues,
		formState: { errors, isValid },
	} = useForm({ mode: 'onSubmit', defaultValues: { applyTax: 'before', payPeriod: 'week' } })

	const isDomestic = watch('isDomestic')
	const applyTax = watch('applyTax')
	const payPeriod = watch('payPeriod')

	const isDomesticOption = [
		{ label: '국내', value: true },
		{ label: '해외', value: 'false' },
	]

	const applyTaxOption = [
		{ label: '세전', value: 'before' },
		{ label: '세후', value: 'after' },
	]

	const payPeriodOption = [
		{ label: '주급', value: 'week' },
		{ label: '일시불제(기간계약)', value: 'single' },
	]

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
			</div>
		</div>
	)
}

export default Onboarding2
