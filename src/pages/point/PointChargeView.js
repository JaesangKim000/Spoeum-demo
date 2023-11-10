export const AgencyManagementView = ({ cndEndpoint, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="fontSize-25 font-M00 color-greyish-brown cmb-30 text-center">
						포인트 충<span onClick="pay_test()">전</span>
					</div>

					<div className="card">
						<div className="card-body">
							<p className="fontSize-18 font-M00 color-greyish-brown-two cmt-30 cmb-30">
								현재 보유 포인트 : 499999791 P
							</p>
							<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

							<div className="row cmb-20" onClick="pc_toggleRadioButton('#point60')">
								<div className="col-6">
									<input type="radio" name="point" id="point50" value="60" />
									<label htmlFor="point60">60 포인트 ( 60 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										60,000 원
									</button>
								</div>
							</div>

							<div className="row cmb-20" onClick="pc_toggleRadioButton('#point100')">
								<div className="col-6">
									<input type="radio" name="point" id="point100" value="100" />
									<label htmlFor="point100">100 포인트 ( 100 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										100,000 원
									</button>
								</div>
							</div>

							<div className="row cmb-20" onClick="pc_toggleRadioButton('#point300')">
								<div className="col-6">
									<input type="radio" name="point" id="point300" value="300" />
									<label htmlFor="point300">300 포인트 ( 300 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										300,000 원
									</button>
								</div>
							</div>

							<div className="row cmb-20" onClick="pc_toggleRadioButton('#point500')">
								<div className="col-6">
									<input type="radio" name="point" id="point500" value="500" />
									<label htmlFor="point500">500 포인트 ( 500 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										500,000 원
									</button>
								</div>
							</div>

							<div className="row cmb-20" onClick="pc_toggleRadioButton('#point700')">
								<div className="col-6">
									<input type="radio" name="point" id="point700" value="700" />
									<label htmlFor="point700">700 포인트 ( 700 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										700,000 원
									</button>
								</div>
							</div>

							<div
								className="row cmb-20"
								onClick="pc_toggleRadioButton('#point1000')">
								<div className="col-6">
									<input type="radio" name="point" id="point1000" value="1000" />
									<label htmlFor="point1000">1000 포인트 ( 1000 P )</label>
								</div>
								<div className="col-6 d-flex justify-content-end">
									<button
										className="btn btn-sm btn-light border neoR00_14_greyish-brown-two"
										type="button">
										1,000,000 원
									</button>
								</div>
							</div>

							<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

							<input type="checkbox" name="agree_tos" id="agree" />
							<label className="fontSize-14 font-L00 ms-1 cmb-30" htmlFor="agree">
								구매 내용을 확인하고 동의 합니다.
							</label>

							<a className="btn btn-dark nextPageButton cmb-30" onClick="pay();">
								포인트 구매
							</a>

							<p className="fontSize-14 font-M00 color-greyish-brown">이용안내</p>
							<p className="fontSize-14 font-L00 color-greyish-brown">
								- 충전한 포인트는 스포이음의 각 서비스에 사용할 수 있습니다.
							</p>
							<p className="fontSize-14 font-L00 color-greyish-brown">
								- 구매 후 7일 이내, 사용하지 않은 포인트는 고객센터를 통해 구매
								취소할 수 있습니다.
							</p>
							<p className="fontSize-14 font-L00 color-greyish-brown">
								- 이벤트 등으로 발생한 포인트는 취소 및 환불 대상이 아닙니다.
							</p>
							<p className="fontSize-14 font-L00 color-greyish-brown">
								- 결제 및 포인트 사용 내역은 내 정보 &gt; 결제&amp;포인트 내역에서
								확인할 수 있습니다.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
