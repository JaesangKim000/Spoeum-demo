import React from 'react'
import styles from './SignupVerificationForm.module.scss'
import SelfVerification from './components/SelfVerification/SelfVerification'
import { useState } from 'react'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import MembershipNumber from './components/MembershipNumber/MembershipNumber'
import RegisterNoticeModal from './components/modal/RegisterNoticeModal'
// import { certificationNice } from '../../../../utils/niceApi'
import { certificationNice, userTypes } from '../../utils'
import { useForm, Controller } from 'react-hook-form'
import { useCallback, useEffect } from 'react'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
const returnURL = 'http://localhost:3000/certify/complete'

const SignupVerificationForm = () => {
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [isModalOpened, setIsModalOpened] = useState(false)
	const location = useLocation()
	const dataFromPrev = location.state
	const {
		control,
		handleSubmit,
		register,
		watch,
		trigger,
		setValue,
		formState: { errors, isValid },
		clearErrors,
	} = useForm({
		mode: 'onSubmit', // 유효성 검사를 할 곳이 회원번호 5-6자리 보다 적게 입력하는 경우 말고 없음
		defaultValues: {
			association: 'KLPGA',
			memberNumber: '',
			name: '',
			phoneNumber: '',
		},
	})

	const onSubmitFinalData = async (data) => {
		console.log('Final Form Data :', data)

		const phoneNumber = data.phoneNumber
		console.log(dataFromPrev.businessLicense)

		const cleanedPhoneNumber = phoneNumber.replace(/-/g, '')

		const finalSubmissionData = {
			name: data.name,
			firstName: dataFromPrev.firstname,
			lastName: dataFromPrev.lastname,
			email: dataFromPrev.email,
			password: dataFromPrev.password,
			phone: cleanedPhoneNumber,
			notification: dataFromPrev.message,
			point: 0,
			userType: 'tourPro',
			profileType: 'unknown',
			tourType: data.association,
			fullMembershipNumber: data.memberNumber,
			mainSponser: dataFromPrev.mainSponser?.label ?? '',
			agencyName: dataFromPrev.agency?.label ?? '',
			businessLicense: dataFromPrev.businessLicense ?? '',
		}
		console.log('최종데이터 : ', finalSubmissionData)

		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT // 예: 'https://api.example.com/users/register'

		try {
			const response = await axios.post(`${API_ENDPOINT}/users/player`, finalSubmissionData, {
				headers: {
					'Content-Type': 'application/json',
					// 'Authorization': `Bearer ${yourAuthToken}`, // 인증 토큰이 필요하다면 추가
				},
			})

			console.log('API 응답 성공:', response.data)
			alert('회원가입 성공!') // 사용자에게 성공 알림
			// 성공 후 다음 페이지로 이동 (예: 로그인 페이지 또는 성공 메시지 페이지)
			// navigate('/signup/success'); // 실제 경로로 변경
		} catch (error) {
			console.error('API 요청 실패:', error)
			// 에러 응답 확인 (서버에서 보낸 에러 메시지 등)
			if (error.response) {
				console.error('응답 데이터:', error.response.data)
				console.error('응답 상태:', error.response.status)
				console.error('응답 헤더:', error.response.headers)
				alert(`회원가입 실패: ${error.response.data.message || '알 수 없는 오류'}`) // 사용자에게 에러 메시지 표시
			} else if (error.request) {
				// 요청이 전송되었지만 응답을 받지 못함 (예: 네트워크 오류)
				console.error('응답을 받지 못했습니다:', error.request)
				alert('네트워크 오류: 서버에 연결할 수 없습니다.')
			} else {
				// 요청 설정 중 오류 발생
				console.error('요청 설정 오류:', error.message)
				alert('요청 처리 중 오류가 발생했습니다.')
			}
		}
		setIsModalOpened(false)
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
					register={register}
					isValid={isValid}
					errors={errors}
					trigger={trigger}
					clearErrors={clearErrors}
					setValue={setValue}></MembershipNumber>
				{/* MembershipNumber 내부에 제출 버튼이 있으므로 여기에는 따로 버튼을 두지 않습니다. */}
				<RegisterNoticeModal
					isOpen={isModalOpened}
					changeIsModalOpened={setIsModalOpened}></RegisterNoticeModal>
			</form>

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
