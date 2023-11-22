import React, { useState } from 'react'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'

export const ReceiveProposalView = ({ ...props }) => {
	const [tabKey, setTabKey] = useState('SENT')

	const handleProposalTabSelect = (key) => {
		setTabKey(key)
	}

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<div className="card">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img src={`/images/noImg02.png`} alt="profileImage" />
									</div>
									<div className="card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													프로
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													김진성
												</p>
											</div>
											<div className="pe-none">
												<img
													src={`/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												16 년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											메인스폰서
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											에이전시
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<div>
											<p className="font-L00 fontSize-15 color-greyish-two">
												TOP10{' '}
												<span className="color-greyish-brown">준비 중</span>
												<span className="font-L00 fontSize-15 color-greyish-two mb-2">
													<span className="color-greyish-brown">/</span>{' '}
													CUT통과{' '}
													<span className="color-greyish-brown">
														준비 중
													</span>
												</span>
											</p>
										</div>
									</div>
								</div>
								<a href="javascript:void(0)" className="stretched-link"></a>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end"></div>
						</div>
					</div>

					<p className="form_title cmt-10">기본정보</p>
					<div className="card cmb-30">
						<div className="card-body">
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약유형
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00">
									단기계약
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약기간
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00 me-2">
									2023-11-02 ~ 2023-11-05(총 1경기){' '}
									<button
										type="button"
										className="btn btn-light form_titleSubButton"
										data-bs-toggle="modal"
										data-bs-target="#challengeListModal">
										목록보기
									</button>
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									본문
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00"></div>
							</div>
						</div>
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleProposalTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'SENT'} className="cumbw-100 tab-camel">
									제안한 계약 조건
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'RECEIVED'} className="cumbw-100 tab-camel">
									회신받은 제안
								</Nav.Link>
							</Nav.Item>
						</Nav>
					</Tab.Container>

					<ul className="nav nav-tabs nav-tabs-camel" id="myTab" role="tablist">
						<li className="nav-item w-50" role="presentation">
							<a
								className="nav-link cumbw-100 tab-camel"
								id="contract-tab"
								data-bs-toggle="tab"
								href="#contract"
								role="tab"
								aria-controls="contract"
								aria-selected="false">
								제안한 계약 조건
							</a>
						</li>
						<li className="nav-item w-50" role="presentation">
							<a
								className="nav-link cumbw-100 tab-camel active"
								id="grade-tab"
								data-bs-toggle="tab"
								href="#grade"
								role="tab"
								aria-controls="grade"
								aria-selected="true">
								회신받은 제안
							</a>
						</li>
					</ul>
					<div className="tab-content" id="myTabContent">
						<div
							className="tab-pane fade py-3"
							id="contract"
							role="tabpanel"
							aria-labelledby="contract-tab">
							<p className="form_title">계약정보</p>

							<div className="card cmb-30" style={{ position: 'relative' }}>
								<div className="non-div">보낸 제안이 없습니다.</div>
								<div className="card-body">
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													임금 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수3.3%
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													주급
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">
													900,000원
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													임금 지급 방식
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													경기당
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													인센티브 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수,협회별 특별회비(KLPGA: 6%, KPGA:
														6.7%)
													</span>
												</div>
												<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													인센티브
												</div>
												<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													우승: 10%, TOP2~10: 5%, CUT 통과: 0%
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													업무 외 비용
												</div>
												<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													제주 대회 출전시: 300,000원, 해외 출전시:
													항공료,숙박비
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div
							className="tab-pane fade py-3 active show"
							id="grade"
							role="tabpanel"
							aria-labelledby="grade-tab">
							<p className="form_title">계약정보</p>

							<div className="card cmb-30" style={{ position: 'relative' }}>
								<div className="non-div d-none">회신받은 제안이 없습니다.</div>
								<div className="card-body">
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													임금 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수3.3%
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													주급
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">
													900,000원
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													임금 지급 방식
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													경기당
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													인센티브 세금포함 여부{' '}
													<span style={{ fontSize: '0.875rem' }}>
														원천징수,협회별 특별회비(KLPGA: 6%, KPGA:
														6.7%)
													</span>
												</div>
												<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													인센티브
												</div>
												<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													우승: 10%, TOP2~10: 5%, CUT 통과: 0%
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
													업무 외 비용
												</div>
												<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
													제주 대회 출전시: 300,000원, 해외 출전시:
													항공료,숙박비
												</div>
											</div>
										</div>
									</div>

									{/*<div className="row">*/}
									{/*    <div className="col-12 col-md-6 ">*/}
									{/*        <div className="row mbcmb-10 cm-border-right">*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">임금 세금포함 여부 <span style="font-size:0.875rem">원천징수3.3%</span></div>*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">세후</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10">*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">주급</div>*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">900,000원</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}
									{/*<div className="row">*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10 cm-border-right">*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">임금 지급 방식</div>*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">경기당</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10">*/}
									{/*            <div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">인센티브 세금포함 여부 <span style="font-size:0.875rem">원천징수,협회별 특별회비(KLPGA: 6%, KPGA: 6.7%)</span></div>*/}
									{/*            <div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">세후</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}
									{/*<div className="row">*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10 cm-border-right">*/}
									{/*            <div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">인센티브</div>*/}
									{/*            <div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">우승: %, TOP3~5: %, TOP6~10: %, CUT통과: %</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10">*/}
									{/*            <div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">업무 외 비용</div>*/}
									{/*            <div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">제주 대회 출전시: 300,000원, 해외 출전시: 항공료,숙박비</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}

									{/*<div className="row">*/}
									{/*    <div className="col-12 col-md-6 cm-border-right">*/}
									{/*        <div className="row mbcmb-10">*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">미팅 희망 시간 <span style="font-size:0.875rem">티타임 전 기준</span></div>*/}
									{/*            <div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">90분</div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6">*/}
									{/*        <div className="row mbcmb-10">*/}
									{/*            <div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">미팅 장소</div>*/}
									{/*            <div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left"></div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}
								</div>
							</div>
						</div>
						<div className="row">
							<div className="col-12 col-md-6">
								<button
									className="btn pb-4 pt-4 btn-danger w-100 cmb-10"
									data-bs-toggle="modal"
									data-bs-target="#refusalModal">
									거절하기
								</button>
							</div>
							<div className="col-12 col-md-6">
								<a
									href="./negotiation_detail.html"
									className="btn pb-4 pt-4 btn-spruce w-100 cmb-10">
									협상시도
								</a>
							</div>
						</div>
						<a
							className="btn pb-4 pt-4 btn-dark w-100 cmb-30"
							href="./matching_complete.html">
							수락하기
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
