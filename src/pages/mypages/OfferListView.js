export const OfferListView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-20">
						<div className="col-auto col-md-6">
							<div className="col-auto fontSize-30 fw-bold cmb-10">
								내 구인/신청 내역
							</div>
							<div className="col-auto fontSize-20 cmb-10">
								작성한 구인 공고의 신청을 확인해보세요
							</div>
						</div>
						<div className="col-12 col-md-6 d-flex align-items-center cmb-10 mb_btn_size">
							<a
								className="btn btn-white-three pb-4 pt-4"
								style={{ width: '80%' }}
								href="recruit_main.html">
								구인공고 바로가기 &gt;
							</a>
						</div>
						{/*<div className="col-12 col-md-6 d-flex align-items-center cmb-10 mb_btn_size"><a className="btn btn-white-three pb-4 pt-4" style="width:80%;" href="<$path?>_request_001.php">구인공고 바로가기 ></a></div> 트렐로 검수사항으로 인해 변경*/}
						<ul className="nav nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<li className="nav-item w-50" role="presentation">
								<a
									className="nav-link cumbw-100 tab-camel active"
									id="tab1-tab"
									data-bs-toggle="tab"
									href="#tab1"
									role="tab"
									aria-controls="tab1"
									aria-selected="true">
									내 구인내역
								</a>
							</li>
							<li className="nav-item w-50" role="presentation">
								<a
									className="nav-link cumbw-100 tab-camel"
									id="tab2-tab"
									data-bs-toggle="tab"
									href="#tab2"
									role="tab"
									aria-controls="tab2"
									aria-selected="false">
									내 신청내역
								</a>
							</li>
						</ul>

						<div className="tab-content" id="myTabContent">
							<div
								className="tab-pane fade show active py-3"
								id="tab1"
								role="tabpanel"
								aria-labelledby="tab1-tab">
								<div className="row cmb-20 position-relative">
									<div className="col-12">
										<div className="border bg-white-two">
											<div className="text-center pt-3 fontSize-16 color-greyish-two">
												2023.10.06
											</div>
											<div className="row align-items-center">
												<div className="col-auto w-100 text-center">
													<span className="fontSize-20 mb-1 mt-1">
														testset
													</span>
													<button
														type="button"
														className="btn btn-secondary rounded-pill"
														style={{ width: '3rem' }}>
														0
													</button>
												</div>
											</div>
											<div className="text-center fontSize-18 pb-3 color-spruce">
												#캐디 #단일계약
											</div>
										</div>
									</div>
									{/*<a href="javascript:void(0)" className="stretched-link"></a>*/}
									<a href="./my_offer_detail.html" className="stretched-link"></a>
								</div>

								<div className="row cmb-20 position-relative">
									<div className="col-12">
										<div className="border bg-white-two">
											<div className="text-center pt-3 fontSize-16 color-greyish-two">
												2023.10.06
											</div>
											<div className="row align-items-center">
												<div className="col-auto w-100 text-center">
													<span className="fontSize-20 mb-1 mt-1">
														test_list_02
													</span>
													<button
														type="button"
														className="btn btn-secondary rounded-pill"
														style={{ width: '3rem' }}>
														0
													</button>
												</div>
											</div>
											<div className="text-center fontSize-18 pb-3 color-spruce">
												#캐디 #단일계약
											</div>
										</div>
									</div>
									{/*<a href="javascript:void(0)" className="stretched-link"></a>*/}
									<a href="./my_offer_detail.html" className="stretched-link"></a>
								</div>
							</div>

							<div
								className="tab-pane fade py-3 active show"
								id="tab2"
								role="tabpanel"
								aria-labelledby="tab2-tab">
								<div className="row cmb-20 position-relative">
									<div className="col-12">
										<div className="border bg-white-two">
											<div className="text-center pt-3 fontSize-16 color-greyish-two">
												2023.10.06
											</div>
											<div className="row align-items-center">
												<div className="col-auto w-100 text-center">
													<span className="fontSize-20 mb-1 mt-1">
														testset
													</span>
													<button
														type="button"
														className="btn btn-danger rounded-pill"
														style={{ width: '3rem' }}>
														1
													</button>
												</div>
											</div>
											<div className="text-center fontSize-18 pb-3 color-spruce">
												#캐디 #단일계약
											</div>
										</div>
									</div>
									{/*<a href="javascript:void(0)" className="stretched-link"></a>*/}
									<a href="./my_offer_detail.html" className="stretched-link"></a>
								</div>

								<div className="row cmb-20 position-relative">
									<div className="col-12">
										<div className="border bg-white-two">
											<div className="text-center pt-3 fontSize-16 color-greyish-two">
												2023.10.06
											</div>
											<div className="row align-items-center">
												<div className="col-auto w-100 text-center">
													<span className="fontSize-20 mb-1 mt-1">
														test_list_02
													</span>
													<button
														type="button"
														className="btn btn-danger rounded-pill"
														style={{ width: '3rem' }}>
														1
													</button>
												</div>
											</div>
											<div className="text-center fontSize-18 pb-3 color-spruce">
												#캐디 #단일계약
											</div>
										</div>
									</div>
									{/*<a href="javascript:void(0)" className="stretched-link"></a>*/}
									<a href="./my_offer_detail.html" className="stretched-link"></a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
