import React, { useEffect, useState } from 'react'

export const MatchingCaddieDetailView = ({ API_ENDPOINT, ...props }) => {
    
   return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<div className="card">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img src="../images/profile_test.jpeg" alt="profileIma" />
									</div>
									<div className="card-body">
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
													src="../images/pro-main-001-like-01.png"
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
												3 년
											</span>
										</p>

										{/*투어/하우스 구분*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										{/*<p class="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span class="color-greyish-brown">-%</span></p>*/}

										{/*주급/일급 표시 구분*/}
									</div>
								</div>
								{/*<a href="javascript:void(0)" className="stretched-link" />*/}
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end">
								<div className="col">
									<a
										className="btn pb-4 pt-4 btn-dark w-100"
										href="javascript:void(0);">
										제안하기
									</a>
								</div>
							</div>
						</div>
					</div>
					<ul className="nav nav-tabs nav-tabs-camel" id="myTab" role="tablist">
						<li className="nav-item" role="presentation" style="width: 33%">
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
						<li className="nav-item" role="presentation" style="width: 33%">
							<a
								className="nav-link cumbw-100 tab-camel"
								id="schedule-tab"
								data-bs-toggle="tab"
								href="#schedule"
								role="tab"
								aria-controls="schedule"
								aria-selected="true"
								onClick="renderCal()">
								캐디 스케줄
							</a>
						</li>
						<li className="nav-item" role="presentation" style="width: 33%">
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
							className="tab-pane fade show active py-3"
							id="contract"
							role="tabpanel"
							aria-labelledby="contract-tab">
							<p className="form_title">계약정보</p>
							<div className="card cmb-30">
								<div className="card-body">
									{/*<div class="row border">*/}
									{/*    <div class="col">*/}
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													임금 세금포함 여부
													<span style="font-size: 0.875rem">
														원천징수3.3%
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													세후
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													주급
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
													3 경기당
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													인센티브 세금포함 여부
													<span style="font-size: 0.875rem">
														원천징수,협회별 특별회비(KLPGA: 6%, KPGA:
														6.7%)
													</span>
												</div>
												<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													세전
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10 cm-border-right">
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													인센티브
												</div>
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													우승: 10%, TOP3~5: 7%, TOP6~10: 5%, CUT통과: 0%
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													업무 외 비용
												</div>
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													제주 대회 출전시: 200,000원, 해외 출전시: 항공료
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
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													2021
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													선수 스폰서 모자 착용 가능 여부
												</div>
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													착용
												</div>
											</div>
										</div>
									</div>
									<div className="row">
										<div className="col-12 col-md-6 cm-border-right">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													미팅 희망 시간
													<span style="font-size: 0.875rem">
														티타임 전 기준
													</span>
												</div>
												<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													30분
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6">
											<div className="row mbcmb-10">
												<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
													미팅 장소
												</div>
												<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
													클럽하우스
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div
							className="tab-pane fade py-3"
							id="schedule"
							role="tabpanel"
							aria-labelledby="schedule-tab">
							<p className="form_title cmb-10">계약 중인 스케줄 정보</p>
							{/*full calendar*/}
							<link
								href="https://cdn.jsdelivr.net/npm/fullcalendar@5.3.2/main.min.css"
								rel="stylesheet"
							/>
							<link rel="stylesheet" href="../images/_fullCalendar.css" />

							<div className="card card-boxShadow h-100">
								<div className="card-body">
									<div
										id="scheduleCalendar"
										className="fc fc-media-screen fc-direction-ltr fc-theme-bootstrap"></div>
								</div>
							</div>
						</div>
						<div
							className="tab-pane fade py-3"
							id="grade"
							role="tabpanel"
							aria-labelledby="grade-tab">
							<p className="form_title cmb-10">주요 이력</p>
							{/*<[D] 이력이 없는 경우*/}
							<div className="card cmb-30">
								<div className="card-body">경력이 없습니다</div>
							</div>
							{/*[D] 이력이 있는 경우*/}
							<div className="card cmb-30">
								<div className="card-body">
									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											LG SIGNATURE 플레이어스 챔피언십
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-11-05 ~ 2020-11-08
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:79</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											비즈플레이 전자신문 오픈 with 타미우스CC
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-10-22 ~ 2020-10-25
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:85</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											제네시스 챔피언십
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-10-08 ~ 2020-10-11
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:63</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											현대해상 최경주 인비테이셔널
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-09-24 ~ 2020-09-27
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:66</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											제36회 신한동해오픈
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-09-10 ~ 2020-09-13
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:136</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											헤지스골프 KPGA오픈 with 일동레이크골프클럽
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-08-27 ~ 2020-08-30
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:114</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											제39회 GS칼텍스 매경오픈
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-08-21 ~ 2020-08-23
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:79</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											제63회 KPGA 선수권대회 with A-ONE CC
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-08-06 ~ 2020-08-09
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:152</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											KPGA 오픈 with 솔라고CC
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-07-16 ~ 2020-07-19
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:127</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											KPGA 군산CC 오픈
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-07-09 ~ 2020-07-12
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:87</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											우성종합건설 아라미르CC 부산경남오픈
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2020-07-02 ~ 2020-07-05
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:147</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											제네시스 챔피언십
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2019-10-10 ~ 2019-10-13
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:29</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											현대해상 최경주 인비테이셔널
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2019-10-03 ~ 2019-10-06
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span className="ms-2 me-2">순위:85</span>
										</p>
									</div>
									<br />

									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											2019 DGB금융그룹 Volvik 대구경북오픈
											<br />
										</p>
										<p className="indexScheduleSubtitle">
											2019-09-26 ~ 2019-09-29
											<span className="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:106</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제35회 신한동해오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-09-19 ~ 2019-09-22
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:107</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											우성종합건설 아라미르CC 부산경남오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-08-29 ~ 2019-09-01
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:33</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제62회 KPGA 선수권대회 with A-ONE CC
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-06-27 ~ 2019-06-30
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:24</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											코오롱 제62회 한국오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-06-20 ~ 2019-06-23
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:24</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											KEB하나은행 인비테이셔널
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-06-13 ~ 2019-06-16
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:33</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제10회 데상트코리아 먼싱웨어 매치플레이
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-06-06 ~ 2019-06-09
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:17</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											KB금융 리브챔피언십
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-05-23 ~ 2019-05-26
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:3</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											SK telecom OPEN 2019
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-05-16 ~ 2019-05-19
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:105</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제2회 휴온스 엘라비에 셀러브리티 프로암
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-05-09 ~ 2019-05-12
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:37</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제38회 GS칼텍스 매경오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-05-02 ~ 2019-05-05
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:18</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											NS홈쇼핑 군산CC 전북오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-04-25 ~ 2019-04-28
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:6</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제15회 DB손해보험 프로미 오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2019-04-18 ~ 2019-04-21
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:116</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											골프존 · DYB교육 투어챔피언십
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-11-08 ~ 2018-11-11
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:55</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											A+라이프 효담 제주오픈 with MTN
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-11-01 ~ 2018-11-04
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:53</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											현대해상 최경주 인비테이셔널
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-10-25 ~ 2018-10-28
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:49</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											휴온스 셀러브리티 프로암
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-09-20 ~ 2018-09-23
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:2</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											2018 DGB금융그룹 대구경북오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-08-30 ~ 2018-09-02
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:26</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											동아회원권그룹 부산오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-08-16 ~ 2018-08-19
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:14</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											NS홈쇼핑 군산CC 전북오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-07-05 ~ 2018-07-08
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:92</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제61회 KPGA 선수권대회 with A-ONE CC
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-06-28 ~ 2018-07-01
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:62</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											KEB하나은행 인비테이셔널
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-06-14 ~ 2018-06-17
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:56</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											데상트코리아 먼싱웨어 매치플레이
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-06-07 ~ 2018-06-10
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											KB금융 리브챔피언십
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-05-31 ~ 2018-06-03
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:13</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제네시스 챔피언십
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-05-24 ~ 2018-05-27
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:118</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											SK telecom OPEN 2018
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-05-17 ~ 2018-05-20
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:35</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제14회 DB손해보험 프로미 오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2018-04-19 ~ 2018-04-22
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:56</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											8차 카이도시리즈 카이도 투어챔피언십 with 솔모로 CC
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2017-11-02 ~ 2017-11-05
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:32</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											7차 카이도시리즈 카이도 Only 제주오픈 with 화청그룹
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2017-09-28 ~ 2017-10-01
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:71</span>
										</p>
									</div>
									<br />

									<div class="indexScheduleBoard">
										<p class="indexScheduleBoardTitle">
											제36회 GS칼텍스 매경오픈
											<br />
										</p>
										<p class="indexScheduleSubtitle">
											2017-05-04 ~ 2017-05-07
											<span class="ms-2 me-2 d-none">전체성적:206</span>
											<span class="ms-2 me-2">순위:98</span>
										</p>
									</div>
									<br />

									{/*<div className="indexScheduleBoard">*/}
									{/*    <p className="indexScheduleBoardTitle">*/}
									{/*        현대해상 제네시스 인비테이셔널<br>*/}
									{/*    </p>*/}
									{/*    <P class="indexScheduleSubtitle">2016.10.06 ~ 2016.10.09 <span className="ms-2 me-2">전체성적:206</span><span class="ms-2 me-2">순위:T5</span></P>*/}
									{/*</div>*/}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
   )
}
