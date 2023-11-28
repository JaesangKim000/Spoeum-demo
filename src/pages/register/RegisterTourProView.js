import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

import { changeStyleColor, FETCH_HEADER_OPTIONS } from '../../utils'
import { ModalHeader } from 'react-bootstrap'
import { MessageModal } from '../../components/MessageModal'
import { getValue } from '@testing-library/user-event/dist/utils'

export const RegisterTourProView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()

	const { register, getValues, setValue, watch, handleSubmit } = useForm({ mode: 'onBlur' })

	const onSubmit = async (data) => {
		// input format
		// {
		// 	"name": "string",
		// 	"firstName": "string",
		// 	"lastName": "string",
		// 	"email": "string",
		// 	"password": "string",
		// 	"phone": "string",
		// 	"notification": true,
		// 	"userType": "tourPro",
		// 	"tourType": "KPGA",
		// 	"fullMembershipNumber": "string",
		// 	"mainSponsor": "string",
		// 	"agency": "string",
		// 	"businessLicense": {}
		// }

		const { profileImg, ...basicFields } = JSON.parse(localStorage.getItem('basicInfo'))
		const { ceoName, ...additionalFields } = data
		const input = { userType: 'tourPro', ...basicFields, ...additionalFields }

		// TODO: create player
		await fetch(`${API_ENDPOINT}/users/player`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				console.log(result)

				if (result.success) {
					localStorage.clear()
					navigate('/login')
				}
			})
			.catch((errors) => {})
	}

	const onChangeTourType = (type) => {
		setValue('tourType', type)
		handleFullMembershipNumberModalOpen()
	}

	// modal
	const [messageModalVisible, setMessageModalVisible] = useState(false)
	const [messageModalContent, setMessageModalContent] = useState('')
	const [fullMembershipNumberModalVisible, setFullMembershipNumberModalVisible] = useState(false)

	const handleMessageModalClose = () => {
		setMessageModalContent('')
		setMessageModalVisible(false)
	}
	const handleMessageModalOpen = () => setMessageModalVisible(true)

	const handleFullMembershipNumberModalOpen = () => setFullMembershipNumberModalVisible(true)
	const handleFullMembershipNumberModalClose = () => setFullMembershipNumberModalVisible(false)

	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap rg002_bgWrap">
					<form
						className="needs-validation"
						id="register002"
						noValidate
						onSubmit={handleSubmit(onSubmit)}>
						<div
							className="container register002 registerPro002"
							id="rgPro002Container"
							style={{ display: 'block' }}>
							<p className="form_topTitle">회원가입</p>
							<div className="card">
								<div className="card-body">
									<p className="rgPro002_title">*투어 선택</p>
									<div className="row rgProCheckTourBox">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgPro002_radio1"
												value="KPGA"
												autoComplete="off"
												{...register('tourType', {
													required: true,
												})}
											/>
											<label
												className="rgPro002_radio"
												htmlFor="rgPro002_radio1"
												style={{
													borderColor:
														watch('tourType') === 'KPGA'
															? 'var(--spruce)'
															: 'var(--white-four)',
												}}
												onClick={() => onChangeTourType('KPGA')}>
												<img
													src={`/images/register-pro-002-kpgalogo.png`}
													alt="KPGA"
												/>
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgPro002_radio2"
												value="KLPGA"
												autoComplete="off"
												{...register('tourType', {
													required: true,
												})}
											/>
											<label
												className="rgPro002_radio"
												htmlFor="rgPro002_radio2"
												style={{
													borderColor:
														watch('tourType') === 'KLPGA'
															? 'var(--spruce)'
															: 'var(--white-four)',
												}}
												onClick={() => onChangeTourType('KLPGA')}>
												<img
													src={`/images/register-pro-002-klpgalogo.png`}
													alt="KLPGA"
												/>
											</label>
										</div>
									</div>
									<p className="rgPro002_title">*정회원 번호</p>
									<input
										id="rgPro002_userNumber"
										type="text"
										className="form-control underbarInput mb-4"
										placeholder="정회원 번호를 입력해주세요."
										value={getValues('fullMembershipNumber')}
										readOnly
										{...register('fullMembershipNumber', { required: true })}
									/>

									<div className="row mb-4">
										<div className="col-12 col-md-6">
											<p>메인스폰서</p>
											<select
												className="form-select underbarSelect"
												id="rgPro002_mainSponsor"
												name="mainSponsor"
												{...register('mainSponsor', {
													onChange:
														changeStyleColor('var(--greyish-brown)'),
												})}>
												<option value="0" selected="" disabled="">
													선택해 주세요.
												</option>
												<option
													value="골든블루"
													className="text-greyish-brown">
													골든블루
												</option>
												<option value="교촌" className="text-greyish-brown">
													교촌
												</option>
												<option
													value="나이키"
													className="text-greyish-brown">
													나이키
												</option>
												<option
													value="넥시스"
													className="text-greyish-brown">
													넥시스
												</option>
												<option
													value="노그노플렉스"
													className="text-greyish-brown">
													노그노플렉스
												</option>
												<option
													value="대방건설"
													className="text-greyish-brown">
													대방건설
												</option>
												<option
													value="대열보일러"
													className="text-greyish-brown">
													대열보일러
												</option>
												<option
													value="대우산업개발"
													className="text-greyish-brown">
													대우산업개발
												</option>
												<option
													value="도휘에드가"
													className="text-greyish-brown">
													도휘에드가
												</option>
												<option
													value="동부건설"
													className="text-greyish-brown">
													동부건설
												</option>
												<option value="롯데" className="text-greyish-brown">
													롯데
												</option>
												<option
													value="메디힐"
													className="text-greyish-brown">
													메디힐
												</option>
												<option
													value="문영그룹"
													className="text-greyish-brown">
													문영그룹
												</option>
												<option
													value="미래에셋"
													className="text-greyish-brown">
													미래에셋
												</option>
												<option
													value="미코-엠씨스퀘어"
													className="text-greyish-brown">
													미코-엠씨스퀘어
												</option>
												<option
													value="범한퓨어셀"
													className="text-greyish-brown">
													범한퓨어셀
												</option>
												<option
													value="삼일제약"
													className="text-greyish-brown">
													삼일제약
												</option>
												<option
													value="요진건설"
													className="text-greyish-brown">
													요진건설
												</option>
												<option
													value="우리금융그룹"
													className="text-greyish-brown">
													우리금융그룹
												</option>
												<option
													value="일화 맥콜"
													className="text-greyish-brown">
													일화 맥콜
												</option>
												<option
													value="참좋은여행"
													className="text-greyish-brown">
													참좋은여행
												</option>
												<option
													value="카카오 VX"
													className="text-greyish-brown">
													카카오 VX
												</option>
												<option
													value="코리아 드라이브"
													className="text-greyish-brown">
													코리아 드라이브
												</option>
												<option
													value="큐캐피탈 파트너스"
													className="text-greyish-brown">
													큐캐피탈 파트너스
												</option>
												<option
													value="팀 볼빅"
													className="text-greyish-brown">
													팀 볼빅
												</option>
												<option
													value="한화큐셀"
													className="text-greyish-brown">
													한화큐셀
												</option>
												<option
													value="휴온스"
													className="text-greyish-brown">
													휴온스
												</option>
												<option
													value="BC카드"
													className="text-greyish-brown">
													BC카드
												</option>
												<option value="BNK" className="text-greyish-brown">
													BNK
												</option>
												<option
													value="CJ 오쇼핑"
													className="text-greyish-brown">
													CJ 오쇼핑
												</option>
												<option
													value="DB손해보험"
													className="text-greyish-brown">
													DB손해보험
												</option>
												<option
													value="DS이엘씨"
													className="text-greyish-brown">
													DS이엘씨
												</option>
												<option
													value="KB금융그룹"
													className="text-greyish-brown">
													KB금융그룹
												</option>
												<option
													value="MG새마을금고"
													className="text-greyish-brown">
													MG새마을금고
												</option>
												<option
													value="NH투자증권"
													className="text-greyish-brown">
													NH투자증권
												</option>
												<option
													value="SBI저축은행"
													className="text-greyish-brown">
													SBI저축은행
												</option>
												<option
													value="SK네트웍스"
													className="text-greyish-brown">
													SK네트웍스
												</option>
												<option
													value="유영제약"
													className="text-greyish-brown">
													유영제약
												</option>
												<option
													value="샴발라골프앤리조트"
													className="text-greyish-brown">
													샴발라골프앤리조트
												</option>
												<option
													value="봄소와"
													className="text-greyish-brown">
													봄소와
												</option>
												<option
													value="박승철헤어스튜디오"
													className="text-greyish-brown">
													박승철헤어스튜디오
												</option>
												<option
													value="골프존"
													className="text-greyish-brown">
													골프존
												</option>
												<option value="다누" className="text-greyish-brown">
													다누
												</option>
												<option value="없음" className="text-greyish-brown">
													없음
												</option>
												<option
													value="노랑통닭"
													className="text-greyish-brown">
													노랑통닭
												</option>
												<option
													value="금강주택"
													className="text-greyish-brown">
													금강주택
												</option>
												<option
													value="무궁화신탁"
													className="text-greyish-brown">
													무궁화신탁
												</option>
												<option
													value="대보건설"
													className="text-greyish-brown">
													대보건설
												</option>
												<option value="BHC" className="text-greyish-brown">
													BHC
												</option>
												<option
													value="WEMADE"
													className="text-greyish-brown">
													WEMADE
												</option>
												<option
													value="한국토지신탁"
													className="text-greyish-brown">
													한국토지신탁
												</option>
												<option
													value="웹캐시"
													className="text-greyish-brown">
													웹캐시
												</option>
											</select>
										</div>
										<div className="col-12 col-md-6">
											<p>에이전시</p>
											<select
												className="form-select underbarSelect"
												id="rgPro002_agency"
												name="agency"
												{...register('agency')}
												onChange={changeStyleColor('var(--greyish-brown)')}>
												<option value="0" selected="" disabled="">
													선택해 주세요.
												</option>
												<option
													value="스포츠인텔리전스그룹"
													className="text-greyish-brown">
													스포츠인텔리전스그룹
												</option>
												<option
													value="갤럭시아 SM"
													className="text-greyish-brown">
													갤럭시아 SM
												</option>
												<option
													value="스포티즌"
													className="text-greyish-brown">
													스포티즌
												</option>
												<option
													value="크라우닝"
													className="text-greyish-brown">
													크라우닝
												</option>
												<option
													value="세마스포츠"
													className="text-greyish-brown">
													세마스포츠
												</option>
												<option
													value="브라보앤뉴"
													className="text-greyish-brown">
													브라보앤뉴
												</option>
												<option value="없음" className="text-greyish-brown">
													없음
												</option>
											</select>
										</div>
									</div>
									<div className="rgPro002_title d-flex align-items-center">
										사업자 등록증
										<button
											type="button"
											className="btn btn-light rgPro002_addCBPR"
											id="rgPro002_addCBPR"
											data-bs-toggle="modal"
											data-bs-target="#addSBPRModal">
											등록하기
										</button>
										<input
											type="hidden"
											name="rgPro002_file_SBPR"
											{...register('businessLicense')}
										/>
									</div>
									<input
										type="text"
										className="form-control underbarInput w-100 mb-5"
										id="rgPro002_ceoName"
										name="ceoName"
										{...register('ceoName')}
										placeholder="대표자 이름을 입력해 주세요."
									/>
									<div className="col-12">
										<button
											type="submit"
											className="btn btn-dark registerNextButton"
											id="rgPro002_nextButton">
											다음 단계로
										</button>
									</div>
								</div>
							</div>
						</div>
					</form>
				</div>
			</div>

			<ModalCheckUserNumber
				API_ENDPOINT={API_ENDPOINT}
				modalVisible={fullMembershipNumberModalVisible}
				setUserNumber={setValue}
				onClose={handleFullMembershipNumberModalClose}
			/>

			<ModalAddSBPR API_ENDPOINT={API_ENDPOINT} setSBPR={setValue} />
		</div>
	)
}

