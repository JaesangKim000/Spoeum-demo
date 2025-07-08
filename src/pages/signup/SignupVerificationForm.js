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
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../utils'

import axios from 'axios'
const returnURL = 'http://localhost:3000/certify/complete'

const SignupVerificationForm = () => {
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [submitType, setSubmitType] = useState(0)
	const [isModalOpened, setIsModalOpened] = useState(false)
	const location = useLocation()
	const dataFromPrev = location.state
	const [niceVerifiedUserInfo, setNiceVerifiedUserInfo] = useState(null)
	const navigate = useNavigate()
	const [auth, onChangeAuth] = useAuthStatus()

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

	// const handleMessageFromPopup = useCallback(
	// 	(event) => {
	// 		// --- 보안상 중요: 메시지 출처(Origin) 확인 ---
	// 		// 개발 중에는 'http://localhost:3000' (당신의 프론트엔드 URL)
	// 		// 배포 시에는 'https://your-service-domain.com'과 같이 정확한 도메인을 명시해야 합니다.
	// 		// 현재 팝업에서 targetOrigin을 window.location.origin으로 보냈으므로,
	// 		// 부모 창의 origin과 팝업 창의 origin이 같다고 가정합니다.
	// 		// 만약 팝업이 다른 도메인에서 열렸다면, 그 도메인을 명시해야 합니다.
	// 		if (event.origin !== window.location.origin) {
	// 			// 메시지 보낸 곳의 도메인과 현재 도메인이 다른지 확인
	// 			console.warn('Unknown origin for message:', event.origin)
	// 			return // 신뢰할 수 없는 출처의 메시지는 무시
	// 		}

	// 		// 팝업에서 보낸 메시지의 'type'을 확인하여 Nice 인증 결과 메시지인지 판단합니다.
	// 		if (event.data && event.data.type === 'niceCertificationFinalResult') {
	// 			const { status, message, userInfo } = event.data

	// 			if (status === 'success') {
	// 				console.log('Nice 본인인증 성공! 받은 데이터:', userInfo)
	// 				setNiceVerifiedUserInfo(userInfo) // 사용자 정보 상태 업데이트

	// 				// 받은 사용자 정보를 react-hook-form의 setValue로 폼 필드에 채워 넣습니다.
	// 				if (userInfo) {
	// 					setValue('name', userInfo.name)
	// 					setValue('phoneNumber', userInfo.phoneNumber)
	// 					// verifiedStatus 상태를 'verified'로 업데이트하여 UI에 반영할 수 있습니다.
	// 					setVerifiedStatus('verified')
	// 				}
	// 			} else {
	// 				console.error('Nice 본인인증 실패:', message)
	// 				alert(`본인인증 실패: ${message}`)
	// 				setVerifiedStatus('failed') // 실패 상태로 업데이트
	// 			}
	// 		}
	// 	},
	// 	[setValue, setNiceVerifiedUserInfo, setVerifiedStatus],
	// ) // 의존성 배열

	// // 3. 컴포넌트 마운트/언마운트 시 메시지 리스너 등록/해제
	// useEffect(() => {
	// 	// 'message' 이벤트 리스너 등록: 팝업으로부터 오는 메시지를 수신합니다.
	// 	window.addEventListener('message', handleMessageFromPopup)

	// 	// 컴포넌트 언마운트 시 리스너를 반드시 제거하여 메모리 누수를 방지합니다.
	// 	return () => {
	// 		window.removeEventListener('message', handleMessageFromPopup)
	// 	}
	// }, [handleMessageFromPopup]) // handleMessageFromPopup 함수가 변경될 때만 리스너를 다시 등록합니다.

	const onSubmitFinalData = async (data, typeNum) => {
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
			// alert('회원가입 성공!') // 사용자에게 성공 알림
			// 성공 후 다음 페이지로 이동 (예: 로그인 페이지 또는 성공 메시지 페이지)
			// navigate('/signup/success'); // 실제 경로로 변경
			console.log(typeNum)
			if (typeNum === 1) {
				try {
					const signInResponse = await axios.post(`${API_ENDPOINT}/auth/signin`, {
						email: dataFromPrev.email,
						password: dataFromPrev.password,
					})
					console.log('자동 로그인 시도중')
					console.log(signInResponse.data.user)

					onChangeAuth(JSON.stringify(signInResponse.data.user))
					navigate('/')

					/////

					// const result = await response.json()

					// if (result.success === false) {
					// 	throw new Error('로그인 실패')
					// } else {
					// 	onChangeAuth(JSON.stringify(result.user))
					// 	navigate('/matching')
					// }

					///
				} catch (signInError) {
					console.error('자동 로그인 중 에러 발생:', signInError)

					if (signInError.response) {
						// The request was made and the server responded with a status code
						// that falls out of the range of 2xx
						console.error('자동 로그인 응답 데이터:', signInError.response.data)
						console.error('자동 로그인 응답 상태:', signInError.response.status)
						// You could also alert the user about the sign-in failure,
						// but since registration just succeeded, you might decide to
						// handle this more subtly (e.g., redirect to login page with a message).
						// alert(`자동 로그인 실패: ${signInError.response.data.message || '알 수 없는 오류'}`);
					} else if (signInError.request) {
						// The request was made but no response was received
						console.error('자동 로그인 응답을 받지 못했습니다:', signInError.request)
						// alert('자동 로그인 네트워크 오류: 서버에 연결할 수 없습니다.');
					} else {
						// Something happened in setting up the request that triggered an Error
						console.error('자동 로그인 요청 설정 오류:', signInError.message)
						// alert('자동 로그인 처리 중 오류가 발생했습니다.');
					}
				}
			} else if (typeNum === 2) {
				console.log('랜딩페이지로')
				navigate('/')
			}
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
			<form
				className={styles.mainForm}
				onSubmit={handleSubmit((data) => onSubmitFinalData(data, 1))}>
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
					setSubmitType={setSubmitType}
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
					setSubmitType={setSubmitType}
					isOpen={isModalOpened}
					changeIsModalOpened={setIsModalOpened}
					onFormSubmit={handleSubmit} // react-hook-form의 handleSubmit
					onFinalDataSubmit={onSubmitFinalData}></RegisterNoticeModal>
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
