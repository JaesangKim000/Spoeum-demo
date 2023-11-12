export const MyInfoView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap form_page pro_form register_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="form_mw-662">
						<form
							action=""
							method="post"
							encType="multipart/form-data"
							className="needs-validation"
							id="form_matchingPro">
							<p className="form_topTitle">정보수정</p>
							<div className="card">
								<div className="card-body">
									<div className="d-flex justify-content-center cmb-30 cmt-10">
										<div className="inner-left">
											<img
												src={`${cdnEndpoint}/static/images/register-pro-001-nopictur.png`}
												alt="register-pro-001-nopictur"
												id="userProfileIMG"
											/>
											<label
												className="floatbtn"
												htmlFor="userProfileImageChange">
												<img
													src={`${cdnEndpoint}/static/images/register-pro-001-editicn.png`}
													alt="register-pro-001-editicn"
												/>
												<input
													type="file"
													name="profileImg"
													accept=".jpeg, .jpg, .png, .gif"
													id="userProfileImageChange"
													style={{ display: 'none' }}
												/>
											</label>
										</div>
									</div>

									<p className="form_title cmb-10">* 아이디(이메일)</p>

									<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
										<div className="border-bottom w-100 me-2">
											<div className="d-flex align-items-center form-control border-0 inputText pe-0">
												<p>
													<span className="">rlawls1220@naver.com</span>
												</p>
											</div>
										</div>
									</div>

									<div className="form-group custom-from-group2 cmb-30">
										<label className="form_title underline me-2">
											* 비밀번호
										</label>
										<button
											type="button"
											className="btn btn-light form_titleSubButton"
											data-bs-toggle="modal"
											data-bs-target="#changepwModal">
											변경하기
										</button>
									</div>

									<div className="row cmb-30">
										<div className="col-12 col-md-4">
											<div className="reg_inputBox">
												<label htmlFor="name" className="form-label">
													* 이름
												</label>
												<div className="d-flex">
													<input
														type="text"
														name="name"
														className="form-control underbarInput"
														id="rg002_name"
														placeholder="이름을 입력해 주세요."
														data-message="이름을 입력해 주세요."
														value="김진성"
														required=""
													/>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-8">
											<div className="reg_inputBox">
												<label htmlFor="englishName" className="form-label">
													* 영문 이름
												</label>
												<div className="d-flex">
													<input
														type="text"
														name="lastName"
														className="form-control underbarInput me-2"
														id="rg_pro_lastName"
														placeholder="성"
														data-message="영문 성을 입력해 주세요."
														value="Kim"
														required=""
													/>
													<input
														type="text"
														name="firstName"
														className="form-control underbarInput ms-2"
														id="rg_pro_firstName"
														placeholder="이름"
														data-message="영문 이름을 입력해 주세요."
														value="Jinsund"
														required=""
													/>
												</div>
											</div>
										</div>
									</div>

									<div className="form-group custom-from-group2 cmb-30">
										<label className="form_title underline me-2">
											* 전화번호
										</label>
										<button
											type="button"
											className="btn btn-light form_titleSubButton"
											data-bs-toggle="modal"
											data-bs-target="#changephoneModal">
											변경하기
										</button>
									</div>

									{/*[s/D] 프로 계정일 경우만 보임*/}
									<div className="row cmb-20">
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													* 투어
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															name="tour"
															className="border-0 w-100 form-control no-focus inputText text-end bg-white"
															id="tour_type"
															onKeyUp="input_validation(this, `closest('.border-bottom')`);"
															value="KPGA"
															readOnly=""
														/>
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													* 정회원 번호
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															name="userNumber"
															className="border-0 w-100 form-control no-focus inputText text-end bg-white"
															id="userNumber"
															onKeyUp="input_validation(this, `closest('.border-bottom')`);"
															value="0875"
															readOnly=""
														/>
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													메인 스폰서
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															name="mainSponsor"
															className="border-0 w-100 form-control no-focus inputText text-end"
															id="main_spon"
															value=""
														/>
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													에이전시
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															name="agency"
															className="border-0 w-100 form-control no-focus inputText text-end"
															id="agen"
															value=""
														/>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div className="form-group custom-from-group2">
										<label
											className="form_title underline"
											style={{ marginRight: '10px' }}>
											* 사업자 등록증
										</label>
										<button type="button" data-bs-target="#addSBPRModal">
											수정하기
										</button>
										<input
											type="hidden"
											id="tochange-blicense"
											name="rgPro002_file_SBPR"
										/>
									</div>
									<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
										<div className="border-bottom w-100 me-2">
											<div className="d-flex align-items-center pe-0">
												<p>
													<input
														type="text"
														className="form-control border-0"
														id="rgPro002_ceoName"
														name="ceoName"
														value=""
													/>
												</p>
											</div>
										</div>
									</div>
									{/*[e/D] 프로 계정일 경우만 보임*/}
									<div className="rg002_agreeBox">
										<button
											className="btn btn-link"
											type="button"
											data-bs-toggle="modal"
											data-bs-target="#serviceAlertModal">
											서비스 알림 동의
										</button>
										<div className="form-check form-switch d-flex align-items-center">
											<input
												type="checkbox"
												id="rg002_checkServiceAgreeInput"
												name="service_agreement"
												className="d-none"
												value="Y"
												checked=""
											/>
											<img
												src={`
													'${cdnEndpoint}/static/images/register-pro-001-checkbox-bk.png'
												`}
												alt="checkAgree"
												id="rg002_checkServiceAgreeImg"
											/>
										</div>
									</div>

									<div className="row justify-content-between align-items-center cmb-30 ms-0 me-0">
										<label className="col-auto del_label p-0">회원 탈퇴</label>
										<button
											type="button"
											className="btn btn-light form_titleSubButton"
											style={{ width: '4.5rem' }}
											data-bs-toggle="modal"
											data-bs-target="#withdrawBtnModal">
											탈퇴하기
										</button>
										<input type="hidden" id="withdraw" name="withdraw" />
									</div>

									<button
										type="button"
										className="btn btn-dark nextPageButton"
										onClick="updateInfo(this)">
										저장하기
									</button>
									{/*this를 주고 함수에서 매개변수로 받아서 사용*/}
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}