const ModalCheckUserNumber = ({ API_ENDPOINT, modalVisible, setUserNumber, onClose, ...props }) => {
	const {
		register,
		getValues,
		reset,
		setError,
		clearErrors,
		handleSubmit,
		formState: { isSubmitting, isSubmitted, errors },
	} = useForm({ mode: 'onBlur' })

	const onSubmit = (data) => {
		setUserNumber('fullMembershipNumber', data.fullMembershipNumber)

		onCloseModal()
	}

	const checkUserNumber = async () => {
		const fullMembershipNumber = getValues('fullMembershipNumber')

		// TODO: check user number api
		await fetch(`${API_ENDPOINT}/users/player/${fullMembershipNumber}`, { method: 'GET' })
			.then(async (response) => {
				const result = await response.json()

				if (result.success) {
					clearErrors('fullMembershipNumber')
				} else {
					setError('fullMembershipNumber', {
						type: 'custom',
						message: '해당하는 회원의 정보가 없습니다.',
					})
					setMessageModalContent('해당하는 회원의 정보가 없습니다.')
					handleMessageModalOpen('해당하는 회원의 정보가 없습니다.')
				}
			})
			.catch((errors) => console.log('errors', errors))
	}

	const onCloseModal = () => {
		reset()
		onClose()
	}

	// modal
	const [messageModalVisible, setMessageModalVisible] = useState(false)
	const [messageModalContent, setMessageModalContent] = useState('')

	const handleMessageModalClose = () => {
		setMessageModalContent('')
		setMessageModalVisible(false)
	}
	const handleMessageModalOpen = (message) => {
		setMessageModalContent(message)
		setMessageModalVisible(true)
	}

	return (
		<React.Fragment>
			<Modal
				id="checkUserNumberModal"
				show={modalVisible}
				backdrop="static"
				tabIndex={-1}
				aria-labelledby="checkUserNumberModalLabel"
				aria-hidden="true">
				<Modal.Header className="modal-header border-0">
					<p className="modal-title w-100" id="staticBackdropLabel">
						정회원 번호 확인
					</p>
					<button
						type="button"
						className="btn-close"
						data-bs-dismiss="modal"
						aria-label="Close"
						onClick={onCloseModal}>
						>
					</button>
				</Modal.Header>
				<Modal.Body className="modal-body">
					<form onSubmit={handleSubmit(onSubmit)}>
						<p className="rgPro002_addSBPRLabel">정회원 번호</p>
						<div className="d-flex justify-content-between align-items-center mb-5">
							<input
								id="rgPro002_userNumberInput"
								type="text"
								className="form-control underbarInput"
								placeholder="정회원 번호를 입력해 주세요."
								{...register('fullMembershipNumber', {
									required: true,
								})}
							/>
							<button
								className="btn btn-outline-dark rgPro002_checkUserNumberButton"
								type="button"
								onClick={checkUserNumber}>
								확인
							</button>
						</div>
						<button
							id="rgPro002_doneUserNumberButton"
							type="submit"
							className="btn btn-dark registerNextButton">
							적용하기
						</button>
					</form>
				</Modal.Body>
			</Modal>

			<MessageModal
				modalVisible={messageModalVisible}
				content={messageModalContent}
				onClose={handleMessageModalClose}
			/>
		</React.Fragment>
	)
}

