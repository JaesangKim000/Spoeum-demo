export const OneInQuireView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<form action="" method="POST" encType="multipart/form-data">
						<div className="cmb-30" style={{ fontSize: '3rem' }}>
							1:1 문의
						</div>

						<ul className="nav nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<li className="nav-item w-50" role="presentation">
								<a
									className="nav-link cumbw-100 tab-camel active"
									id="contract-tab"
									data-bs-toggle="tab"
									href="#contract"
									role="tab"
									aria-controls="contract"
									aria-selected="true">
									문의하기
								</a>
							</li>
							<li className="nav-item w-50" role="presentation">
								<a
									className="nav-link cumbw-100 tab-camel"
									id="grade-tab"
									data-bs-toggle="tab"
									href="#grade"
									role="tab"
									aria-controls="grade"
									aria-selected="false">
									문의내역 확인
								</a>
							</li>
						</ul>
						<div className="tab-content" id="myTabContent">
							<div
								className="tab-pane fade py-3 active show"
								id="contract"
								role="tabpanel"
								aria-labelledby="contract-tab">
								<div className="card">
									<div className="card-body">
										<div className="col-auto contract_topSubTitleText cmb-30">
											문의 유형을 선택해 주세요
										</div>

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

										<textarea
											name="qnaTitle"
											id="qna_Title"
											className="w-100 cmb-10"
											rows="1"
											placeholder="  글 제목을 입력해 주세요."></textarea>
										<textarea
											name="qnaComment"
											id="qna_Comment"
											className="w-100 cmb-30"
											rows="7"
											placeholder="  ※ 아래 내용을 입력해주시면 보다 빠른 답변에 도움이 됩니다.
        - 문의내용
        (문의 내용을 기재하시고 문제 화면을 첨부해주시면 빠른 확인이 가능합니다.)"></textarea>

										<div className="row align-items-center cmb-20">
											<div className="col-12 col-md-6 cmb-10">
												<div className="col-auto w-100 form_subTitle">
													<span className="me-2 fontSize-18 color-greyish-brown-two">
														휴대폰 번호
													</span>

													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															name="phoneNum"
															className="border-0 w-100 form-control no-focus form_inputText"
															id="phoneNum"
															placeholder="휴대폰 번호를 입력해 주세요"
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
															name="email"
															className="border-0 w-100 form-control no-focus form_inputText"
															id="email"
															placeholder="답변 받을 이메일 주소를 입력해 주세요"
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
											<div className="col-6 col-md-2 rect-box" id="newfile">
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
													/>
													<label
														htmlFor="agreeCheck"
														className="checkCustom"></label>
												</div>
											</div>
										</div>

										<button
											type="submit"
											className="btn btn-dark registerNextButton w-100 cmb-30"
											style={{ height: '70px' }}
											id="rgPro002_doneUserNumberButton">
											문의 접수
										</button>
									</div>
								</div>
							</div>
							<div
								className="tab-pane fade py-3"
								id="grade"
								role="tabpanel"
								aria-labelledby="grade-tab">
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
													autocomplete="off"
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
													for="qna_etc">
													기타 문의
												</label>
											</div>
										</div>
										<div className="pboard" id="pboard">
											<div className="pboard-item" onClick="updown(this)">
												<div className="item-left">
													<div className="d-flex align-items-center">
														<p className="title"></p>
														{/*undefined*/}
													</div>

													<p className="subtitle">2023. 10. 04</p>
													<p
														className="subtitle"
														style={{ fontWeight: 'bold' }}>
														접수 완료
													</p>
												</div>
												<div className="item-right">
													<button className="updownbtn">
														<img
															className="up"
															src={`${cdnEndpoint}/static/images/down.png`}
															alt="down-icon"
														/>
													</button>
												</div>
												<div className="pboard-subitem">
													<p></p>
												</div>
											</div>
											<div className="pboard-item" onClick="updown(this)">
												<div className="item-left">
													<div className="d-flex align-items-center">
														<p className="title">
															1:1 문의 접수 테스트
														</p>
														{/*undefined*/}
													</div>

													<p className="subtitle">2023. 10. 04</p>
													<p
														className="subtitle"
														style={{ fontWeight: 'bold' }}>
														접수 완료
													</p>
												</div>
												<div className="item-right">
													<button className="updownbtn">
														<img
															className="up"
															src={`${cdnEndpoint}/static/images/down.png`}
															alt="down-icon"
														/>
													</button>
												</div>
												<div className="pboard-subitem">
													<p>1:1 문의 접수 테스트 합니다.</p>
												</div>
											</div>
										</div>
										<div className="pboardcount" id="pboardcount">
											<a href="javascript: void(0)" className="selected">
												1
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}
