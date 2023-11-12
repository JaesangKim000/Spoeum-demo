export const InterestedHumanResourcesView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap pro_form form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30 pro_my_title_text">관심 인재</div>

					<div className="row cmb-30">
						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem' }}
								aria-label="Default select example">
								<option selected="">전체</option>
								<option value="1">경력순</option>
								<option value="2">성적순</option>
								<option value="3">주급순</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem' }}
								aria-label="Default select example">
								<option selected="">캐디전체</option>
								<option value="1">하우스 캐디</option>
								<option value="2">투어 캐디</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<input
								type="checkbox"
								className="btn-check"
								name="contract"
								id="contractcheck"
								autoComplete="off"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheck">
								계약중
							</label>
						</div>
					</div>

					<div className="row align-items-center cmb-30" id="caddieList">
						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="tahgon@naver.com" onClick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="tahgon@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src="upload/userImage/tahgon_naver.com/profileImg_2021-03-20_223217.jpeg"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													정재곤
												</p>
											</div>
											<div className="">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-02.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onClick="toggleLike('6','tahgon@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												3 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,500,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="tahgon@naver.com" onclick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="tahgon@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src="upload/userImage/tahgon_naver.com/profileImg_2021-03-20_223217.jpeg"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													정재곤
												</p>
											</div>
											<div className="">
												<img
													src={`
														'${cdnEndpoint}/static/images/pro-main-001-like-02.png'
													`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onClick="toggleLike('6','tahgon@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												3 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,500,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="yoonsuk0415@naver.com" onclick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="yoonsuk0415@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style="cursor: pointer">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src="upload/userImage/yoonsuk0415_naver.com/profileImg_2022-03-15_154624.png"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													장윤석
												</p>
											</div>
											<div className="">
												<img
													src={`
														'${cdnEndpoint}/static/images/pro-main-001-like-02.png'
													`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onClick="toggleLike('6','yoonsuk0415@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,200,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=yoonsuk0415@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="yoonsuk0415@naver.com" onclick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="yoonsuk0415@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style="cursor: pointer">
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src="upload/userImage/yoonsuk0415_naver.com/profileImg_2022-03-15_154624.png"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													장윤석
												</p>
											</div>
											<div>
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-02.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onClick="toggleLike('6','yoonsuk0415@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,200,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=yoonsuk0415@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="zosel6259@naver.com" onClick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="zosel6259@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style="cursor: pointer">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src="upload/userImage/zosel6259_naver.com/profileImg_2022-03-15_130540.jpg"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													서길용
												</p>
											</div>
											<div className="">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-02.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onClick="toggleLike('6','zosel6259@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,332,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=zosel6259@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="zosel6259@naver.com" onClick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="zosel6259@naver.com"
								onclick="location.href = 'matching_caddie_detail.html'"
								style="cursor: pointer">
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src="upload/userImage/zosel6259_naver.com/profileImg_2022-03-15_130540.jpg"
											alt="profileImage"
										/>
									</div>
									<div className="card-body mobile-card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													서길용
												</p>
											</div>
											<div className="">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-02.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-6"
													onclick="toggleLike('6','zosel6259@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<br />
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,332,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=zosel6259@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
