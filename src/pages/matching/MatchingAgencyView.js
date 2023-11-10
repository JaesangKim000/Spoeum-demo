import Link from 'next/link'

export const MatchingAgencyView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap matching form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row align-items-stretch">
						<div className="col-12 col-md-6 cmb-40">
							<div className="card h-100">
								<div className="card-body">
									<div className="row">
										<div className="col-auto cmb-30">
											<div className="pfBox_imageOuter">
												<div className="pfBox_imageSquare mb-3">
													<img
														src={`${cdnEndpoint}/static/images/noImg.png`}
														alt="pfImage"
													/>
												</div>
											</div>
											<a
												href="./my_info.html"
												className="btn btn-sm btn-light w-100 border neoR00_14_greyish-brown-two">
												내정보 수정
											</a>
										</div>
										<div className="col cmb-30">
											<p className="neoM00_20_greyish-brown mb-4">스포이음</p>
											<div className="d-flex align-items-start cmb-15">
												<p className="neoL00_16_greyish-two">법인명</p>
												<p className="neoM00_16_greyish-brown ms-4">
													스포이음5
												</p>
											</div>
											<div className="d-flex align-items-start cmb-15">
												<p className="neoL00_16_greyish-two">
													현재 소속 프로
												</p>
												<p className="neoM00_16_greyish-brown ms-4">1명</p>
											</div>
											<div className="d-flex align-items-start cmb-15">
												<p className="neoL00_16_greyish-two">
													계약 취소 요청
												</p>
												<p className="neoM00_16_greyish-brown ms-4">0건</p>
											</div>
										</div>
									</div>

									<div className="w-100 border-bottom cmb-30"></div>

									<div className="accordion" id="accordion_contractedcaddie">
										<div className="accordion-item mb-3">
											<div
												className="accordion-header"
												id="head_accordion_contractedcaddie_1">
												<button
													className="accordion-button neoM00_20_greyish-brown notFocus p-0"
													type="button"
													data-bs-toggle="collapse"
													data-bs-target="#collapse_contractedcaddie_1"
													aria-expanded="true"
													aria-controls="collapse_contractedcaddie_1">
													&gt; 등록된 선수 계약 정보
												</button>
											</div>
										</div>
										<div
											id="collapse_contractedcaddie_1"
											className="accordion-collapse collapse show border-0"
											aria-labelledby="head_accordion_contractedcaddie_1"
											data-bs-parent="#accordion_contractedcaddie">
											{/*계약된 캐디가 없을 시*/}
											<p className="neoM00_16_greyish-brown text-center">
												계약 정보가 없습니다.
											</p>
											{/*계약된 캐디가 있을 시*/}
											{/*<div className="row">*/}
											{/*    <div className="col-12 col-md-auto cmb-10" onClick="modalOpen(this,'mycaddie')">*/}
											{/*        <div className="pfBox_imageOuter">*/}
											{/*            <div className="pfBox_imageCircle">*/}
											{/*                <img src="${cdnEndpoint}/static/images/noImg.png" alt="pfImage">*/}
											{/*            </div>*/}
											{/*        </div>*/}
											{/*    </div>*/}
											{/*    <div className="col-12 col-md cmb-10">*/}
											{/*        <p className="neoM00_20_greyish-brown mb-4" onClick="modalOpen(this,'mycaddie')">김프로<span className="neoL00_16_greyish-two"> / 12345678</span> ~ 김캐디<span className="neoL00_16_greyish-two"> / 6년</span></p>*/}
											{/*        <div className="d-flex align-items-start cmb-15">*/}
											{/*            <p className="neoL00_16_greyish-two">*/}
											{/*                지급예정 임금*/}
											{/*            </p>*/}
											{/*            <a href="javascript::void(0)" className="neoM00_16_greyish-brown color-camel text-decoration-underline ms-4">123,123,123 원 (매달 31일)</a>*/}
											{/*        </div>*/}
											{/*        <div className="d-flex align-items-start">*/}
											{/*            <p className="neoL00_16_greyish-two text-nowrap">*/}
											{/*                계약정보*/}
											{/*            </p>*/}
											{/*            <p className="neoM00_16_greyish-brown ms-4">*/}
											{/*                제 21회 KPGA 윈터 다이아몬드컵 외 2<br>*/}
											{/*                2020.12.22~2020.12.25*/}
											{/*            </p>*/}
											{/*        </div>*/}
											{/*    </div>*/}
											{/*</div>*/}
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-40">
							{/*full calendar*/}
							<div className="card card-boxShadow h-100">
								<div className="card-body">
									<div
										id="scheduleCalendar"
										className="fc fc-media-screen fc-direction-ltr fc-theme-bootstrap">
										<div className="fc-header-toolbar fc-toolbar">
											<div className="fc-toolbar-chunk">
												<button
													className="fc-prev-button btn btn-primary"
													type="button"
													aria-label="prev">
													<span
														className="fa fa-chevron-left"
														aria-hidden="true"></span>
												</button>
											</div>
											<div className="fc-toolbar-chunk">
												<h2 className="fc-toolbar-title">September 2023</h2>
											</div>
											<div className="fc-toolbar-chunk">
												<button
													className="fc-next-button btn btn-primary"
													type="button"
													aria-label="next">
													<span
														className="fa fa-chevron-right"
														aria-hidden="true"></span>
												</button>
											</div>
										</div>
										<div className="fc-view-harness fc-view-harness-passive">
											<div className="fc-daygrid fc-dayGridMonth-view fc-view">
												<table className="fc-scrollgrid table-bordered">
													<thead>
														<tr className="fc-scrollgrid-section fc-scrollgrid-section-header fc-scrollgrid-section-sticky">
															<td>
																<div className="fc-scroller-harness">
																	<div
																		className="fc-scroller"
																		style={{
																			overflow: 'visible',
																		}}>
																		<table
																			className="fc-col-header"
																			style={{
																				width: '390px',
																			}}>
																			<colgroup></colgroup>
																			<tbody>
																				<tr>
																					<th className="fc-col-header-cell fc-day fc-day-mon">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Mon
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-tue">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Tue
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-wed">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Wed
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-thu">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Thu
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-fri">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Fri
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-sat">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Sat
																							</a>
																						</div>
																					</th>
																					<th className="fc-col-header-cell fc-day fc-day-sun">
																						<div className="fc-scrollgrid-sync-inner">
																							<a className="fc-col-header-cell-cushion">
																								Sun
																							</a>
																						</div>
																					</th>
																				</tr>
																			</tbody>
																		</table>
																	</div>
																</div>
															</td>
														</tr>
													</thead>
													<tbody>
														<tr className="fc-scrollgrid-section fc-scrollgrid-section-body">
															<td>
																<div className="fc-scroller-harness">
																	<div
																		className="fc-scroller"
																		style={{
																			overflow: 'visible',
																		}}>
																		<div
																			className="fc-daygrid-body fc-daygrid-body-unbalanced fc-daygrid-body-natural"
																			style={{
																				width: '390px',
																			}}>
																			<table
																				className="fc-scrollgrid-sync-table"
																				style={{
																					width: '390px',
																				}}>
																				<colgroup></colgroup>
																				<tbody>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-past fc-day-other"
																							data-date="2023-08-28">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										28
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-past fc-day-other"
																							data-date="2023-08-29">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										29
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-past fc-day-other"
																							data-date="2023-08-30">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										30
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-past fc-day-other"
																							data-date="2023-08-31">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										31
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
																							data-date="2023-09-01">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										1
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-past"
																							data-date="2023-09-02">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										2
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-past"
																							data-date="2023-09-03">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										3
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-past"
																							data-date="2023-09-04">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										4
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-past"
																							data-date="2023-09-05">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										5
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-past"
																							data-date="2023-09-06">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										6
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-past"
																							data-date="2023-09-07">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										7
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
																							data-date="2023-09-08">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										8
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-past"
																							data-date="2023-09-09">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										9
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-past"
																							data-date="2023-09-10">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										10
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-past"
																							data-date="2023-09-11">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										11
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-past"
																							data-date="2023-09-12">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										12
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-past"
																							data-date="2023-09-13">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										13
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-past"
																							data-date="2023-09-14">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										14
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
																							data-date="2023-09-15">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										15
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-past"
																							data-date="2023-09-16">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										16
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-past"
																							data-date="2023-09-17">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										17
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-past"
																							data-date="2023-09-18">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										18
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-past"
																							data-date="2023-09-19">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										19
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-past"
																							data-date="2023-09-20">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										20
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-past"
																							data-date="2023-09-21">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										21
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
																							data-date="2023-09-22">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										22
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-past"
																							data-date="2023-09-23">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										23
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-past"
																							data-date="2023-09-24">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										24
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-past"
																							data-date="2023-09-25">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										25
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-past"
																							data-date="2023-09-26">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										26
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-past"
																							data-date="2023-09-27">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										27
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-past"
																							data-date="2023-09-28">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										28
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
																							data-date="2023-09-29">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										29
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-today"
																							data-date="2023-09-30">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										30
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-future fc-day-other"
																							data-date="2023-10-01">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										1
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																					<tr>
																						<td
																							className="fc-daygrid-day fc-day fc-day-mon fc-day-future fc-day-other"
																							data-date="2023-10-02">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										2
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-tue fc-day-future fc-day-other"
																							data-date="2023-10-03">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										3
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-wed fc-day-future fc-day-other"
																							data-date="2023-10-04">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										4
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-thu fc-day-future fc-day-other"
																							data-date="2023-10-05">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										5
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-fri fc-day-future fc-day-other"
																							data-date="2023-10-06">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										6
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sat fc-day-future fc-day-other"
																							data-date="2023-10-07">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										7
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																						<td
																							className="fc-daygrid-day fc-day fc-day-sun fc-day-future fc-day-other"
																							data-date="2023-10-08">
																							<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																								<div className="fc-daygrid-day-top">
																									<a className="fc-daygrid-day-number">
																										8
																									</a>
																								</div>
																								<div className="fc-daygrid-day-events"></div>
																								<div className="fc-daygrid-day-bg"></div>
																							</div>
																						</td>
																					</tr>
																				</tbody>
																			</table>
																		</div>
																	</div>
																</div>
															</td>
														</tr>
													</tbody>
												</table>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="row cmb-40">
						<div className="col-12">
							<div className="card py-0">
								<div className="card-body">
									<div className="row align-items-center">
										<div className="col">
											<input
												type="text"
												name=""
												id="pm001_input_searchPeople"
												className="border-0 p-0 w-100"
												placeholder="찾고 싶은 사람을 키워드로 검색해 보세요."
											/>
										</div>
										<div className="col-auto">
											<i
												className="fas fa-search color-white-three"
												aria-hidden="true"></i>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="row cmb-30">
						<div className="col-12 col-md-4 cmb-10">
							<div className="card card-link">
								<div className="card-body">
									<div className="row align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<img
													src={`${cdnEndpoint}/static/images/pro_main_001_bticn01.png`}
													alt="인재검색"
												/>
											</div>
										</div>
										<div className="col">
											<p className="neoSB00_20_greyish-brown mb-2">
												캐디검색
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												딱 맞는 파트너를 찾는
												<br />
												최고의 방법
											</p>
											<button
												type="button"
												className="btn btn-sm btn-dark form_titleSubButton px-4">
												바로가기 &gt;
											</button>
										</div>
									</div>
								</div>
								<a href="./recruit_request_01.html" className="stretched-link"></a>
							</div>
						</div>

						<div className="col-12 col-md-4 cmb-10">
							<div className="card card-link">
								<div className="card-body">
									<div className="row align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<img
													src={`${cdnEndpoint}/static/images/pro_main_001_bticn02.png`}
													alt="구인공고"
												/>
											</div>
										</div>
										<div className="col">
											<p className="neoSB00_20_greyish-brown mb-2">
												구인공고
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												역제안 방식으로
												<br />
												합리적인 계약
											</p>
											<button
												type="button"
												className="btn btn-sm btn-dark form_titleSubButton px-4">
												바로가기 &gt;
											</button>
										</div>
									</div>
								</div>
								<a href="./recruit_main.html" className="stretched-link"></a>
							</div>
						</div>
						<div className="col-12 col-md-4 cmb-10">
							<div className="card card-link">
								<div className="card-body">
									<div className="row align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<img
													src={`${cdnEndpoint}/static/images/pro_main_001_bticn03.png`}
													alt="슈퍼이음"
												/>
											</div>
										</div>
										<div className="col">
											<p className="neoSB00_20_greyish-brown mb-2">
												슈퍼이음
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												엄선된 업계 최고와의 계약
												<br />
												프리미엄 슈퍼이음
											</p>
											<button
												type="button"
												className="btn btn-sm btn-dark form_titleSubButton px-4">
												바로가기 &gt;
											</button>
										</div>
									</div>
								</div>
								<a href="./super_list.html" className="stretched-link"></a>
							</div>
						</div>
					</div>

					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<div className="card card-link">
								<div className="card-body">
									<div className="row justify-content-center align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<i className="fas fa-search" aria-hidden="true"></i>
											</div>
										</div>
										<div className="col-auto me-4">
											<p className="neoSB00_20_greyish-brown mb-2">
												프로검색
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												딱 맞는 파트너를
												<br />
												찾는 최고의 방법
											</p>
										</div>
										<div className="col-auto ms-4">
											<a
												href="./recruit_request_01.html"
												className="btn btn-sm btn-dark pb-3 pt-3 form_titleSubButton px-4">
												바로가기 &gt;
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="card card-link">
								<div className="card-body">
									<div className="row justify-content-center align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<i className="fas fa-search" aria-hidden="true"></i>
											</div>
										</div>
										<div className="col-auto me-4">
											<p className="neoSB00_20_greyish-brown mb-2">
												구인공고
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												역제안 방식으로
												<br />
												합리적인 계약
											</p>
										</div>
										<div className="col-auto ms-4">
											<a
												href="./recruit_main.html"
												className="btn btn-sm btn-dark pb-3 pt-3 form_titleSubButton px-4">
												바로가기 &gt;
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/*광고*/}
					<div
						id="slidebanner"
						className="carousel slide cmb-50 onlyPc"
						data-bs-ride="carousel">
						<div className="carousel-inner">
							<div className="carousel-item">
								<img
									src={`${cdnEndpoint}/static/images/ti.png`}
									className="d-block w-100"
									alt="img01"
								/>
							</div>
							<div className="carousel-item active">
								<img
									src={`${cdnEndpoint}/static/images/ti02.jpg`}
									className="d-block w-100"
									style={{ height: '162px' }}
									alt="img02"
								/>
							</div>
						</div>
					</div>

					<div
						id="slidebanner"
						className="carousel slide cmb-30 onlyMobile"
						data-bs-ride="carousel">
						<div className="carousel-inner">
							<div className="carousel-item active">
								<img
									src={`${cdnEndpoint}/static/images/ti.png`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img01"
								/>
							</div>
							<div className="carousel-item">
								<img
									src={`${cdnEndpoint}/static/images/ti02.jpg`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img02"
								/>
							</div>
						</div>
					</div>
					{/*광고끝*/}

					<div className="row align-items-center cmb-30">
						<div className="col-12 col-md">
							<p className="neoR00_18_rouge">이달의 추천 캐디</p>
							<p className="neoM00_25_greyish-brown">
								아직 캐디를 구하지 못했다면?{' '}
								<span className="neoR00_18_rouge mobiletxt">지금 계약 가능!</span>
							</p>
						</div>
						<div className="col-12 col-md-auto">
							<select
								className="form-select card rounded-pill px-4 py-2"
								id="filter2"
								onChange="getCaddieList1(4)">
								<option value="0" selected="">
									캐디전체
								</option>
								<option value="1">하우스 캐디</option>
								<option value="2">투어 캐디</option>
							</select>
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-130"
													onClick="toggleLike('130','tahgon@naver.com');"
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
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												3 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													33%{' '}
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">33% </span></p>*/}
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,500,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,500,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="tahgon@naver.com" onClick="modalOpen(this,'suggest')">*/}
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-130"
													onClick="toggleLike('130','tahgon@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												3 년차
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											소속
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												3 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													33%{' '}
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,500,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,500,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="owen7025@naver.com" onClick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="owen7025@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img
											src={`${cdnEndpoint}/static/images/noImg02.png`}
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-184"
													onClick="toggleLike('184','owen7025@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												7 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p> */}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">0% </span></p> */}
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p> */}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=owen7025@naver.com" className="stretched-link"></a> */}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="owen7025@naver.com" onClick="modalOpen(this,'suggest')"> */}
							<div
								className="card"
								data-id="owen7025@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
								<div className="d-flex">
									<div className="cardImage_caddie_mb">
										<img
											src={`${cdnEndpoint}/static/images/noImg02.png`}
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-184"
													onClick="toggleLike('184','owen7025@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												7 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p> */}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p> */}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=owen7025@naver.com" className="stretched-link"></a> */}
							</div>
						</div>
						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="yoonsuk0415@naver.com" onClick="modalOpen(this,'suggest')">*/}
							<div
								className="card"
								data-id="yoonsuk0415@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-313"
													onClick="toggleLike('313','yoonsuk0415@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p> */}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">0% </span></p> */}
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p> */}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,200,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,300,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=yoonsuk0415@naver.com" className="stretched-link"></a> */}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="yoonsuk0415@naver.com" onClick="modalOpen(this,'suggest')"> */}
							<div
								className="card"
								data-id="yoonsuk0415@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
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
											<div className="">
												<img
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-313"
													onClick="toggleLike('313','yoonsuk0415@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p> */}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p> */}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,200,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,300,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=yoonsuk0415@naver.com" className="stretched-link"></a> */}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyPc">
							{/*<div className="card" data-id="zosel6259@naver.com" onClick="modalOpen(this,'suggest')"> */}
							<div
								className="card"
								data-id="zosel6259@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-319"
													onClick="toggleLike('319','zosel6259@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												2 년차
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">소속<span className="color-greyish-brown ms-2">없음</span></p> */}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">0% </span></p> */}
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p> */}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,332,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,443,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=zosel6259@naver.com" className="stretched-link"></a> */}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10 onlyMobile">
							{/*<div className="card" data-id="zosel6259@naver.com" onClick="modalOpen(this,'suggest')"> */}
							<div
								className="card"
								data-id="zosel6259@naver.com"
								onClick="location.href = 'matching_caddie_detail.html'"
								style={{ cursor: 'pointer' }}>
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
													src={`${cdnEndpoint}/static/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-319"
													onClick="toggleLike('319','zosel6259@naver.com');"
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
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP10
											<span className="color-greyish-brown ms-2 me-3">
												0 회
											</span>{' '}
											/{' '}
											<span className="font-L00 fontSize-15 color-greyish-two">
												CUT통과
												<span className="color-greyish-brown ms-2 me-3">
													0%
												</span>{' '}
											</span>
										</p>
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,332,000 원
										</button>{' '}
										<button className="btn btn-light form_titleSubButton radius-5">
											KLPGA / 1,443,000 원
										</button>
									</div>
								</div>
								{/*<a href="caddie_request_detail_001_01.php?id=zosel6259@naver.com" className="stretched-link"></a>*/}
							</div>
						</div>
					</div>

					<div className="d-flex justify-content-center cmb-30">
						<a
							href="agency_caddie_list_001.php"
							className="btn btn-dark border border-greyish-brown font-L00 pb-2 pt-2 fontSize-18 color-white w-100">
							{' '}
							<span className="font-SB00">21명의 캐디</span> 전체보기
						</a>
					</div>

					{/*구인공고 리스트*/}
					<p className="indexScheduleTitle">구인공고 리스트</p>
					<div className="card cmb-30">
						{/*[D] 공고내용 없는 경우*/}
						<div className="card-body">
							<div className="text-center">공고가 없습니다.</div>
						</div>
					</div>
					{/*[D] 공고내용 있는 경우*/}
					<div className="card cmb-30">
						<div className="card-body">
							<a href="./post_apply.html">
								<div className="row cmb-10">
									<div className="col-12 col-md-8 cmb-10">
										<p className="fontSize-14 font-R00 color-greyish-two">
											2023-10-06 김진성
										</p>
										<p className="fontSize-16 font-M00">testset</p>
										<p className="fontSize-14 font-R00 color-greyish-two">
											메뉴톡 KPGA 오픈
										</p>
									</div>
									<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">
										<p className="fontSize-20 font-M00 color-greyish-two">
											경기당{' '}
											<span className="fontSize-20 font-SB00 color-warm-pink">
												900,000
											</span>
										</p>
									</div>

									<div className="w-100 border-bottom"></div>
								</div>
							</a>
							<a href="./post_apply.html">
								<div className="row cmb-10">
									<div className="col-12 col-md-8 cmb-10">
										<p className="fontSize-14 font-R00 color-greyish-two">
											2023-10-06 김진성
										</p>
										<p className="fontSize-16 font-M00">test_list_02</p>
										<p className="fontSize-14 font-R00 color-greyish-two">
											메뉴톡 KPGA 오픈
										</p>
									</div>
									<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">
										<p className="fontSize-20 font-M00 color-greyish-two">
											경기당{' '}
											<span className="fontSize-20 font-SB00 color-warm-pink">
												900,000
											</span>
										</p>
									</div>

									<div className="w-100 border-bottom"></div>
								</div>
							</a>
						</div>
					</div>

					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<Link href={'/about'}>
								<a>
									<div className="bannerWrap cmb-10">
										<img
											className="w-100"
											src={`${cdnEndpoint}/static/images/pro_main_001_banner01.png`}
											alt="pro_main_001_banner01"
										/>
									</div>
								</a>
							</Link>
						</div>
						<div className="col-12 col-md-6 cmb-10">
							<Link href={'/about'}>
								<a>
									<div className="bannerWrap cmb-10">
										<img
											className="w-100"
											src={`${cdnEndpoint}/static/images/pro_main_001_banner02.png`}
											alt="pro_main_001_banner02"
										/>
									</div>
								</a>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
