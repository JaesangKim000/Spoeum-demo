export const ScheduleCheckView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="row cmb-20">
							<div className="col-auto col-md-6">
								<div className="col-auto fontSize-30 cmb-10">
									김진성 님의 일정관리
								</div>
								<div className="col-auto fontSize-20 color-greyish-two cmb-10">
									2023-10-07
								</div>
							</div>
						</div>
						<div className="container indexScheduleBox">
							<div className="row indexScheduleCardRow">
								<div className="col-12 col-md-6">
									<div className="cmb-30 h-100">
										{/*full calendar*/}
										{/*<link href="https://cdn.jsdelivr.net/npm/fullcalendar@5.3.2/main.min.css" rel="stylesheet" />*/}
										{/*<link rel="stylesheet" href="static/css/_fullCalendar.css" />*/}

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
															<h2 className="fc-toolbar-title">
																October 2023
															</h2>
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
																						overflow:
																							'visible',
																					}}>
																					<table
																						className="fc-col-header"
																						style={{
																							width: '558px',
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
																						overflow:
																							'visible',
																					}}>
																					<div
																						className="fc-daygrid-body fc-daygrid-body-unbalanced fc-daygrid-body-natural"
																						style={{
																							width: '558px',
																						}}>
																						<table
																							className="fc-scrollgrid-sync-table"
																							style={{
																								width: '558px',
																							}}>
																							<colgroup></colgroup>
																							<tbody>
																								<tr>
																									<td
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-past fc-day-other"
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
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-past"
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
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-today"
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
																								<tr>
																									<td
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-future"
																										data-date="2023-10-09">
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-future"
																										data-date="2023-10-10">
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
																									<td
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-future"
																										data-date="2023-10-11">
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-future"
																										data-date="2023-10-12">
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
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-future"
																										data-date="2023-10-13">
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
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-future"
																										data-date="2023-10-14">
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
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-future"
																										data-date="2023-10-15">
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
																								</tr>
																								<tr>
																									<td
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-future"
																										data-date="2023-10-16">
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-future"
																										data-date="2023-10-17">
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
																									<td
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-future"
																										data-date="2023-10-18">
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-future"
																										data-date="2023-10-19">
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
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-future"
																										data-date="2023-10-20">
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
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-future"
																										data-date="2023-10-21">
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
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-future"
																										data-date="2023-10-22">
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
																								</tr>
																								<tr>
																									<td
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-future"
																										data-date="2023-10-23">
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-future"
																										data-date="2023-10-24">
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
																									<td
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-future"
																										data-date="2023-10-25">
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-future"
																										data-date="2023-10-26">
																										<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																											<div className="fc-daygrid-day-top">
																												<a className="fc-daygrid-day-number">
																													26
																												</a>
																											</div>
																											<div
																												className="fc-daygrid-day-events"
																												style={{
																													paddingBottom:
																														'25.3906px',
																												}}>
																												<div
																													className="fc-daygrid-event-harness fc-daygrid-event-harness-abs"
																													style={{
																														right: '-239.188px',
																													}}>
																													<a
																														className="fc-daygrid-event fc-daygrid-block-event fc-h-event fc-event fc-event-start fc-event-end fc-event-future"
																														style={{
																															borderColor:
																																'black',
																															backgroundColor:
																																'rgb(100, 149, 237)',
																														}}>
																														<div className="fc-event-main">
																															<div className="fc-event-main-frame">
																																<div className="fc-event-title-container">
																																	<div className="fc-event-title fc-sticky">
																																		백송홀딩스-아시아드CC
																																		부산오픈
																																	</div>
																																</div>
																															</div>
																														</div>
																													</a>
																												</div>
																											</div>
																											<div className="fc-daygrid-day-bg"></div>
																										</div>
																									</td>
																									<td
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-future"
																										data-date="2023-10-27">
																										<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																											<div className="fc-daygrid-day-top">
																												<a className="fc-daygrid-day-number">
																													27
																												</a>
																											</div>
																											<div
																												className="fc-daygrid-day-events"
																												style={{
																													paddingBottom:
																														'25.3906px',
																												}}></div>
																											<div className="fc-daygrid-day-bg"></div>
																										</div>
																									</td>
																									<td
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-future"
																										data-date="2023-10-28">
																										<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																											<div className="fc-daygrid-day-top">
																												<a className="fc-daygrid-day-number">
																													28
																												</a>
																											</div>
																											<div
																												className="fc-daygrid-day-events"
																												style={{
																													paddingBottom:
																														'25.3906px',
																												}}></div>
																											<div className="fc-daygrid-day-bg"></div>
																										</div>
																									</td>
																									<td
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-future"
																										data-date="2023-10-29">
																										<div className="fc-daygrid-day-frame fc-scrollgrid-sync-inner">
																											<div className="fc-daygrid-day-top">
																												<a className="fc-daygrid-day-number">
																													29
																												</a>
																											</div>
																											<div
																												className="fc-daygrid-day-events"
																												style={{
																													paddingBottom:
																														'25.3906px',
																												}}></div>
																											<div className="fc-daygrid-day-bg"></div>
																										</div>
																									</td>
																								</tr>
																								<tr>
																									<td
																										className="fc-daygrid-day fc-day fc-day-mon fc-day-future"
																										data-date="2023-10-30">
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
																										className="fc-daygrid-day fc-day fc-day-tue fc-day-future"
																										data-date="2023-10-31">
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
																										className="fc-daygrid-day fc-day fc-day-wed fc-day-future fc-day-other"
																										data-date="2023-11-01">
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
																										className="fc-daygrid-day fc-day fc-day-thu fc-day-future fc-day-other"
																										data-date="2023-11-02">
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
																										className="fc-daygrid-day fc-day fc-day-fri fc-day-future fc-day-other"
																										data-date="2023-11-03">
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
																										className="fc-daygrid-day fc-day fc-day-sat fc-day-future fc-day-other"
																										data-date="2023-11-04">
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
																										className="fc-daygrid-day fc-day fc-day-sun fc-day-future fc-day-other"
																										data-date="2023-11-05">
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

									{/*<div className="card ">*/}
									{/*    <div className="card-body">*/}
									{/*        <p className="color-greyish-two fontSize-25 font-L00">최근 나의 성적 | <span className="color-spruce text-nowrap">8차 카이도시리즈 카이도 투어챔피언십 with 솔모로 CC </span></p>*/}
									{/*    </div>*/}
									{/*</div>*/}
								</div>

								{/*대회 일정 박스 일정 눌렀을땐 감춰짐*/}
								{/*<div className="col-12 col-md-6"></div>*/}

								<div className="col-12 col-md-6" id="contractInfo">
									{/*[D] 계약한 일정이 없을 경우*/}
									<div className="card">
										<div className="card-body">
											<p className="fontSize-20 color-greyish-brown cmd-30">
												계약된 대회가 없습니다.
											</p>
										</div>
									</div>
									{/*[D] 계약한 일정이 있을 경우*/}
									<div className="card">
										<div className="card-body">
											{/*<input type="hidden" id="contractId" value="" />*/}
											<div className="card cmb-30">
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
																<p className="font-R00 fontSize-13 color-greyish-two mb-1"></p>
																<p className="font-SB00 fontSize-17 color-black mb-2">
																	이챔프
																</p>
															</div>
														</div>
														<p className="font-L00 fontSize-15 color-greyish-two">
															경력
															<span className="color-greyish-brown ms-2 me-3">
																1년
															</span>
														</p>
														<p className="font-L00 fontSize-15 color-greyish-two">
															구단
															<span className="color-greyish-brown ms-2">
																스포이음
															</span>
														</p>
														{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
														<a
															href="tel:"
															className="btn btn-spruce form_titleSubButton radius-5">
															<img
																src={`${cdnEndpoint}/static/images/calendar_002_call_icn.png`}
															/>
															통화
														</a>
													</div>
												</div>
											</div>

											<p className="fontSize-20 color-greyish-brown cmd-30">
												계약 정보
											</p>

											<div className="w-100 border-bottom cmb-30"></div>

											<div className="d-flex align-items-start cmb-15">
												<p className="fontSize-16 neoL00_16_greyish-two">
													계약임금
												</p>
												<p className="neoL00_16_greyish-brown ms-4">
													(경기당) 900,000 원 (세후) / (세후금액) 900,000
													원
												</p>
											</div>
											<div className="d-flex align-items-start cmb-15">
												<p className="fontSize-16 neoL00_16_greyish-two">
													임금지급기간
												</p>
												<p className="neoL00_16_greyish-brown ms-4">
													{/*부산광역시 기장군 일광면 차양길 26 ( 아시아드 )*/}
													2023.11.01 까지
												</p>
											</div>
											<div className="d-flex align-items-start cmb-15">
												<p className="fontSize-16 neoL00_16_greyish-two">
													인센티브
												</p>
												<p className="neoL00_16_greyish-brown ms-4">
													우승: 0%, TOP2~5: 0%, TOP6~10: 0%, CUT통과: 0%
												</p>
											</div>

											{/*<div className="d-flex align-items-start cmb-15">*/}
											{/*    <p className="fontSize-16 neoL00_16_greyish-two">*/}
											{/*        대회장소*/}
											{/*    </p>*/}
											{/*    <p className="neoL00_16_greyish-brown ms-4">*/}
											{/*        부산광역시 기장군 일광면 차양길 26 ( 아시아드 )*/}
											{/*    </p>*/}
											{/*</div>*/}

											<div className="d-flex align-items-start cmb-30">
												<p className="neoL00_16_greyish-two text-nowrap">
													계약기간
												</p>
												<p className="neoM00_16_greyish-brown ms-4">
													2023.10.26 ~ 2023.10.29
												</p>
											</div>
											<div className="d-flex align-items-start cmb-30">
												<p className="neoL00_16_greyish-two text-nowrap">
													대회장소
												</p>
												<p className="neoM00_16_greyish-brown ms-4">
													부산광역시 기장군 일광면 차양길 26 ( 아시아드 )
												</p>
											</div>
											<div className="d-flex align-items-start cmb-30">
												<p className="neoL00_16_greyish-two text-nowrap">
													계약대회
												</p>
												<p className="neoM00_16_greyish-brown ms-4">
													백송홀딩스-아시아드CC 부산오픈
												</p>
											</div>
											<div className="d-flex align-items-start cmb-30">
												<p className="neoL00_16_greyish-two text-nowrap">
													기타
												</p>
												<p className="neoM00_16_greyish-brown ms-4">
													제주대회 출전 시 300,000원
													<br />
													{/*해외대회 출전 시   지급<br>*/}
													스폰서 모자 미착용
												</p>
											</div>

											<p className="fontSize-20 color-greyish-brown cmd-30">
												경기 결과
											</p>

											<div className="w-100 border-bottom cmb-30"></div>
											<div className="d-flex align-items-start cmb-15">
												<p className="fontSize-16 neoL00_16_greyish-two">
													대회 결과 발표 전 입니다
												</p>
											</div>

											<div
												className="d-flex justify-content-center cmb-20"
												id="cancleBox"
												style={{ display: 'block' }}>
												{/*<button className="btn btn-dark border border-greyish-brown font-R00 fontSize-20 color-white w-100 pb-2 pt-2" data-seq="263" data-bs-toggle="modal" data-bs-target="#challengeCancelModal" >대회 취소하기</button>*/}
												<button
													className="btn btn-dark border border-greyish-brown font-R00 fontSize-20 color-white w-100 pb-2 pt-2"
													onclick="showcancelmodal('263','156')">
													계약 취소하기
												</button>
											</div>
										</div>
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
