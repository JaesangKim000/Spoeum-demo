export const FindIdView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap find_info form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<p className="form_topTitle">아이디 / 비밀번호 찾기</p>
						<div className="card">
							<div className="card-body">
								<input type="hidden" name="userType" value="" />

								<div className="row">
									<div className="col cmt-30">
										<div className="findId_inputBox cmb-30">
											<label
												htmlFor="rg002_name"
												className="form-label cmb-10">
												이름
											</label>

											<input
												type="text"
												name="name"
												className="form-control underbarInput"
												id="rg002_name"
												placeholder="이름을 입력해 주세요."
												required=""
											/>
										</div>
									</div>
								</div>

								<div className="findId_inputBox cmb-20">
									<label
										htmlFor="findId_phoneNumber"
										className="form-label cmb-10">
										전화번호
									</label>
									<div className="d-flex justify-content-between cmb-10 w-100">
										<div className="w-100 me-2">
											<div className="d-flex align-items-start pe-0">
												<input type="hidden" id="cNum2" />
												<input
													type="tel"
													name="phoneNumber"
													className="form-control underbarInput px-2"
													id="phoneNumber"
													placeholder="휴대폰 번호를 입력해 주세요."
													required=""
												/>
											</div>
										</div>
										<button
											type="button"
											name="sendCerificationNumber"
											className="btn btn-outline-dark findId_certButton text-nowrap"
											id="sendCerificationNumber">
											인증번호 전송
										</button>
									</div>

									<div className="d-flex justify-content-between cmb-10 w-100">
										<div className="w-100 me-2">
											<div className="d-flex align-items-start pe-0">
												<input
													type="text"
													name="certificationNum"
													className="form-control underbarInput px-2"
													id="certification"
													placeholder="인증번호를 입력해 주세요."
													required=""
												/>
											</div>
										</div>
										<button
											type="button"
											name="checkCertification"
											className="btn btn-outline-dark findId_certButton text-nowrap"
											id="checkCertification">
											인증번호 확인
										</button>
									</div>

									<div className="d-flex mt-2 justify-content-between certificationCheckBox">
										<div className="certificationTime col-auto">3:00</div>
										<div className="certificationText col-auto">
											<span className="findIdTextFix">
												<img
													src={`${cdnEndpoint}/static/images/id_find_001_exicn01.png`}
													alt="img"
												/>
												인증번호를 다시 입력해 주세요.
											</span>
										</div>
									</div>
								</div>

								{/*<div>*/}
								{/*    <form id="changePw" onSubmit="return false" className="needs-validation" noValidate>*/}
								{/*        <input type="checkbox" style="display: none" name="certSuccess" id="certSuccess">*/}
								{/*            <input className="btn btn-dark findAccountButton" type="submit" value="비밀번호 재설정"></input>*/}
								{/*    </form>*/}
								{/*</div>*/}

								<div>
									<button
										type="button"
										name="changepwBtn"
										className="btn btn-dark findAccountButton"
										id="changePw_nextButton"
										style={{ marginBottom: '2.19rem' }}>
										본인 확인
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
