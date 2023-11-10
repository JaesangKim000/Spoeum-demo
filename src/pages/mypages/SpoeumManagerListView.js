export const SpoeumManagerListView = ({ cndEndpoint, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-10" style={{ fontSize: '3rem' }}>
						슈퍼이음
					</div>
					<p className="fontSize-25 font-L00 color-greyish-brown">
						베태랑 캐디들을 만날 수 있는 가장 빠른 방법, 슈퍼이음을 이용해보세요.
					</p>
					<p className="fontSize-25 font-L00 color-greyish-brown cmb-30">
						업계 최고 경력의 캐디들과의 계약을 스포이음 매니저가 직접 중개해드립니다.
					</p>
					<div className="row cmb-30">
						<div className="col-12">
							<div className="card py-0">
								<div className="card-body" style={{ padding: '1rem' }}>
									<div className="row align-items-center">
										<div className="col">
											<input
												type="text"
												name=""
												id="pm001_input_searchcaddie"
												className="border-0 p-0 w-100"
												placeholder="검색어를 입력해 주세요."
											/>
										</div>
										<div className="col-auto">
											<i
												className="fas fa-search color-white-three"
												aria-hidden="true"
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="row cmb-30">
						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem' }}
								aria-label="Default select example"
								id="filter1"
								onChange="getCaddieList();">
								<option selected="">전체</option>
								<option value="1">경력순</option>
								<option value="2">성적순</option>
								<option value="3">주급순</option>
							</select>
						</div>
						<input type="hidden" id="filterHref" value="ß" />

						{/*<div className="col-auto cmb-10">*/}
						{/*    <select className="form-select rounded-pill" style="width:7rem;" aria-label="Default select example" id="filter2" onChange='getCaddieList();'>*/}
						{/*        <option value='0' selected>캐디전체</option>*/}
						{/*        <option value="1">하우스 캐디</option>*/}
						{/*        <option value="2">투어 캐디</option>*/}
						{/*    </select>*/}
						{/*</div>*/}

						<div className="col-auto cmb-10">
							<input
								type="checkbox"
								className="btn-check"
								name="contract"
								id="contractcheck"
								onChange="getSCaddieList()"
								checked=""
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

					<div className="row align-items-center cmb-30" id="scaddieList">
						<div className="col-12 col-md-6 cmb-10 onlyPc">
							<div
								className="card"
								data-id="owen7025@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src={`${cndEndpoint}/static/images/noImg02.png`}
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
													정윤환
												</p>
											</div>
											<div className="">
												<img
													src={`${cndEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('owen7025@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												7년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										{/*<<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							<div
								className="card"
								data-id="owen7025@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src={`${cdnEndpoint}/images/noImg02.png`}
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
													정윤환
												</p>
											</div>
											<div className="">
												<img
													src={`${cndEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('owen7025@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												7년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							<div
								className="card"
								data-id="leehs0421@nate.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src={`${cndEndpoint}/static/images/noImg02.png`}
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
													이윤상
												</p>
											</div>
											<div className="">
												<img
													src={`${cndEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('leehs0421@nate.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												13년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												보이스캐디
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							<div
								className="card"
								data-id="leehs0421@nate.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src={`${cndEndpoint}/static/images/noImg02.png`}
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
													이윤상
												</p>
											</div>
											<div className="">
												<img
													src={`${cndEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('leehs0421@nate.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												13년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												보이스캐디
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							<div
								className="card"
								data-id="danny01kim@gmail.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src={`${cndEndpoint}/static/images/noImg02.png`}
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
													김동환
												</p>
											</div>
											<div className="">
												<img
													src={`${cndEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('danny01kim@gmail.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												8년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							<div
								className="card"
								data-id="danny01kim@gmail.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src={`${cndEndpoint}/static/images/noImg02.png`}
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
													김동환
												</p>
											</div>
											<div className="">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													onClick="toggleLike('danny01kim@gmail.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												8년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
