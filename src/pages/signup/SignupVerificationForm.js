import React from 'react'
import styles from './SignupVerificationForm.module.scss'
import SelfVerification from './components/SelfVerification/SelfVerification'
import { useState } from 'react'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import MembershipNumber from './components/MembershipNumber/MembershipNumber'
import RegisterNoticeModal from './components/modal/RegisterNoticeModal'
// import { certificationNice } from '../../../../utils/niceApi'
import { certificationNice } from '../../utils'
import { useForm, Controller } from 'react-hook-form'
import { useCallback, useEffect } from 'react'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
const returnURL = 'http://localhost:3000/certify/complete'

const SignupVerificationForm = () => {
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [isModalOpened, setIsModalOpened] = useState(false)

	const {
		control,
		handleSubmit,
		register,
		watch,
		trigger,
		setValue,
		formState: { errors, isValid },
	} = useForm({
		mode: 'onSubmit', // 유효성 검사를 할 곳이 회원번호 5-6자리 보다 적게 입력하는 경우 말고 없음
		defaultValues: {
			association: 'KLPGA',
			memberNumber: '',
			name: '',
			phoneNumber: '',
		},
	})

	const onSubmitFinalData = (data) => {
		console.log('Final Form Data :', data)
	}

	const handleVerificationSuccess = useCallback(
		(info) => {
			setValue('name', info.name)
			setValue('phoneNumber', info.phoneNumber)
		},
		[setValue],
	)

	const association = watch('association')
	const memberNumberValue = watch('memberNumber')

	const toggleOption = [
		{ value: 'KLPGA', label: 'KLPGA(여자)' },
		{ value: 'KPGA', label: 'KPGA(남자)' },
	]

	return (
		<div className={styles.container}>
			<form className={styles.mainForm} onSubmit={handleSubmit(onSubmitFinalData)}>
				<div className={styles.title}>투어프로 회원가입</div>
				<ToggleButtonGroupController
					control={control}
					name="association"
					toggleFieldLabel="소속협회"
					toggleOption={toggleOption}></ToggleButtonGroupController>
				<SelfVerification
					verifiedStatus={verifiedStatus}
					changeVerifiedStatus={setVerifiedStatus}
					onVerificationSuccess={handleVerificationSuccess}
					certification={() => certificationNice(returnURL)}></SelfVerification>
				<MembershipNumber
					verifiedStatus={verifiedStatus}
					association={association}
					memberNumberValue={memberNumberValue}
					changeIsModalOpened={setIsModalOpened}
					register={register('memberNumber', {
						pattern: {
							value: /^[0-9]+$/,
							message: '회원번호는 숫자만 입력 가능합니다.',
						},
						required: '회원번호는 필수입니다.',
						minLength: {
							value: association === 'KLPGA' ? 5 : 6,
							message: `회원번호는 ${association === 'KLPGA' ? '5자리' : '6자리'}여야 합니다.`,
						},
						maxLength: {
							value: association === 'KLPGA' ? 5 : 6,
							message: `회원번호는 ${association === 'KLPGA' ? '5자리' : '6자리'}여야 합니다.`,
						},
					})}
					isValid={isValid}
					errors={errors}
					trigger={trigger}></MembershipNumber>
				{/* MembershipNumber 내부에 제출 버튼이 있으므로 여기에는 따로 버튼을 두지 않습니다. */}
			</form>
			<RegisterNoticeModal
				isOpen={isModalOpened}
				changeIsModalOpened={setIsModalOpened}></RegisterNoticeModal>
			<div>
				{/*nice 서버에 submit할 form*/}
				<form
					name="form"
					id="form"
					action="https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb">
					<input type="hidden" id="m" name="m" value="service" />
					<input type="hidden" id="token_version_id" name="token_version_id" value="" />
					<input type="hidden" id="enc_data" name="enc_data" />
					<input type="hidden" id="integrity_value" name="integrity_value" />
					<input type="hidden" name="ReturnURL" value="" />
				</form>
			</div>
		</div>
	)
}

export default SignupVerificationForm