const ModalAddSBPR = ({ API_ENDPOINT, setSBPR, ...props }) => {
	const {
		register,
		watch,
		getValues,
		setValue,
		setError,
		handleSubmit,
		formState: { isSubmitting, isSubmitted, errors },
	} = useForm({ mode: 'onBlur' })

	const onSubmit = (data) => {
		setSBPR('businessLicense', data.palyerMembershipNumber)

		// TODO: closeModal
	}

	return (
		<div
			className="modal fade"
			id="addSBPRModal"
			data-bs-backdrop="static"
			tabIndex={-1}
			aria-labelledby="addSBPRModalLabel"
			aria-hidden="true">
			<div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
				<div className="modal-content">
					<div className="modal-header border-0">
						<p className="modal-title w-100" id="staticBackdropLabel">
							사업자 등록증 등록하기
						</p>
						<button
							type="button"
							className="btn-close"
							data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>
					<div className="modal-body">
						<form onSubmit={handleSubmit(onSubmit)}>
							<p className="rgPro002_addSBPRLabel">사업자 등록증</p>
							<div className="d-flex justify-content-between align-items-center mb-5">
								<input
									type="file"
									className="form-control d-none"
									id="rgPro002_uploadFileInput"
									{...register('businessLicense', {
										required: true,
									})}
								/>
								<label
									className="form-label d-flex w-100"
									htmlFor="rgPro002_uploadFileInput">
									<input
										id="rgPro002_uploadTextInput"
										type="text"
										className="form-control underbarInput rgPro002_fileInput"
										placeholder="파일 찾아보기"
										readOnly
									/>
									<button
										type="button"
										className="btn btn-outline-dark rgPro002_uploadButton rgPro002_fileInput">
										업로드
									</button>
								</label>
							</div>
							<p className="rgPro002_doneUploadText">
								<u></u>가 등록되었습니다.
							</p>
							<div className="d-flex justify-content-center">
								<button className="btn btn-danger rgPro002_delButton">삭제</button>
							</div>
							<button
								id="rgPro002_addCBPRButton"
								type="submit"
								className="btn btn-dark registerNextButton">
								등록하기
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}
