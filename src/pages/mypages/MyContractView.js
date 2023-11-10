export const MyContractView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap register_page re_form form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							action=""
							method="post"
							className="needs-validation"
							id="form_matchingPro"
							noValidate="">
							<p className="form_topTitle">계약 정보 수정</p>
							<div className="card">
								<div className="card-body">
									<input type="hidden" name="userType" value="tourcaddie" />
									<p className="form_title cmb-20">
										임금 세금 포함 여부{' '}
										<span
											style={{
												marginLeft: '0.625rem',
												fontSize: '0.75rem',
												color: '#aeaeae',
											}}>
											원천징수 3.3%
										</span>
									</p>
									<div className="row cmt-20 cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="radioTax"
												id="rgTour_paymentTax_1"
												autoComplete="off"
												value="세전"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTax_1">
												세전
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="radioTax"
												id="rgTour_paymentTax_2"
												autoComplete="off"
												value="세후"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTax_2">
												세후
											</label>
										</div>
									</div>

									<p className="form_title">주급</p>
									<div className="row align-items-end cmb-30">
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto reg_subTitle text-end">
													<input
														type="hidden"
														name="weekIncentiveType_[]"
														value="KPGA"
													/>
													KPGA
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="weekIncenKPGA"
															name="weekIncentive_[]"
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															onKeyUp="getNumber(this)"
															value="1,000,000"
															placeholder="금액을 입력해 주세요."
														/>
														원
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto reg_subTitle text-end">
													<input
														type="hidden"
														name="weekIncentiveType_[]"
														value="KLPGA"
													/>
													KLPGA
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="text"
															id="weekIncenKLPGA"
															name="weekIncentive_[]"
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															onKeyUp="getNumber(this)"
															value="1,000,000"
															placeholder="금액을 입력해 주세요."
														/>
														원
													</div>
												</div>
											</div>
										</div>
									</div>

									<p className="form_title">임금 지급 주기</p>
									<div className="row">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check rgPro003_radio"
												id="rgTour_paymentTypeWeekly"
												name="radioPayment"
												autoComplete="off"
												value="주급"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeWeekly">
												주급
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check rgPro003_radio"
												id="rgTour_paymentTypeYear"
												name="radioPayment"
												autoComplete="off"
												value="연봉"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeYear">
												연봉
											</label>
										</div>
										<div className="col cmb-10" id="rgTour_paymentTypeGamesDiv">
											<input
												type="radio"
												className="btn-check text-end rgPro003_radio"
												id="rgTour_paymentTypeGames"
												name="radioPayment"
												autoComplete="off"
												value="경기당"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeGames">
												경기당
											</label>
										</div>
									</div>
									<div className="row justify-content-end cmb-30">
										<div className="col"></div>
										<div className="col"></div>
										<div className="col-12 col-md text-end">
											<div
												className="underbarInput"
												id="regTourGameCountDiv"
												style={{ display: 'none' }}>
												<input
													type="text"
													className="border-0 w-100 text-end placeholderRFix pe-2"
													id="rgTour_gameCount"
													name="paymentGame"
													placeholder="경기수를 입력하세요."
													onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
													value=""
												/>
												<div className="col-auto ps-0">경기</div>
											</div>
										</div>
									</div>
									<p className="form_title">
										인센티브 세금포함 여부
										<span className="regTaxText">
											원천징수 3.3% , 협회별 특별회비 ( KLPGA : 6%, KPGA :
											6.7%)
										</span>
									</p>
									<div className="row cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="radioTax2"
												id="rgTour_incentiveTax_1"
												autoComplete="off"
												value="세전"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_incentiveTax_1">
												세전
												<p>(상금 표시액)</p>
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="radioTax2"
												id="rgTour_incentiveTax_2"
												autoComplete="off"
												value="세후"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_incentiveTax_2">
												세후
												<p>(실 수령액)</p>
											</label>
										</div>
									</div>
									<p className="form_title">인센티브</p>

									<div className="row" id="incenBox">
										{/*우승표기*/}
										<div className="col-12 cmb-10">
											<div className="row flex-nowrap align-items-center">
												<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
													1
												</div>
												<div className="col fontSize-16 font-SB00 text-end">
													<input
														type="hidden"
														name="incentiveType_[]"
														value="우승"
													/>
													우승
												</div>
												<div className="col-md-4 col-3 d-flex">
													<div className="incentiveItemInput underbarInput">
														<input
															type="text"
															maxLength="2"
															name="incentive_[]"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
															value="10"
															required=""
														/>
														%
													</div>
												</div>

												<div className="col-auto ps-0">
													<button
														type="button"
														className="btn btn-danger mb-2 onlyPc"
														style={{ visibility: 'hidden' }}>
														삭제
													</button>
													<button
														type="button"
														className="btn btn-danger mb-2 onlyMobile"
														style={{
															padding: '0.4rem',
															lineHeight: '0.8',
															visibility: 'hidden',
														}}>
														X
													</button>
												</div>
											</div>
										</div>

										{/*컷통과*/}
										<div className="col-12 cmb-10 newincebox">
											<div
												className="row align-items-center"
												style={{ flexWrap: 'nowrap' }}>
												<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
													2
												</div>
												<div className="col fontSize-16 font-SB00 text-end">
													<div
														className="row justify-content-end pb-2"
														style={{ flexWrap: 'nowrap' }}>
														<input
															maxLength="2"
															type="text"
															name="incen_first[]"
															className="border-0 border-bottom no-focus text-end p-0"
															placeholder="등수"
															style={{ width: '40px' }}
															onKeyUp="getNumber(this)"
															onChange="fistchange(this)"
															readOnly=""
															required=""
														/>
														~
														<input
															maxLength="2"
															type="text"
															name="incen_last[]"
															className="border-0 border-bottom no-focus text-end p-0"
															placeholder="등수"
															style={{ width: '40px' }}
															onKeyUp="getNumber(this)"
															onChange="lastchange(this)"
															required=""
														/>
													</div>
												</div>
												<div className="col-md-4 col-3 d-flex">
													<div className="incentiveItemInput underbarInput">
														<input
															type="text"
															maxLength="2"
															name="incentive_[]"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
															required=""
														/>
														%
													</div>
												</div>
												<div
													className="col-auto ps-0"
													style={{ visibility: 'visible' }}>
													<button
														type="button"
														className="btn btn-danger mb-2 onlyPc"
														onClick="numdel(this)">
														삭제
													</button>
													<button
														type="button"
														className="btn btn-danger mb-2 onlyMobile"
														style={{
															padding: '0.4rem',
															lineHeight: '0.8',
														}}
														onClick="numdel(this)">
														X
													</button>
												</div>
											</div>
										</div>
										<div className="col-12 cmb-10" id="incencutBox">
											<div className="row flex-nowrap align-items-center">
												<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
													3
												</div>
												<div className="col fontSize-16 font-SB00 text-end">
													<input
														type="hidden"
														name="incentiveType_[]"
														value="CUT 통과"
													/>
													CUT통과
												</div>
												<div className="col-md-4 col-3 d-flex">
													<div className="incentiveItemInput underbarInput">
														<input
															type="text"
															maxLength="2"
															name="incentive_[]"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
															value="5"
															required=""
														/>
														%
													</div>
												</div>
												<div className="col-auto ps-0">
													<button
														type="button"
														className="btn btn-danger mb-2 onlyPc"
														style={{ visibility: 'hidden' }}>
														삭제
													</button>
													<button
														type="button"
														className="btn btn-danger mb-2 onlyMobile"
														style={{
															padding: '0.4rem',
															lineHeight: '0.8',
															visibility: 'hidden',
														}}>
														X
													</button>
												</div>
											</div>
										</div>
									</div>
									<button
										type="button"
										className="btn btn-light rgPro003_addIncentive"
										onClick="incenPlus()">
										+ 추가하기
									</button>

									<p className="form_title">업무 외 비용</p>
									<div className="row align-items-center cmb-10">
										<div className="col-auto regNWExpensesText text-end">
											제주대회 출전 시
										</div>
										<div className="col">
											<div className="d-flex justify-content-end">
												<div
													className="col justify-content-end regUnderbarInput"
													id="hopePriceDiv">
													<input
														type="text"
														className="border-0 no-focus text-end"
														id="hopePrice"
														name="hopePrice"
														placeholder="희망 금액을 입력해 주세요."
														onKeyUp="getNumber(this); input_validation(this, `closest('.regUnderbarInput')`);"
														value=""
													/>
													원
												</div>
											</div>
										</div>
									</div>
									<div className="row cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="takeCap"
												id="rgTour_takeCap_1"
												autoComplete="off"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_takeCap_1">
												지원
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="takeCap"
												id="rgTour_takeCap_2"
												autoComplete="off"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_takeCap_2">
												미지원
											</label>
										</div>
									</div>

									<p className="regNWExpensesText cmb-10">
										해외 출전 시{' '}
										<span className="form_titleInfo">복수선택가능</span>
									</p>

									<div className="row align-items-center cmb-30">
										<div className="col">
											<input
												type="checkbox"
												className="btn-check"
												id="rgTour_airfare"
												name="airfare"
												autoComplete="off"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_airfare">
												항공료
											</label>
										</div>
										<div className="col">
											<input
												type="checkbox"
												className="btn-check"
												id="rgTour_roomCharge"
												name="roomCharge"
												autoComplete="off"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_roomCharge">
												숙박비
											</label>
										</div>
									</div>

									<p className="form_title">
										미팅 희망 시간{' '}
										<span className="form_titleInfo">티타임 전 기준</span>
									</p>
									<div className="row cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="rgTour_meetingTime_30"
												autoComplete="off"
												value="30"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_meetingTime_30">
												30분
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="rgTour_meetingTime_60"
												autoComplete="off"
												value="60"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_meetingTime_60">
												60분
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="rgTour_meetingTime_90"
												autoComplete="off"
												value="90"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_meetingTime_90">
												90분
											</label>
										</div>
									</div>

									<p className="form_title">미팅 희망 장소</p>
									<div className="row align-items-stretch cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgTour_clubHouse"
												name="meetingPlace"
												autoComplete="off"
												value="클럽하우스"
											/>
											<label
												className="btn btn-light btn-whiteShadow h-100"
												htmlFor="rgTour_clubHouse">
												<div
													className="d-flex justify-content-center align-items-center h-100"
													style={{ wordBreak: 'keep-all' }}>
													클럽 하우스
												</div>
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgTour_practiceGreen"
												name="meetingPlace"
												autoComplete="off"
												value="연습그린"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow h-100"
												htmlFor="rgTour_practiceGreen">
												<div
													className="d-flex justify-content-center align-items-center h-100"
													style={{ wordBreak: 'keep-all' }}>
													연습그린
												</div>
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check text-end"
												id="rgTour_golfDrivingRange"
												name="meetingPlace"
												autoComplete="off"
												value="골프연습장"
											/>
											<label
												className="btn btn-light btn-whiteShadow h-100"
												htmlFor="rgTour_golfDrivingRange">
												<div
													className="d-flex justify-content-center align-items-center h-100"
													style={{ wordBreak: 'keep-all' }}>
													골프 연습장
												</div>
											</label>
										</div>
									</div>
									<p class="form_title">구단</p>
									<div class="row cmb-30">
										<div class="col">
											<div class="d-flex justify-content-between align-items-center border-bottom">
												<select
													class="form-select underbarSelect"
													id="rgTour_clubName"
													name="clubName"
													onchange="changeStyleColor(this, 'var(--greyish-brown');">
													<option value="0" selected="" disabled="">
														구단에 가입되어 있으면 추가해 주세요.
													</option>
													<option value="6" class="text-greyish-brown">
														스포이음
													</option>
													<option value="7" class="text-greyish-brown">
														보이스캐디
													</option>
													<option value="8" class="text-greyish-brown">
														브리지스톤
													</option>
													<option value="9" class="text-greyish-brown">
														에스코
													</option>
													<option
														selected=""
														value="11"
														class="text-greyish-brown">
														없음
													</option>
													<option value="12" class="text-greyish-brown">
														캐디톡
													</option>
													<option value="13" class="text-greyish-brown">
														팜스플랜
													</option>
													<option value="14" class="text-greyish-brown">
														BHC
													</option>
												</select>
											</div>
										</div>
									</div>

									<p class="form_title">
										근무 희망 투어<span class="regTaxText">복수선택가능</span>
									</p>

									{/*나중에 DB에 대문자로 값 들어가면 아래 투어종류 텍스트 대문자로 바꿔야함*/}
									<div class="row align-items-center cmb-30">
										<div class="col">
											<input
												type="checkbox"
												class="btn-check"
												id="rgTour_kpgaChk"
												name="hopeKpgaChk"
												autocomplete="off"
												checked=""
											/>
											<label
												class="btn btn-light btn-whiteShadow"
												for="rgTour_kpgaChk">
												KPGA
											</label>
										</div>
										<div class="col">
											<input
												type="checkbox"
												class="btn-check"
												id="rgTour_klpgaChk"
												name="hopeKlpgaChk"
												autocomplete="off"
												checked=""
											/>
											<label
												class="btn btn-light btn-whiteShadow"
												for="rgTour_klpgaChk">
												KLPGA
											</label>
										</div>
									</div>

									<p class="form_title">선수 스폰서 모자 착용 가능 여부</p>
									<div class="row cmb-30">
										<div class="col">
											<input
												type="radio"
												class="btn-check"
												name="wearStatus"
												id="rgTour_wearing"
												autocomplete="off"
												value="착용"
												checked=""
											/>
											<label
												class="btn btn-light btn-whiteShadow"
												for="rgTour_wearing">
												착용
											</label>
										</div>
										<div class="col">
											<input
												type="radio"
												class="btn-check"
												name="wearStatus"
												id="rgTour_notWorn"
												autocomplete="off"
												value="미착용"
											/>
											<label
												class="btn btn-light btn-whiteShadow"
												for="rgTour_notWorn">
												미착용
											</label>
										</div>
									</div>
									<div className="row align-items-center cmb-30">
										<div class="col-auto w-100" style={{ height: '35px' }}>
											<span class="form_title">근무 시작 년도</span>
										</div>
										<select
											name="year"
											id="yearStartWork"
											class="form-control underbarInput"
											style={{ paddingTop: '11px' }}>
											<option selected="">2023</option>
											<option>2022</option>
											<option>2021</option>
											<option>2020</option>
											<option>2019</option>
											<option>2018</option>
											<option>2017</option>
											<option>2016</option>
											<option>2015</option>
											<option>2014</option>
											<option>2013</option>
											<option>2012</option>
											<option>2011</option>
											<option>2010</option>
											<option>2009</option>
											<option>2008</option>
											<option>2007</option>
											<option>2006</option>
											<option>2005</option>
											<option>2004</option>
											<option>2003</option>
											<option>2002</option>
											<option>2001</option>
											<option>2000</option>
											<option>1999</option>
											<option>1998</option>
											<option>1997</option>
											<option>1996</option>
											<option>1995</option>
											<option>1994</option>
											<option>1993</option>
											<option>1992</option>
											<option>1991</option>
											<option>1990</option>
											<option>1989</option>
											<option>1988</option>
											<option>1987</option>
											<option>1986</option>
											<option>1985</option>
											<option>1984</option>
											<option>1983</option>
											<option>1982</option>
											<option>1981</option>
											<option>1980</option>
											<option>1979</option>
											<option>1978</option>
											<option>1977</option>
											<option>1976</option>
											<option>1975</option>
											<option>1974</option>
											<option>1973</option>
										</select>
										{/*<div className="col">*/}
										{/*    <input type="number" id="yearStartWork" name="year" className="form-control underbarInput" style="padding-top:11px;" placeholder="숫자만 입력해주세요" value="$myInfo['u_c_year']?>" required>*/}
										{/*</div>*/}
									</div>

									<button
										type="button"
										class="btn btn-dark nextPageButton"
										id="rgTour_submitBtn"
										onclick="updateContactInfo()">
										저장하기
									</button>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}
