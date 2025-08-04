import React from 'react'
import styles from './SignupTourCaddieVerification.module.scss'
import SelfVerification from '../components/SelfVerification/SelfVerification'
import { useState } from 'react'
import ToggleButtonGroup from '../../../components/ToggleButtonGroup/ToggleButtonGroup'
import MembershipNumber from '../components/MembershipNumber/MembershipNumber'
import RegisterNoticeModal from '../components/modal/RegisterNoticeModal'
// import { certificationNice } from '../../../../utils/niceApi'
import { certificationNice, userTypes } from '../../../utils'
import { useForm, Controller } from 'react-hook-form'
import { useCallback, useEffect } from 'react'
import ToggleButtonGroupController from '../../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../../utils'

import axios from 'axios'
const returnURL = `${window.location.origin}/certify/complete`

const SignupTourCaddieVerfication = () => {
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [submitType, setSubmitType] = useState(0)
	const [isModalOpened, setIsModalOpened] = useState(false)
	const location = useLocation()
	const [dataFromPrev, setDataFromPrev] = useState(null)
	const [niceVerifiedUserInfo, setNiceVerifiedUserInfo] = useState(null)
	const navigate = useNavigate()
	const [auth, onChangeAuth] = useAuthStatus()

	useEffect(() => {
		// 1. 'signupFormData'라는 키로 세션 스토리지에서 데이터를 가져옵니다.
		// 데이터가 없으면 null을 반환합니다.
		const storedData = sessionStorage.getItem('SignupCaddieFirstData')

		if (storedData) {
			// 2. 가져온 데이터는 JSON 문자열 형태이므로,
			// JSON.parse()를 사용해서 원래의 JavaScript 객체 형태로 변환합니다.
			try {
				const parsedData = JSON.parse(storedData)
				setDataFromPrev(parsedData)
				console.log('세션 스토리지에서 불러온 데이터:', parsedData)

				// 3. (선택 사항) 데이터를 한 번 사용한 후 세션 스토리지에서 삭제합니다.
				// 이렇게 하면 사용자가 뒤로 갔다가 다시 이 페이지로 왔을 때
				// 이전 단계의 데이터가 남아있지 않게 되어 데이터 중복이나 오류를 방지할 수 있습니다.
				// 필요에 따라 이 줄의 주석을 해제하세요.
				// sessionStorage.removeItem('signupFormData');
			} catch (e) {
				console.error('세션 스토리지 데이터 파싱 오류:', e)
				// 오류 발생 시 데이터 초기화 또는 에러 처리
				setDataFromPrev(null)
			}
		} else {
			console.log('세션 스토리지에 signupFormData가 없습니다.')
			// 데이터가 없는 경우의 처리 (예: 이전 페이지로 리다이렉트)
			// history.push('/signup/tour-pro'); // 또는 navigate('/');
		}
	}, []) // 이펙트는 컴포넌트가 처음 마운트될 때 한 번만 실행됩니다.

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
			// association: 'KLPGA',
			// memberNumber: '',
			name: '',
			phoneNumber: '',
		},
	})

	// 멤버 넘버를 제외한 유효성 검사를 위한 커스텀 함수
	const handleSubmitWithoutMemberNumber = useCallback(
		(onSubmit) => {
			return () => {
				// 현재 폼 데이터 가져오기
				const currentData = watch()

				// memberNumber를 제외한 필드들만 검증
				const { memberNumber, ...dataWithoutMemberNumber } = currentData

				// 필수 필드들이 모두 있는지 확인
				if (
					dataWithoutMemberNumber.name &&
					dataWithoutMemberNumber.phoneNumber
					// dataWithoutMemberNumber.association
				) {
					onSubmit(currentData)
				}
			}
		},
		[watch],
	)

	const onSubmitFinalData = async (data, typeNum) => {
		console.log('Final Form Data :', data)

		const phoneNumber = data.phoneNumber
		console.log(dataFromPrev.businessLicense)

		const cleanedPhoneNumber = phoneNumber.replace(/-/g, '')

		// businessLicense가 빈 객체이거나 null/undefined인 경우 빈 문자열로 변환
		const businessLicenseValue =
			dataFromPrev.businessLicense &&
			typeof dataFromPrev.businessLicense === 'object' &&
			Object.keys(dataFromPrev.businessLicense).length === 0
				? ''
				: (dataFromPrev.businessLicense ?? '')

		// membershipNumber가 verified가 아니면 빈 문자열로 설정
		const membershipNumberValue = verifiedStatus === 'verified' ? data.memberNumber : undefined
		let career
		if (dataFromPrev) {
			if (dataFromPrev.proCareer.value === '신입(1년 미만)') {
				career = 'NEWBIE'
			} else if (dataFromPrev.proCareer.value === '1년 ~ 3년차') {
				career = 'ONE_TO_THREE'
			} else if (dataFromPrev.proCareer.value === '4년 ~ 6년차') {
				career = 'FOUR_TO_SIX'
			} else if (dataFromPrev.proCareer.value === '10년 이상') {
				career = 'OVER_TEN'
			}
		}

		const finalSubmissionData = {
			name: data.name,
			// firstName: dataFromPrev.firstname,
			// lastName: dataFromPrev.lastname,
			gender: dataFromPrev.gender === 'male' ? 'MALE' : 'FEMALE',
			nationality: dataFromPrev.nationality === 'DOMESTIC' ? 'DOMESTIC' : 'FOREIGN',
			email: dataFromPrev.email,
			password: dataFromPrev.password,
			phone: cleanedPhoneNumber,
			notification: dataFromPrev.message,
			point: 0,
			userType: 'tourCaddie',
			profileType: 'unknown',
			// tourType: data.association,
			// fullMembershipNumber: membershipNumberValue,
			// mainSponser: dataFromPrev.mainSponser?.label ?? '',
			caddieTeamName: dataFromPrev.caddieTeam?.value ?? '',
			// businessLicense: businessLicenseValue,
			careerLevel: career,
		}
		console.log('최종데이터 : ', finalSubmissionData)

		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT // 예: 'https://api.example.com/users/register'

		try {
			const response = await axios.post(
				`${API_ENDPOINT}/users/tourcaddie`,
				finalSubmissionData,
				// headers: {
				// 	'Content-Type': 'application/json',
				// 	// 'Authorization': `Bearer ${yourAuthToken}`, // 인증 토큰이 필요하다면 추가
				// },
			)

			console.log('API 응답 성공:', response.data)
			console.log(response)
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
					navigate('/onboarding/select-tournament')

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
			} else if (typeNum === 3) {
				if (response.status >= 200 && response.status < 300) {
					setIsModalOpened(true)
					console.log('모달 열림')
				} else {
					alert('회원가입 실패')
				}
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
		// setIsModalOpened(false)
	}

	const handleVerificationSuccess = useCallback(
		(info) => {
			setValue('name', info.name)
			setValue('phoneNumber', info.phoneNumber)
			setVerifiedStatus('success')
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
				onSubmit={handleSubmit((data) => onSubmitFinalData(data, 3))}>
				<div className={styles.title}>투어캐디 회원가입</div>
				{/* <ToggleButtonGroupController
					control={control}
					name="association"
					toggleFieldLabel="소속협회"
					toggleOption={toggleOption}></ToggleButtonGroupController> */}
				<SelfVerification
					verifiedStatus={verifiedStatus}
					changeVerifiedStatus={setVerifiedStatus}
					onVerificationSuccess={handleVerificationSuccess}
					certification={() => certificationNice(returnURL)}
					noMarginTop={true}></SelfVerification>
				{/* <MembershipNumber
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
					setValue={setValue}></MembershipNumber> */}
				{/* MembershipNumber 내부에 제출 버튼이 있으므로 여기에는 따로 버튼을 두지 않습니다. */}
				<div className={styles.buttonWrapper}>
					<div className={styles.buttonContainer}>
						<button
							className={styles.beforeButton}
							type="button"
							onClick={() => navigate(-1)}>
							이전
						</button>
						<button
							className={`${styles.nextButton} ${
								verifiedStatus !== 'success' ? styles.disabled : ''
							}`}
							type="submit"
							disabled={verifiedStatus !== 'success'}>
							완료
						</button>
					</div>
				</div>
				{isModalOpened && (
					<RegisterNoticeModal
						setSubmitType={setSubmitType}
						isOpen={isModalOpened}
						changeIsModalOpened={setIsModalOpened}
						onFormSubmit={handleSubmitWithoutMemberNumber} // 멤버 넘버를 제외한 유효성 검사
						onFinalDataSubmit={onSubmitFinalData}
						tourCaddie={true}></RegisterNoticeModal>
				)}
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

export default SignupTourCaddieVerfication
