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

const SignupVerificationForm = () => {
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')
	const [info, setInfo] = useState({ name: '', phoneNumber: '' })
	const [memberNumStatus, setMemberNumStatus] = useState('notTried')
	const [isModalOpened, setIsModalOpened] = useState(false)

	const {
		control,
		handleSubmit,
		register,
		watch,
		getValues,
		formState: { errors, isValid },
	} = useForm({
		mode: 'onSubmit', // 유효성 검사를 할 곳이 회원번호 5-6자리 보다 적게 입력하는 경우 말고 없음
		defaultValues: {
			association: 'KLPGA',
			memberNumber: '',
		},
	})

	const onSubmitFinalData = (data) => {
		const finalFormData = {
			...data,
			name: info.name,
			phoneNumber: info.phoneNumber,
		}
	}

	const association = watch('association')

	const toggleOption = [
		{ value: 'KLPGA', label: 'KLPGA(여자)' },
		{ value: 'KPGA', label: 'KPGA(남자)' },
	]

	const handleMessage = useCallback(async (event) => {
		// 1. 보안: 메시지 발신지의 origin (도메인) 확인! (매우 중요)
		// window.location.origin은 현재 TourproSignup2 컴포넌트가 로드된 페이지의 도메인입니다.
		if (event.origin !== window.location.origin) {
			console.warn('보안 경고: 알 수 없는 출처에서 메시지 수신:', event.origin)
			return
		}

		// 2. 메시지 타입 확인: 우리가 보낸 본인인증 결과 메시지인지 확인
		if (event.data && event.data.type === 'niceCertificationResult') {
			const { status, message, transactionId } = event.data
			console.log('TourproSignup2에서 본인인증 결과 메시지 수신:', event.data)

			// 본인인증 상태 및 메시지 업데이트
			setVerifiedStatus(status) // 'success' 또는 'failed'
			if (status === 'success') {
				// 성공 메시지 초기화 (상세 정보 가져온 후 다시 설정)
				// SelfVerification에 message prop이 있다면setMessage를 통해 전달
				// 여기서는 우선 상태만 변경
				// setInfo({ name: '인증 완료, 정보 가져오는 중...', phoneNumber: '' }); // 임시 메시지
				setVerifiedStatus('success')
				// // #2 루트: 성공 시 백엔드로부터 상세 사용자 정보 fetch
				// try {
				//     // 백엔드 API 엔드포인트는 환경 변수에서 가져옵니다.
				//     const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}/users/certified-info?transactionId=${transactionId || ''}`);
				//     if (!response.ok) {
				//         throw new Error('사용자 상세 정보 가져오기 실패!');
				//     }
				//     const userData = await response.json();
				//     console.log('백엔드로부터 수신한 사용자 상세 정보:', userData);
				//     // UI에 사용자 정보 업데이트
				//     setInfo({ name: userData.name, phoneNumber: userData.phoneNumber });
				//     // SelfVerification에 표시할 최종 메시지 설정
				//     // setMessage(`안녕하세요, ${userData.name}님! 본인인증이 완료되었습니다.`);
				// } catch (error) {
				//     console.error('사용자 정보 가져오기 중 오류:', error);
				//     setVerifiedStatus('failed'); // 정보 가져오기 실패 시 인증 실패로 간주
				//     setInfo({ name: '', phoneNumber: '' }); // 정보 초기화
				//     // setMessage('본인인증은 성공했으나 사용자 정보를 가져오는 데 실패했습니다.');
				//     alert('본인인증은 성공했으나 사용자 정보 로딩에 실패했습니다.');
				// }
			} else {
				// status === 'failed'
				// #1 루트: 실패 시 UI만 업데이트 (민감 정보 불필요)
				// setInfo({ name: '', phoneNumber: '' }); // 정보 초기화
				// setMessage(message || '본인인증에 실패했습니다.'); // SelfVerification에 표시할 메시지 설정
				// alert('본인인증에 실패했습니다: ' + (message || '알 수 없는 오류'));
				setVerifiedStatus('failed')
			}
		}
	}, []) // 의존성 배열 비움 (컴포넌트 마운트 시 한 번만 생성)

	// 컴포넌트 마운트 시 리스너 등록, 언마운트 시 해제
	useEffect(() => {
		window.addEventListener('message', handleMessage)

		return () => {
			window.removeEventListener('message', handleMessage)
		}
	}, [handleMessage]) // handleMessage 함수가 변경될 때마다 useEffect 재실행 (useCallback 덕분에 한 번만 실행될 가능성 높음)
	// --- postMessage 리스너 로직 추가 끝 ---

	return (
		<div className={styles.container}>
			<div className={styles.mainForm}>
				<div className={styles.title}>투어프로 회원가입</div>
				{/* <ToggleButtonGroup
					toggleFieldLabel="소속협회"
					toggleFieldVariable={association}
					toggleOption={toggleOption}
					onChange={setAssociation}></ToggleButtonGroup> */}
				{/* <Controller
					name="association" // react-hook-form에 등록할 필드 이름
					control={control} // useForm에서 받은 control 객체 전달
					render={(
						{ field }, // field 객체를 통해 value와 onChange를 받음
					) => (
						<ToggleButtonGroup
							toggleFieldLabel="소속협회"
							toggleFieldVariable={field.value} // Controller의 현재 값 (association)
							toggleOption={toggleOption}
							onChange={field.onChange} // ToggleButtonGroup의 onChange prop으로 field.onChange 전달
						/>
					)}
				/> */}
				<ToggleButtonGroupController
					control={control}
					name="association"
					toggleFieldLabel="소속협회"
					toggleOption={toggleOption}></ToggleButtonGroupController>
				<SelfVerification
					verifiedStatus={verifiedStatus}
					changeVerifiedStatus={setVerifiedStatus}
					info={info}
					changeInfo={setInfo}
					certification={certificationNice}></SelfVerification>
				<form onSubmit={handleSubmit(onSubmitFinalData)}>
					<MembershipNumber
						verifiedStatus={verifiedStatus}
						association={association}
						memberNumStatus={memberNumStatus}
						changeMemberNumStatus={setMemberNumStatus}
						isModalOpened={isModalOpened}
						changeIsModalOpened={setIsModalOpened}
						register={register('memberNumber', {
							required: '회원번호는 필수입니다.',
							minLength: {
								value: association === 'KLPGA' ? 5 : 6,
								message: `회원번호는 ${association === 'KLPGA' ? '5자리' : '6자리'}여야 합니다.`,
							},
							maxLength: {
								value: association === 'KLPGA' ? 5 : 6,
								message: `회원번호는 ${association === 'KLPGA' ? '5자리' : '6자리'}여야 합니다.`,
							},
							pattern: {
								value: /^[0-9]+$/,
								message: '회원번호는 숫자만 입력 가능합니다.',
							},
						})}
						getValues={getValues} // <-- getValues prop 전달
						isValid={isValid}
						errors={errors}></MembershipNumber>
					{/* MembershipNumber 내부에 제출 버튼이 있으므로 여기에는 따로 버튼을 두지 않습니다. */}
				</form>
			</div>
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
