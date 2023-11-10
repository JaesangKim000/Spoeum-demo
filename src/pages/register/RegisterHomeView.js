export const RegisterHomeView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap register_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="loginLogoBox">
							<img
								src={`${cdnEndpoint}/static/images/splash_001_logo.png`}
								alt="SPOEUM"
							/>
						</div>
						<p className="rg001_title_1">국내 유일 매칭 서비스</p>
						<p className="rg001_title_2">
							골퍼를 위한 플랫폼, <strong>스포이음</strong> 입니다.
						</p>
						<p className="rg001_radioTitle">회원 분류를 선택해 주세요.</p>
						<div className="row">
							<div className="col-6">
								<div className="rg001_radioBox">
									<input
										className="form-check-input"
										type="radio"
										name="userType"
										id="userType1"
										value="tourPro"
									/>
									<label className="form-check-label" htmlFor="userType1">
										<div className="rg001_labelBox">
											<img
												src={`${cdnEndpoint}/static/images/register_001_icn01.png`}
												alt="tourPro"
											/>
											<p>투어 프로</p>
										</div>
									</label>
								</div>
							</div>
							<div className="col-6">
								<div className="rg001_radioBox">
									<input
										className="form-check-input"
										type="radio"
										name="userType"
										id="userType3"
										value="tourcaddie"
									/>
									<label className="form-check-label" htmlFor="userType3">
										<div className="rg001_labelBox">
											<img
												src={`${cdnEndpoint}/static/images/register_001_icn03.png`}
												alt="tourcaddie"
											/>
											<p>투어 캐디</p>
										</div>
									</label>
								</div>
							</div>
							<div className="col-6">
								<div className="rg001_radioBox">
									<input
										className="form-check-input"
										type="radio"
										name="userType"
										id="userType4"
										value="housecaddie"
									/>
									<label className="form-check-label" htmlFor="userType4">
										<div className="rg001_labelBox">
											<img
												src={`${cdnEndpoint}/static/images/register_001_icn04.png`}
												alt="housecaddie"
											/>
											<p>하우스 캐디</p>
										</div>
									</label>
								</div>
							</div>
							<div className="col-6">
								<div className="rg001_radioBox">
									<input
										className="form-check-input"
										type="radio"
										name="userType"
										id="userType5"
										value="agency"
									/>
									<label className="form-check-label" for="userType5">
										<div className="rg001_labelBox">
											<img
												src={`${cdnEndpoint}/static/images/register_001_icn05.png`}
												alt="agency"
											/>
											<p>에이전시</p>
										</div>
									</label>
								</div>
							</div>
							<div className="col-12">
								<button
									type="button"
									className="btn btn-dark registerNextButton"
									id="rg001_nextButton">
									다음 단계로
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
