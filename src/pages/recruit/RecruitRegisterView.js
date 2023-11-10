export const RecruitRegisterView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							action=""
							method="post"
							className="needs-validation"
							id="form_matchingPro"
							noValidate="">
							<input type="hidden" name="cookieName" value="agency_request" />
							<input type="hidden" name="cookieSub" value="004" />
							<p className="form_topTitle">구인 내용 작성</p>
							<p className="form_progressTitle cmt-30">
								다음 내용으로 공고가 등록됩니다. 3/3
							</p>
							<div className="progress">
								<div
									className="progress-bar"
									role="progressbar"
									style={{ width: '100%' }}
									aria-valuenow="100"
									aria-valuemin="0"
									aria-valuemax="100"></div>
							</div>
							<div className="card">
								<div className="card-body">
									<p className="form_title cmb-20">
										*모집 캐디 유형 선택{' '}
										<span className="form_titleInfo">(복수 선택 가능)</span>
									</p>
									<div className="row cmb-30 input-group-box">
										<div className="col cmb-10">
											<input
												type="checkbox"
												name="tourcaddie"
												className="btn-check"
												id="caddieType1"
												autoComplete="off"
												value="투어캐디"
												onClick="checkboxRequired(this); showCaddieDiv(this)"
											/>
											<label
												className="btn btn-light btn-whiteShadow input-group-target"
												htmlFor="caddieType1">
												투어 캐디
											</label>
											<input
												type="text"
												className="d-none"
												name="caddieType"
												id="caddieType"
												required=""
											/>
										</div>
										<div className="col cmb-10">
											<input
												type="checkbox"
												name="housecaddie"
												className="btn-check"
												id="userType2"
												autoComplete="off"
												value="하우스캐디"
												onClick="checkboxRequired(this);  showCaddieDiv(this)"
											/>
											<label
												className="btn btn-light btn-whiteShadow input-group-target"
												htmlFor="userType2">
												하우스 캐디
											</label>
										</div>
									</div>

									<p className="form_title cmb-10">계약 기간</p>
									<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
										<div className="border-bottom w-100 me-2">
											<div
												className="d-flex align-items-center form_inputText pe-0"
												id="contractTotal">
												<p>
													<span></span>
													<span className="text-nowrap me-1"> ~ </span>
												</p>
												<p style={{ wordBreak: 'keep-all' }}>(총 경기)</p>
											</div>
											<input
												type="hidden"
												name="contractTime"
												value=" ~  (총 경기)"
											/>
										</div>
										<button
											className="btn btn-light form_titleSubButton text-nowrap"
											type="button"
											data-bs-toggle="modal"
											data-bs-target="#challengeListModal">
											목록보기
										</button>
										<input type="hidden" name="startDate" value="" />
										<input type="hidden" name="endDate" value="" />
									</div>

									<div
										className="tcFBox cmb-30"
										id="paymentWeeklyDiv"
										style={{ display: 'none' }}>
										<p className="form_title cmb-20">* 투어캐디 제안 리스트</p>
										<p className="form_title cmb-20">
											*임금 세금 포함 여부
											<span
												style={{
													marginLeft: '0.625rem',
													fontSize: '0.75rem',
													color: '#aeaeae',
												}}>
												원천징수 3.3%
											</span>
										</p>
										<div className="row cmb-30 input-group-box">
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check requiredc"
													name="paymentTax"
													id="mPro_paymentTax_1"
													autoComplete="off"
													value="세전"
													required=""
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow input-group-target"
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
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow input-group-target"
													htmlFor="mPro_paymentTax_2">
													세후
												</label>
											</div>
										</div>

										<p className="form_title cmb-20">
											임금 지급 방식 <span className="form_titleInfo"></span>
										</p>
										<div className="row input-group-box cmb-20">
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check requiredc"
													id="mPro_paymentTypeWeekly"
													name="paymentType"
													autoComplete="off"
													value="주급"
													required=""
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow input-group-target"
													htmlFor="mPro_paymentTypeWeekly"
													onClick="setcheckcnt(false)">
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
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow input-group-target"
													htmlFor="mPro_paymentTypeYear"
													onClick="setcheckcnt(false)">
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
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow input-group-target"
													htmlFor="mPro_paymentTypeGames"
													onClick="setcheckcnt(true)">
													경기당
												</label>
											</div>
										</div>
										<div className="row justify-content-end cmb-30">
											<div className="col"></div>
											<div className="col"></div>
											<div className="col-12 col-md text-end" id="gameBlock">
												<div className="underbarInput">
													<div className="row">
														<div className="col">
															<input
																type="text"
																name="paymentTypeGames"
																id="challengcheckcnt"
																className="checkcnt border-0 w-100 text-end"
																placeholder="경기수를 입력하세요."
																value=""
																onKeyUp="getNumber(this)"
																disabled=""
															/>
														</div>
														<div className="col-auto ps-0">경기</div>
													</div>
												</div>
											</div>
										</div>

										<p className="form_title">*투어 캐디 임금 (주급)</p>
										{/*<div className="d-flex justify-content-between align-items-end cmb-30 w-100">*/}
										{/*    <div className="w-100 me-2">*/}
										{/*        <div className="d-flex align-items-center inputText pe-0">*/}
										{/*            <input type="text" name="paymentWeekly" className="form-control underbarInput requiredc" id="mPro_paymentWeekly" onKeyUp="getNumber(this)" placeholder="지급 가능 액수를 입력해 주세요">*/}
										{/*        </div>*/}
										{/*    </div>*/}
										{/*</div>*/}
										<div className="row align-items-end cmb-30">
											<div className="col-auto">
												<p></p>
											</div>
											<div className="col">
												<div className="d-flex border-bottom">
													<input
														type="text"
														className="form_inputText text-end border-0"
														id="mPro_paymentWeekly"
														name="paymentWeekly"
														onKeyUp="getNumber(this)"
														value="0"
														required=""
														disabled=""
													/>
													<p className="form_inputTextLabel">원</p>
												</div>
											</div>
										</div>

										<p className="form_title">
											인센티브 세금포함 여부
											<span
												style={{
													marginLeft: '0.625rem',
													fontSize: '0.875rem',
													color: '#aeaeae',
												}}>
												원천징수 3.3%, 협회별 특별회비 (KLPGA:6%,KPGA:6.7%)
											</span>
										</p>
										<div className="row cmb-20">
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check requiredc"
													name="incentiveTax"
													id="mPro_incentiveTax_1"
													autoComplete="off"
													value="세전"
													required=""
													disabled=""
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
													disabled=""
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
										<div className="row cmb-20">
											{/*<div className="col-12 col-md-6 cmb-10">*/}
											{/*    <div className="row align-items-center">*/}
											{/*        <div className="col-auto form_subTitle text-end">*/}
											{/*            <input type="hidden" name="incentiveType_1" value="우승">*/}
											{/*                우승*/}
											{/*        </div>*/}
											{/*        <div className="col">*/}
											{/*            <div className="d-flex justify-content-end align-items-center border-bottom">*/}
											{/*                <input value="" type="text" name="incentive_[]" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_1" onKeyUp="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
											{/*                    %*/}
											{/*            </div>*/}
											{/*        </div>*/}
											{/*    </div>*/}
											{/*</div>*/}
											{/*<div className="col-12 col-md-6 cmb-10">*/}
											{/*    <div className="row align-items-center">*/}
											{/*        <div className="col-auto form_subTitle text-end">*/}
											{/*            <input type="hidden" name="incentiveType_2" value="TOP 2~5">*/}
											{/*                TOP 2~5*/}
											{/*        </div>*/}
											{/*        <div className="col">*/}
											{/*            <div className="d-flex justify-content-end align-items-center border-bottom">*/}
											{/*                <input type="text" value="" name="incentive_[]" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_2" onKeyUp="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
											{/*                    %*/}
											{/*            </div>*/}
											{/*        </div>*/}
											{/*    </div>*/}
											{/*</div>*/}
											{/*<div className="col-12 col-md-6 cmb-10">*/}
											{/*    <div className="row align-items-center">*/}
											{/*        <div className="col-auto form_subTitle text-end">*/}
											{/*            <input type="hidden" name="incentiveType_3" value="TOP 6~10">*/}
											{/*                TOP 6~10*/}
											{/*        </div>*/}
											{/*        <div className="col">*/}
											{/*            <div className="d-flex justify-content-end align-items-center border-bottom">*/}
											{/*                <input type="text" value="" name="incentive_[]" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_3" onKeyUp="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
											{/*                    %*/}
											{/*            </div>*/}
											{/*        </div>*/}
											{/*    </div>*/}
											{/*</div>*/}
											{/*<div className="col-12 col-md-6 cmb-10">*/}
											{/*    <div className="row align-items-center">*/}
											{/*        <div className="col-auto form_subTitle text-end">*/}
											{/*            <input type="hidden" name="incentiveType_4" value="CUT 통과">*/}
											{/*                CUT 통과*/}
											{/*        </div>*/}
											{/*        <div className="col">*/}
											{/*            <div className="d-flex justify-content-end align-items-center border-bottom">*/}
											{/*                <input type="text" value="" name="incentive_[]" className="border-0 w-100 form-control no-focus form_inputText text-end" id="mPro_incentive_4" onKeyUp="getNumber(this); input_validation(this, `closest('.border-bottom')`);">*/}
											{/*                    %*/}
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
																disabled=""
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
																	value=""
																	required=""
																	disabled=""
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
												<div className="col-12 cmb-10" id="incencutBox">
													<div className="row flex-nowrap align-items-center">
														<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
															2{/*마지막으로 한번 더 더해줌*/}
														</div>
														<div className="col fontSize-16 font-SB00 text-end">
															<input
																type="hidden"
																name="incentiveType_[]"
																value="CUT 통과"
																disabled=""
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
																	value=""
																	required=""
																	disabled=""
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
										</div>

										{/*하우스 캐디일 경우 제주대회 출전시는 Block 처리 필요*/}
										<p className="form_title">업무 외 비용</p>
										<div className="row align-items-center cmb-10">
											<div className="col-auto form_subTitle">
												제주대회 출전 시
											</div>
											<div
												className="col"
												id="asdf"
												style={{ display: 'none' }}>
												<div className="d-flex justify-content-end">
													<div className="col justify-content-end regUnderbarInput">
														<input
															type="text"
															name="airjejuCost"
															value=""
															id="mPro_jeju"
															className="border-0 no-focus text-end"
															placeholder="희망 금액을 입력해 주세요."
															onKeyUp="getNumber(this); input_validation(this, `closest('.regUnderbarInput')`);"
															disabled=""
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
													onClick="showjejuCostDiv(this)"
													disabled=""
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
													checked=""
													onClick="showjejuCostDiv(this)"
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow"
													htmlFor="rgPro003_airjeju_2">
													미지원
												</label>
											</div>
										</div>
										<div className="row align-items-center cmb-10">
											<div className="col-auto form_subTitle">
												해외 출전 시
											</div>
										</div>
										<div className="row cmb-20 input-group-box">
											<div className="col cmb-10">
												<input
													type="checkbox"
													className="btn-check"
													id="rgPro003_airfare"
													name="airfare"
													autoComplete="off"
													value="항공료"
													onClick="checkboxRequired(this)"
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow"
													htmlFor="rgPro003_airfare">
													항공료
												</label>
												<input
													type="text"
													className="d-none"
													name="supplyInfo"
													id="supplyInfo"
													disabled=""
												/>
											</div>
											<div className="col cmb-10">
												<input
													type="checkbox"
													className="btn-check"
													id="rgPro003_roomCharge"
													name="roomCharge"
													autoComplete="off"
													value="숙박비"
													onClick="checkboxRequired(this)"
													disabled=""
												/>
												<label
													className="btn btn-light btn-whiteShadow"
													htmlFor="rgPro003_roomCharge">
													숙박비
												</label>
											</div>
										</div>
									</div>

									<div
										className="tcFBox cmb-30"
										id="paymentDailyDiv"
										style={{ display: 'none' }}>
										<p className="form_title cmb-20">
											* 하우스캐디 제안 리스트
										</p>

										<p className="form_title cmb-20">
											*임금 세금 포함 여부
											<span
												style={{
													marginLeft: '0.625rem',
													fontSize: '0.75rem',
													color: '#aeaeae',
												}}>
												원천징수 3.3%
											</span>
										</p>
										<div className="row cmb-30 input-group-box">
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check requiredc"
													autoComplete="off"
													value="세전"
													checked=""
												/>
												<label className="btn btn-light btn-whiteShadow input-group-target">
													세전
												</label>
											</div>
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check"
													autoComplete="off"
													value="세후"
													disabled=""
												/>
												<label className="btn btn-light btn-whiteShadow input-group-target">
													세후
												</label>
											</div>
										</div>

										<p className="form_title">
											일급
											<span className="form_titleInfo">
												※하우스캐디의 임금은 모든 선수에게 동일한 금액으로
												고정됩니다.
											</span>
										</p>
										<div className="row">
											<div className="col-12 col-md-6 cmb-30">
												<div className="row align-items-center">
													<div className="col-auto">
														<span className="form_subTitle">일 급</span>
													</div>
													<div className="col">
														<div className="d-flex border-bottom">
															<p className="text-nowrap text-danger form_inputTextLabel ps-2">
																(고정)
															</p>
															{/*<input type="text" className="form_inputText text-end border-0" id="mPro_paymentDaily" name="paymentDaily" onkeyup="getNumber(this)" value="0" readonly>*/}
															<input
																type="text"
																className="form_inputText text-end border-0"
																id="mPro_paymentDaily"
																name="paymentDaily"
																onKeyUp="getNumber(this)"
																value="300,000"
																readOnly=""
															/>
															<p className="form_inputTextLabel">
																원
															</p>
														</div>
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6 cmb-30">
												<div className="row align-items-center">
													<div className="col-auto">
														<span className="form_subTitle">
															공식연습
														</span>
													</div>
													<div className="col">
														<div className="d-flex border-bottom">
															<p className="text-nowrap text-danger form_inputTextLabel ps-2">
																(고정)
															</p>

															<input
																type="text"
																className="form_inputText text-end border-0"
																id="mPro_paymentTraning"
																name="paymentTraning"
																onKeyUp="getNumber(this)"
																value="200,000"
																readOnly=""
															/>
															{/*<input type="text" className="form_inputText text-end border-0" id="mPro_paymentTraning" name="paymentTraning" onKeyUp="getNumber(this)" value="0" readOnly>*/}
															<p className="form_inputTextLabel">
																원
															</p>
														</div>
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
													color: '#aeaeae',
												}}>
												원천징수 3.3%, 협회별 특별회비 (KLPGA:6%,KPGA:6.7%)
											</span>
										</p>
										<div className="row cmb-20">
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check requiredc"
													autoComplete="off"
													value="세전"
													disabled=""
												/>
												<label className="btn btn-light btn-whiteShadow">
													세전
													<p>(상금 표시액)</p>
												</label>
											</div>
											<div className="col cmb-10">
												<input
													type="radio"
													className="btn-check"
													autoComplete="off"
													value="세후"
													checked=""
												/>
												<label className="btn btn-light btn-whiteShadow">
													세후
													<p>(실 수령액)</p>
												</label>
											</div>
										</div>

										<p className="form_title">인센티브</p>

										<div className="row cmb-20">
											<div className="col-12 col-md-12 cmb-10">
												<div className="row align-items-center">
													<div className="col-auto form_subTitle text-end">
														<input type="hidden" value="우승" />
														우승
													</div>
													<div className="col">
														<div className="d-flex justify-content-end align-items-center border-bottom">
															<input
																value="7"
																type="text"
																className="border-0 w-100 form-control no-focus form_inputText text-end"
																onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
																style={{ backgroundColor: 'unset' }}
																readonly=""
															/>
															%
														</div>
													</div>
												</div>
											</div>
											<div className="col-12 col-md-12 cmb-10">
												<div className="row align-items-center">
													<div className="col-auto form_subTitle text-end">
														<input type="hidden" value="TOP 2~5" />
														TOP 2~5
													</div>
													<div className="col">
														<div className="d-flex justify-content-end align-items-center border-bottom">
															<input
																type="text"
																value="5"
																className="border-0 w-100 form-control no-focus form_inputText text-end"
																onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
																style={{ backgroundColor: 'unset' }}
																readonly=""
															/>
															%
														</div>
													</div>
												</div>
											</div>
											<div className="col-12 col-md-12 cmb-10">
												<div className="row align-items-center">
													<div className="col-auto form_subTitle text-end">
														<input type="hidden" value="TOP 6~10" />
														TOP 6~10
													</div>
													<div className="col">
														<div className="d-flex justify-content-end align-items-center border-bottom">
															<input
																type="text"
																value="3"
																className="border-0 w-100 form-control no-focus form_inputText text-end"
																onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
																style={{ backgroundColor: 'unset' }}
																readonly=""
															/>
															%
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>

									<p className="form_title">* 투어/하우스캐디 공통 제안 리스트</p>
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
												autoComplete="off"
												value="90"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintTime_90">
												90분
											</label>
										</div>
									</div>

									<p className="form_title">미팅 희망 장소</p>
									<div className="row cmb-20">
										<div className="col-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="mPro_meetintPlace_clubhouse"
												autoComplete="off"
												value="클럽하우스"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintPlace_clubhouse">
												클럽하우스
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="mPro_meetintPlace_exgreen"
												autoComplete="off"
												value="연습그린"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintPlace_exgreen">
												연습그린
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="mPro_meetintPlace_ex"
												autoComplete="off"
												value="골프연습장"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="mPro_meetintPlace_ex">
												골프연습장
											</label>
										</div>
									</div>

									{/*<p className="form_title">입회년도</p>*/}
									{/*<div className="d-flex justify-content-between align-items-end cmb-30 w-100">*/}
									{/*    <div className="w-100 me-2">*/}
									{/*        <div className="d-flex align-items-center inputText pe-0">*/}
									{/*            <input type="text" name="addYear" className="form-control underbarInput" id="rgPro003_addYear" placeholder="입회년도를 입력해 주세요.">*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}

									<p className="form_title">선수 스폰서 모자 착용 가능 여부</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="takeCap"
												id="mPro_takeCap_1"
												autoComplete="off"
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
												autoComplete="off"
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

									{/*<div className="row cmb-20" style="display: none">*/}
									{/*    <div className="col-auto">*/}
									{/*        <div className="form_title cmb-10">미팅 장소 <button className="btn btn-light ms-2 form_titleSubButton" type="button" id="searchBtn">*/}
									{/*            <i className="fas fa-search"></i>*/}
									{/*            골프장 검색*/}
									{/*        </button>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*    <div className="col">*/}
									{/*        <div className="d-flex justify-content-between align-items-center border-bottom cmb-10">*/}
									{/*            <input type="text" name="meetingPlace" id="mPro_meetingPlace" className="form-control border-0 bg-transparent no-focus cursor-auto" placeholder="선택안됨" readOnly>*/}
									{/*                <i className="fas fa-times text-danger cursor-pointer" onClick="clearTarget('#mPro_meetingPlace', 'value');"></i>*/}
									{/*        </div>*/}
									{/*    </div>*/}
									{/*</div>*/}

									{/*<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>*/}

									<p className="form_title">글 내용</p>
									<input
										name="noticeTitle"
										id="mPro_noticeTitle"
										className="w-100 cmb-10"
										rows="1"
										placeholder="제목을 입력해주세요"
										required=""
									/>
									<textarea
										name="noticeComment"
										id="mPro_noticeComment"
										className="w-100 cmb-30"
										rows="7"
										placeholder="본문 내용을 입력해주세요"></textarea>

									<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

									{/*<button type="button" className="btn btn-dark nextPageButton" data-bs-toggle="modal" data-bs-target="#offerListModal" onclick="offercheck(this)">저장하기</button>*/}

									<button
										type="button"
										className="btn btn-dark nextPageButton"
										onclick="offercheck_pro(this)">
										다음 단계로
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
