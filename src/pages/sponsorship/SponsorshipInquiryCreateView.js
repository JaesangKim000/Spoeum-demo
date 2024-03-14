import React, { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Tab, Nav, Card } from 'react-bootstrap'
import { REG_EMAIL, REG_PHONE } from '../../utils'
import { ModalServiceAlert, ModalTerm } from '../../components/modal'
import { Link, useNavigate } from 'react-router-dom'
import { MessageModal } from '../../components'

export const SponsorshipInquiryCreateView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()

	const {
		register,
		getValues,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		mode: 'onBlur',
	})

	const inputFile = useRef(null)
	const [businessLicense, setBusinessLicense] = useState(null)

	const [tabKey, setTabKey] = useState('LIST')
	const [messageModalVisible, setMessageModalVisible] = useState(false)
	const [messageModalContent, setMessageModalContent] = useState('')

	const onSubmit = (data) => {}

	const onInvalid = (errors) => {
		handleMessageModalOpen()
	}

	const handleUploadedFile = (event) => {
		const file = event.target.files[0]

		setBusinessLicense(file)
	}

	const handleSponsorshipTabSelect = async (key) => {
		if (key === 'SERVICE') {
			navigate('/sponsorship')
		}
	}

	const handleMessageModalOpen = () => {
		setMessageModalVisible(true)
	}

	const handleMessageModalClose = () => {
		setMessageModalVisible(false)
	}

	return (
		<div className="wrap traning_page form_page">
			<div className="content_area">
				<div className="container tpContainer">
					<p className="topTitleText">스폰서쉽</p>
					<p className="topSubTitleText">
						스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주시면 반영하도록
						하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주 시면
						반영하도록 하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을
						알려주시면 반영하도록 하겠습니다.
					</p>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleSponsorshipTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'SERVICE'} className="cumbw-100 tab-camel">
									서비스 소개
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'LIST'} className="cumbw-100 tab-camel">
									문의 내용
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'LIST'} className="py-3">
								<form onSubmit={handleSubmit(onSubmit, onInvalid)}>
									<Card className="mb-5">
										<Card.Body>
											<div className="row align-items-center cmb-20">
												<div className="col-12 col-md-6">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 작성자
														</span>
													</div>
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="writter"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="작성자를 입력해주세요."
															{...register('phone', {
																required: true,
															})}
														/>
													</div>
												</div>
												<div className="col-12 col-md-6">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 연락처
														</span>
													</div>

													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="phoneNum"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="연락처를 입력해 주세요"
															{...register('phone', {
																required: true,
																pattern: {
																	value: REG_PHONE,
																	message:
																		'연락처를 정확히 입력하세요.',
																},
															})}
														/>
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 이메일
														</span>
													</div>

													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="email"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="답변 받을 이메일 주소를 입력해 주세요."
															{...register('email', {
																required: true,
																pattern: {
																	value: REG_EMAIL,
																	message:
																		'이메일을 정확히 입력하세요.',
																},
															})}
														/>
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12 col-md-6">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															스폰서쉽 문의대상
														</span>
													</div>
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="targetPro"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="문의 대상 프로의 이름을 입력해주세요."
															{...register('proName')}
														/>
													</div>
												</div>
												<div className="col-12 col-md-6">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 스폰서쉽 유형
														</span>
													</div>

													<div className="d-flex justify-content-end align-items-center border-bottom">
														<select
															id="typeSelect"
															aria-label="Default select example"
															className="form-select"
															placeholder="유형을 선택하세요."
															{...register('sponsorshipType', {
																required: true,
															})}>
															<option value="TITLE">
																타이틀 스폰서
															</option>
															<option value="SUB">서브 스폰서</option>
														</select>
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															사업자 등록증
														</span>
													</div>
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="file"
															id="uploadFile"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="파일을 직접 등록해주세요."
															{...register('businessLicense')}
														/>

														{/*<label*/}
														{/*	className="form-label d-flex w-100"*/}
														{/*	htmlFor="uploadFile">*/}
														{/*	<div className="col-12 col-md-10">*/}
														{/*		<input*/}
														{/*			type="text"*/}
														{/*			id="uploadTextInput"*/}
														{/*			className="border-0 w-100 form-control no-focus form_inputText"*/}
														{/*			placeholder="파일 찾아보기"*/}
														{/*			readOnly*/}
														{/*			value={*/}
														{/*				!!businessLicense*/}
														{/*					? businessLicense.name*/}
														{/*					: ''*/}
														{/*			}*/}
														{/*			style={{ background: '#fff' }}*/}
														{/*		/>*/}
														{/*	</div>*/}
														{/*	<div className="col-12 col-md-2">*/}
														{/*		<button*/}
														{/*			type="button"*/}
														{/*			className="btn btn-outline-dark"*/}
														{/*			style={{ width: '100%' }}*/}
														{/*			onClick={() => {*/}
														{/*				inputFile.current.click()*/}
														{/*			}}>*/}
														{/*			업로드*/}
														{/*		</button>*/}
														{/*	</div>*/}
														{/*</label>*/}
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 제목
														</span>
													</div>
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="title"
															className="border-0 w-100 form-control no-focus form_inputText"
															placeholder="문의 글의 제목을 입력해주세요.(30자 이내)"
															{...register('title', {
																required: true,
																maxLength: 30,
															})}
														/>
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12">
													<div className="col-auto w-100 form_subTitle cmb-10">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															* 문의 내용 입력
														</span>
													</div>

													<div className="d-flex justify-content-end align-items-center border-bottom">
														<textarea
															id="detail"
															rows={10}
															className="w-100 form-control no-focus form_inputText"
															placeholder="문의 내용을 입력하세요."
															{...register('detail', {
																required: true,
															})}
														/>
													</div>
												</div>
											</div>

											<div className="row align-items-center">
												<div className="col-12 col-md-6">
													<div className="col-auto w-100 form_subTitle">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															<u
																data-bs-toggle="modal"
																data-bs-target="#termModal">
																서비스 이용약관 동의
															</u>{' '}
															및{' '}
															<u
																data-bs-toggle="modal"
																data-bs-target="#ppModal">
																개인정보 이용 동의
															</u>
															에 동의합니다.
														</span>
														<input
															type="checkbox"
															className="d-none"
															id="agreeCheck"
															{...register('agree', {
																required: true,
															})}
														/>
														<label
															htmlFor="agreeCheck"
															className="checkCustom"
														/>
													</div>
												</div>
											</div>
										</Card.Body>
									</Card>

									<div className="row justify-content-end align-items-center cmb-20">
										<div className="col-6 col-md-3 d-flex align-items-center cmb-10 mb_btn_size">
											<Link
												to={'/sponsorship'}
												className="btn btn-white-three pb-3 pt-3"
												style={{ width: '100%' }}>
												이전
											</Link>
										</div>
										<div className="col-6 col-md-3 d-flex align-items-center cmb-10 mb_btn_size">
											<button
												type="submit"
												className="btn btn-spruce pb-3 pt-3"
												style={{ width: '100%' }}>
												등록
											</button>
										</div>
									</div>
								</form>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>

			<ModalServiceAlert />
			<ModalTerm />

			<MessageModal
				modalVisible={messageModalVisible}
				content={
					<span>
						필수 입력 항목을 입력 또는 선택하지 않으셨습니다.
						<br />
						필수 입력 항목을 모두 입력 후, 글을 등록해 주세요.
					</span>
				}
				onClose={handleMessageModalClose}
			/>
		</div>
	)
}
