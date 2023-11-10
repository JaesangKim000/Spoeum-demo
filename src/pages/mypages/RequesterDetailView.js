export const RequesterDetailView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<div className="card">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src={`${cdnEndpoint}/static/images/noImg02.png`}
											alt="profileImage"
										/>
									</div>
									<div className="card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													테스트
												</p>
											</div>
											<div className="pe-none">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
												/>
											</div>
										</div>

										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												0년
											</span>{' '}
											소속
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										{/*<p class="font-L00 fontSize-15 color-greyish-two">경력<span class="color-greyish-brown ms-2 me-3">0년</span>소속<span class="color-greyish-brown ms-2"></span></p>*/}
										<p className="font-L00 fontSize-15 color-greyish-two mb-2">
											CUT통과<span className="color-greyish-brown">95%</span>
										</p>
									</div>
								</div>
								{/*<a href="javascript:void(0)" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end">
								<div className="col">
									<button
										className="btn pb-4 pt-4 btn-dark w-100"
										data-bs-toggle="modal"
										data-bs-target="#deleteModal">
										수락하기
									</button>
								</div>
							</div>
						</div>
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
								계약 정보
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
								성적/경력
							</a>
						</li>
					</ul>
					<div className="tab-content" id="myTabContent">
						<div
							className="tab-pane fade py-3 active show"
							id="contract"
							role="tabpanel"
							aria-labelledby="contract-tab">
							<p className="form_title">계약정보</p>
							<div className="card cmb-30">
								<div className="card-body">
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													임금 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수3.3%
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													세전
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													인센티브 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수,협회별 특별회비(KLPGA: 6%, KPGA:
														6.7%)
													</span>
												</div>
												<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													임금 지급 방식
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													경기당
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													주급
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-spruce text-lg-end text-sm-left">
													900,000원
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													인센티브
												</div>
												<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													우승: 10%, TOP2~10: 5%, CUT 통과: 0%
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													업무 외 비용
												</div>
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													제주 대회 출전시: 미지원
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													입회년도
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left"></div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													선수 스폰서 모자 착용 가능 여부
												</div>
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													미착용
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6 cm-border-right">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													미팅 희망 시간{' '}
													<span style={{ fontSize: '0.875rem' }}>
														티타임 전 기준
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													90분
												</div>
											</div>
										</div>
										<div class="col-12 col-md-6">
											<div class="row mbcmb-10">
												<div class="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													미팅 장소
												</div>
												<div class="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													골프연습장
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div
							class="tab-pane fade py-3"
							id="grade"
							role="tabpanel"
							aria-labelledby="grade-tab">
							<p class="form_title cmb-10">주요 이력</p>
							<div class="card cmb-30">
								<div class="card-body">
									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											현대해상 제네시스 인비테이셔널
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2016.10.06 ~ 2016.10.09{' '}
											<span class="ms-2 me-2">전체성적:206</span>
											<span class="ms-2 me-2">순위:T5</span>
										</p>
									</div>

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											현대해상 제네시스 인비테이셔널
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2016.10.06 ~ 2016.10.09{' '}
											<span class="ms-2 me-2">전체성적:206</span>
											<span class="ms-2 me-2">순위:T5</span>
										</p>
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
