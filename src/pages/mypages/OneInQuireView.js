import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import { REG_EMAIL, REG_PHONE } from '../../utils'
import { Collapse } from '../../components'

export const OneInQuireView = ({ ...props }) => {
	const {
		register,
		getValues,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		mode: 'onBlur',
	})
	const [oneInQuireList, setOneInQuireList] = useState([])

	const [tabKey, setTabKey] = useState('FORM')

	const onSubmit = (data) => {
		// TODO : 1:1문의 생상

		// reset()
	}

	const fetchOneInQuireList = async () => {
		// TODO : 1:1문의 목록 조회
	}

	const handleTabSelect = (key) => {
		setTabKey(key)
	}

	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30" style={{ fontSize: '3rem' }}>
						1:1 문의
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'FORM'} className="cumbw-100 tab-camel">
									문의하기
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'LIST'} className="cumbw-100 tab-camel">
									문의내역 확인
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content id="myTabContent">
							<Tab.Pane eventKey={'FORM'} className="py-3">
								<div className="card">
									<div className="card-body">
										<form onSubmit={handleSubmit(onSubmit)}>
											<div className="col-auto contract_topSubTitleText cmb-30">
												문의 유형을 선택해 주세요
											</div>

											<div className="row cmb-20 align-items-end">
												<div className="col-auto cmb-10">
													<input
														type="radio"
														id="qna_app"
														className="btn-check"
														autoComplete="off"
														value="qna"
														checked={getValues('type') === 'qna'}
														{...register('type', {
															required: true,
														})}
													/>
													<label
														className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
														style={{
															width: '7rem',
															height: '3rem',
															alignItems: 'center',
															padding: 'unset',
															fontSize: '18px',
															fontFamily: 'AppleSDGothicNeoR00',
														}}
														htmlFor="qna_app">
														앱 사용 문의
													</label>
												</div>
												<div className="col-auto cmb-10">
													<input
														type="radio"
														id="qna_payment"
														className="btn-check"
														autoComplete="off"
														value="payment"
														checked={getValues('type') === 'payment'}
														{...register('type', {
															required: true,
														})}
													/>
													<label
														className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
														style={{
															width: '7rem',
															height: '3rem',
															alignItems: 'center',
															padding: 'unset',
															fontSize: '18px',
															fontFamily: 'AppleSDGothicNeoR00',
														}}
														htmlFor="qna_payment">
														결제 관련 문의
													</label>
												</div>
												<div className="col-auto cmb-10">
													<input
														type="radio"
														className="btn-check"
														id="qna_contract"
														autoComplete="off"
														value="contract"
														checked={getValues('type') === 'contract'}
														{...register('type', {
															required: true,
														})}
													/>
													<label
														className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
														style={{
															width: '7rem',
															height: '3rem',
															alignItems: 'center',
															padding: 'unset',
															fontSize: '18px',
															fontFamily: 'AppleSDGothicNeoR00',
														}}
														htmlFor="qna_contract">
														계약 관련 문의
													</label>
												</div>
												<div className="col-auto cmb-10">
													<input
														type="radio"
														className="btn-check"
														id="qna_etc"
														autoComplete="off"
														value="etc"
														checked={getValues('type') === 'etc'}
														{...register('type', {
															required: true,
														})}
													/>
													<label
														className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
														style={{
															width: '7rem',
															height: '3rem',
															alignItems: 'center',
															padding: 'unset',
															fontSize: '18px',
															fontFamily: 'AppleSDGothicNeoR00',
														}}
														htmlFor="qna_etc">
														기타 문의
													</label>
												</div>
											</div>

											<textarea
												id="qna_Title"
												className="w-100 cmb-10"
												rows="1"
												placeholder="  글 제목을 입력해 주세요."
												{...register('title', {
													required: true,
												})}
											/>
											<textarea
												id="qna_Comment"
												className="w-100 cmb-30"
												rows="7"
												placeholder="  ※ 아래 내용을 입력해주시면 보다 빠른 답변에 도움이 됩니다.
        - 문의내용
        (문의 내용을 기재하시고 문제 화면을 첨부해주시면 빠른 확인이 가능합니다.)"
												{...register('content', {
													required: true,
												})}
											/>

											<div className="row align-items-center cmb-20">
												<div className="col-12 col-md-6 cmb-10">
													<div className="col-auto w-100 form_subTitle">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															휴대폰 번호
														</span>

														<div className="d-flex justify-content-end align-items-center border-bottom">
															<input
																type="text"
																id="phoneNum"
																className="border-0 w-100 form-control no-focus form_inputText"
																placeholder="휴대폰 번호를 입력해 주세요"
																{...register('phoneNumber', {
																	required: true,
																	pattern: {
																		value: REG_PHONE,
																		message:
																			'휴대폰 번호를 정확히 입력하세요.',
																	},
																})}
															/>
														</div>
													</div>
												</div>
												<div className="col-12 col-md-6 cmb-10">
													<div className="col-auto w-100 form_subTitle">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															이메일
														</span>

														<div className="d-flex justify-content-end align-items-center border-bottom">
															<input
																type="text"
																id="email"
																className="border-0 w-100 form-control no-focus form_inputText"
																placeholder="답변 받을 이메일 주소를 입력해 주세요"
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
											</div>

											<div className="col-12 col-md-6 cmb-10">
												<div className="col-auto w-100 form_subTitle">
													<span className="me-2 fontSize-18 color-greyish-brown-two">
														+ 파일첨부
													</span>
												</div>
												<div className="col-auto w-100 form_subTitle">
													<span className="me-2 fontSize-14 color-greyish-two">
														최대 5개의 이미지 파일을 등록할 수 있습니다.
														전체 10MB 이하까지 첨부 가능합니다.
													</span>
												</div>
											</div>
											<div className="row cmb-30" id="nfbox">
												<div
													className="col-6 col-md-2 rect-box"
													id="newfile">
													<div>
														<div className="card">
															<div className="card-body d-flex justify-content-center align-items-center">
																<label className="text-center color-white-three">
																	<i
																		className="fas fa-plus-circle fa-2x"
																		aria-hidden="true"></i>
																	<br />
																	사진 등록
																	<input
																		type="file"
																		accept=".gif, .jpg, .jpeg, .png"
																		className="d-none"
																		id="fileinput"
																		{...register('files')}
																	/>
																</label>
															</div>
														</div>
													</div>
												</div>
											</div>

											<div className="row align-items-center cmb-20">
												<div className="col-12 col-md-6 cmb-10">
													<div className="col-auto w-100 form_subTitle">
														<span className="me-2 fontSize-18 color-greyish-brown-two">
															스포이음의 개인정보 수집 및 이용동의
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
															className="checkCustom"></label>
													</div>
												</div>
											</div>

											<button
												type="submit"
												id="rgPro002_doneUserNumberButton"
												disabled={!!errors}
												className="btn btn-dark registerNextButton w-100 cmb-30"
												style={{ height: '70px' }}>
												문의 접수
											</button>
										</form>
									</div>
								</div>
							</Tab.Pane>

							<Tab.Pane eventKey={'LIST'} className="py-3">
								<div className="card">
									<div className="card-body">
										<div className="row cmb-20 align-items-end">
											<div className="col-auto cmb-10">
												<input
													type="radio"
													className="btn-check"
													name="qna"
													id="qna_app"
													autoComplete="off"
													checked=""
													value="1"
												/>
												<label
													className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
													style={{
														width: '7rem',
														height: '3rem',
														alignItems: 'center',
														padding: 'unset',
														fontSize: '18px',
														fontFamily: 'AppleSDGothicNeoR00',
													}}
													htmlFor="qna_app">
													앱 사용 문의
												</label>
											</div>
											<div className="col-auto cmb-10">
												<input
													type="radio"
													className="btn-check"
													name="qna"
													id="qna_payment"
													autoComplete="off"
													value="2"
												/>
												<label
													className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
													style={{
														width: '7rem',
														height: '3rem',
														alignItems: 'center',
														padding: 'unset',
														fontSize: '18px',
														fontFamily: 'AppleSDGothicNeoR00',
													}}
													htmlFor="qna_payment">
													결제 관련 문의
												</label>
											</div>
											<div className="col-auto cmb-10">
												<input
													type="radio"
													className="btn-check"
													name="qna"
													id="qna_contract"
													autoComplete="off"
													value="3"
												/>
												<label
													className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
													style={{
														width: '7rem',
														height: '3rem',
														alignItems: 'center',
														padding: 'unset',
														fontSize: '18px',
														fontFamily: 'AppleSDGothicNeoR00',
													}}
													htmlFor="qna_contract">
													계약 관련 문의
												</label>
											</div>
											<div className="col-auto cmb-10">
												<input
													type="radio"
													className="btn-check"
													name="qna"
													id="qna_etc"
													autoComplete="off"
													value="4"
												/>
												<label
													className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
													style={{
														width: '7rem',
														height: '3rem',
														alignItems: 'center',
														padding: 'unset',
														fontSize: '18px',
														fontFamily: 'AppleSDGothicNeoR00',
													}}
													htmlFor="qna_etc">
													기타 문의
												</label>
											</div>
										</div>

										<Collapse />

										<div className="pboardcount" id="pboardcount">
											<a href="javascript: void(0)" className="selected">
												1
											</a>
										</div>
									</div>
								</div>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>
		</div>
	)
}
