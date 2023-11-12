export const ResetPasswordView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap find_info form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<p className="form_topTitle">비밀번호 재설정</p>

						<div className="card">
							<div className="card-body">
								<input type="hidden" name="userType" value="" />
								<div className="row">
									<div className="col cmt-30">
										<div className="findId_inputBox cmb-30">
											<label
												htmlFor="findId_name"
												className="form-label cmb-10">
												비밀번호를 입력해 주세요
											</label>

											<input
												type="password"
												name="name"
												className="form-control underbarInput cmb-10"
												id="newPw1"
												placeholder="새 비밀번호를 입력해 주세요."
												required=""
											/>

											<input
												type="password"
												name="name"
												className="form-control underbarInput"
												id="newPw2"
												placeholder="새 비밀번호를 한번 더 입력해 주세요."
												required=""
											/>
										</div>
									</div>
								</div>
								<div>
									{/*<button type="button" className="btn btn-dark cmt-20 findAccountButton" id="findId_nextButton" style="margin-bottom: 2.19rem;" data-bs-toggle="modal" data-bs-target="#findIdModal">비밀번호 설정</button>*/}
									<button
										className="btn btn-dark cmt-20 findAccountButton"
										onClick="changePw()">
										비밀번호 변경하기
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
