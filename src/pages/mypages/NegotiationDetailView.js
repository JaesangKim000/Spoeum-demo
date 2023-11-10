export const NegotiationDetailView = ({ cndEndPoint, ...props }) => {
	return (
		<div className="wrap form_page register_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							action="#"
							id="reqForm"
							method="post"
							className="needs-validation"
							noValidate="">
							<input type="hidden" name="mseq" value="457" />
							<p className="form_topTitle fontSize-25 font-M00 color-greyish-brown">
								협상 내용을 입력해주세요.
							</p>
							<div className="card">
								<div className="card-body">
									<p className="form_title cmb-10">계약 기간</p>
									<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
										<div className="border-bottom w-100 me-2">
											<div
												className="d-flex align-items-center form_inputText pe-0"
												id="contractTotal">
												2023-11-02 ~ 2023-11-05(총 1경기){' '}
												<input
													type="hidden"
													name="contractTotal"
													value="2023-11-02 ~ 2023-11-05(총 1경기)"
												/>
											</div>
										</div>
										<button
											className="btn btn-light form_titleSubButton text-nowrap"
											type="button"
											data-bs-toggle="modal"
											data-bs-target="#challengeListModal">
											목록보기
										</button>
									</div>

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
									<div className="row cmb-30">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="paymentTax"
												id="mPro_paymentTax_1"
												autoComplete="off"
												value="세전"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_paymentTax_1">
												세전
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="paymentTax"
												id="mPro_paymentTax_2"
												autoComplete="off"
												value="세후"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_paymentTax_2">
												세후
											</label>
										</div>
									</div>

									<p className="form_title">주급</p>
									<div className="row align-items-end cmb-30">
										<div className="col-auto">
											<p>KPGA</p>
										</div>
										<div className="col">
											<div className="d-flex border-bottom">
												<input
													type="text"
													value="900,000"
													className="form_inputText text-end border-0"
													id="mPro_paymentWeekly"
													name="paymentWeekly"
													onKeyUp="getNumber(this)"
												/>
												<p className="form_inputTextLabel">원</p>
											</div>
										</div>
									</div>

									<p className="form_title cmb-20">
										임금 지급 주기<span className="form_titleInfo"></span>
									</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												id="mPro_paymentTypeWeekly"
												name="paymentType"
												autoComplete="off"
												value="주급"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_paymentTypeWeekly">
												주급
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												id="mPro_paymentTypeYear"
												name="paymentType"
												autoComplete="off"
												value="연봉"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_paymentTypeYear">
												연봉
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												id="mPro_paymentTypeGames"
												name="paymentType"
												autoComplete="off"
												value="경기당"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_paymentTypeGames">
												경기당
											</label>
										</div>
									</div>
									<div className="row justify-content-end cmb-30">
										<div className="col"></div>
										<div className="col"></div>
										<div className="col-12 col-md text-end">
											<div className="underbarInput">
												<div className="row">
													<div className="col">
														<input
															type="text"
															value=""
															name="paymentTypeGame"
															className="border-0 w-100 text-end"
															placeholder="경기수를 입력하세요."
															onKeyUp="getNumber(this)"
														/>
													</div>
													<div className="col-auto ps-0">경기</div>
												</div>
											</div>
										</div>
									</div>

									<p className="form_title">
										인센티브 세금포함 여부{' '}
										<span
											style={{
												marginLeft: '0.625rem',
												fontSize: '0.875rem',
												color: ' #aeaeae',
											}}>
											원천징수 3.3%, 협회별 특별회비 (KLPGA:6%,KPGA:6.7%)
										</span>
									</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="incentiveTax"
												id="mPro_incentiveTax_1"
												autoComplete="off"
												value="세전"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_incentiveTax_1">
												세전
												<p>(상금 표시액)</p>
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="incentiveTax"
												id="mPro_incentiveTax_2"
												autoComplete="off"
												value="세후"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="mPro_incentiveTax_2">
												세후
												<p>(실 수령액)</p>
											</label>
										</div>
									</div>

									<p className="form_title">인센티브</p>
									{/*<div className="row cmb-20">*/}
									{/*    <div className="col-12 col-md-6 cmb-10">*/}
									{/*        <div className="row align-items-center">*/}
									{/*            <div className="col-auto form_subTitle text-end">*/}
									{/*                <input type="hidden" name="incentiveType_1" value="우승">*/}
									{/*                    우승*/}
									{/*            </div>*/}
									{/*            <div className="col">*/}
									{/*                <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                    <input type="text" name="incentive_[]" value="" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_1" onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
									{/*                        %*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6 cmb-10">*/}
									{/*        <div className="row align-items-center">*/}
									{/*            <div className="col-auto form_subTitle text-end">*/}
									{/*                <input type="hidden" name="incentiveType_2" value="TOP 2~5">*/}
									{/*                    TOP 2~5*/}
									{/*            </div>*/}
									{/*            <div className="col">*/}
									{/*                <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                    <input type="text" name="incentive_[]" value="" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_2" onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
									{/*                        %*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6 cmb-10">*/}
									{/*        <div className="row align-items-center">*/}
									{/*            <div className="col-auto form_subTitle text-end">*/}
									{/*                <input type="hidden" name="incentiveType_3" value="TOP 6~10">*/}
									{/*                    TOP 6~10*/}
									{/*            </div>*/}
									{/*            <div className="col">*/}
									{/*                <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                    <input type="text" name="incentive_[]" value="" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_3" onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
									{/*                        %*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col-12 col-md-6 cmb-10">*/}
									{/*        <div className="row align-items-center">*/}
									{/*            <div className="col-auto form_subTitle text-end">*/}
									{/*                <input type="hidden" name="incentiveType_4" value="CUT 통과">*/}
									{/*                    CUT 통과*/}
									{/*            </div>*/}
									{/*            <div className="col">*/}
									{/*                <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                    <input type="text" name="incentive_[]" value="" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_4" onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
									{/*                        %*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}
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

										{/*추가된 내용*/}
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
															value="2"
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
															onKeyUp="getNumber(this);"
															onChange="lastchange(this)"
															value="10"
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

										{/*컷통과*/}
										<div className="col-12 cmb-10" id="incencutBox">
											<div className="row flex-nowrap align-items-center">
												<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
													3{/*마지막으로 한번 더 더해줌*/}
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
															value="0"
															required=""
														/>
														%
													</div>
												</div>
												<div className="col-auto ps-0">
													<button
														type="button"
														className="btn btn-danger mb-2 onlyPc"
														style="visibility: hidden">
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
										<div className="col-auto form_subTitle text-end">
											제주대회 출전 시
										</div>
										<div className="col">
											<div className="d-flex justify-content-end">
												<div className="col justify-content-end regUnderbarInput">
													<input
														type="text"
														name="jeju_price"
														value="300,000"
														id="mPro_jeju"
														className="border-0 no-focus text-end"
														placeholder="희망 금액을 입력해 주세요."
														onKeyUp="getNumber(this); input_validation(this, `closest('.regUnderbarInput')`);"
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
												name="airjeju"
												id="rgPro003_airjeju_1"
												autoComplete="off"
												value="지원"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgPro003_airjeju_1">
												지원
											</label>
											{/*validation 추가 필요*/}
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="airjeju"
												id="rgPro003_airjeju_2"
												autoComplete="off"
												value="미지원"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgPro003_airjeju_2">
												미지원
											</label>
										</div>
									</div>
									<div className="row align-items-center cmb-10">
										<div className="col-auto form_subTitle text-end">
											해외 출전 시
										</div>
									</div>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="checkbox"
												className="btn-check"
												name="airfare"
												id="rgPro003_airfare"
												autoComplete="off"
												value="항공료"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgPro003_airfare">
												항공료
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="checkbox"
												className="btn-check"
												name="roomCharge"
												id="rgPro003_roomCharge"
												autocomplete="off"
												value="숙박비"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="rgPro003_roomCharge">
												숙박비
											</label>
										</div>
									</div>

									<p className="form_title">선수 스폰서 모자 착용 가능 여부</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="takeCap"
												id="mPro_takeCap_1"
												autocomplete="off"
												value="착용"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_takeCap_1">
												착용
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="takeCap"
												id="mPro_takeCap_2"
												autocomplete="off"
												value="미착용"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_takeCap_2">
												미착용
											</label>
										</div>
									</div>

									<p className="form_title">
										미팅 희망 시간{' '}
										<span className="form_titleInfo">티타임 전 기준</span>
									</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="mPro_meetintTime_30"
												autocomplete="off"
												value="30"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintTime_30">
												30분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="mPro_meetintTime_60"
												autocomplete="off"
												value="60"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintTime_60">
												60분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="mPro_meetintTime_90"
												autocomplete="off"
												value="90"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintTime_90">
												90분
											</label>
										</div>
									</div>

									<div className="row">
										<div className="col-auto">
											<div className="form_title cmb-10">
												미팅 장소
												<button
													className="btn btn-light ms-2 form_titleSubButton"
													type="button"
													id="searchBtn">
													<i
														className="fas fa-search"
														aria-hidden="true"></i>
													골프장 검색
												</button>
											</div>
										</div>
										<div style={{ flex: '1' }}>
											<div className="d-flex justify-content-between align-items-center border-bottom cmb-10">
												<input
													type="text"
													name="meetingPlace"
													value=""
													id="mPro_meetingPlace"
													className="form-control border-0 bg-transparent no-focus cursor-auto"
													placeholder="선택안됨"
													readonly=""
												/>
												<i
													className="fas fa-times text-danger cursor-pointer"
													onclick="clearTarget('#mPro_meetingPlace', 'value');"
													aria-hidden="true"></i>
											</div>
										</div>
									</div>

									<p className="form_title">기타 사항</p>
									<textarea
										name="etcMemo"
										id="mPro_etcMemo"
										className="border w-100 cmb-30"
										rows="5"
										placeholder="기타 내용을 입력해주세요"></textarea>

									<button
										type="button"
										className="btn btn-dark nextPageButton"
										data-bs-toggle="modal"
										data-bs-target="#offerListModal"
										onclick="confirmModal(this)">
										제안하기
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
