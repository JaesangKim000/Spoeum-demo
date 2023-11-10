export const RegisterHouseCaddieView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap form_page re_form">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							action=""
							method="post"
							className="needs-validation"
							id="form_registorTour"
							novalidate="">
							<p className="form_topTitle">회원가입</p>

							<div className="card" id="register_house2_card" style="display: flex">
								<div className="card-body">
									<span className="regInfoText">
										※ 매칭 서비스 이용에 필요한 부가 정보입니다.
										<br />
										바로 회원가입 버튼을 누르시면 생략 가능하며, 서비스 이용 때
										다시 입력할 수 있습니다.
									</span>
									<p className="form_title cmt-30">
										일급
										<span className="form_titleInfo">
											※일급은 세전 주급방식으로 지급됩니다.
										</span>
									</p>
									<div className="row">
										<div className="col-12 col-md-6 cmb-30">
											<div className="row align-items-center">
												{/*공식대회 및 공식연습은 고정값이라 하드코딩으로 value를 입력*/}
												<div className="col-auto">
													<span className="form_subTitle">공식대회</span>
												</div>
												<div className="col">
													<div className="d-flex border-bottom">
														<p className="text-nowrap text-danger form_inputTextLabel ps-2">
															(고정)
														</p>
														<input
															type="text"
															className="form_inputText text-center border-0 pe-0"
															id="reg_house_official_compPay"
															name="paymentDaily"
															onkeyup="getNumber(this)"
															value="300,000"
															readonly=""
														/>
														<p className="form_inputTextLabel">원</p>
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-30">
											<div className="row align-items-center">
												<div className="col-auto">
													<span className="form_subTitle">공식연습</span>
												</div>
												<div className="col">
													<div className="d-flex border-bottom">
														<p className="text-nowrap text-danger form_inputTextLabel ps-2">
															(고정)
														</p>

														<input
															type="text"
															className="form_inputText text-center border-0 pe-0"
															id="reg_house_official_pracPay"
															name="paymentTraining"
															onkeyup="getNumber(this)"
															value="200,000"
															readonly=""
														/>
														<p className="form_inputTextLabel">원</p>
													</div>
												</div>
											</div>
										</div>
									</div>

									<p className="form_title cmb-10">
										인센티브 세금포함 여부{' '}
										<span className="form_titleInfo">
											원천징수 3.3% , 협회별 특별회비 ( KLPGA : 6%, KPGA :
											6.7%)
										</span>
									</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="radioTax2"
												id="rgPro003_radioTax2_1"
												autocomplete="off"
												value="세전"
												disabled=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="rgPro003_radioTax2_1">
												세전
												<p>(상금 표시액)</p>
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="radioTax2"
												id="rgPro003_radioTax2_2"
												autocomplete="off"
												value="세후"
												checked=""
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="rgPro003_radioTax2_2">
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
													<input
														type="hidden"
														name="incentiveType_[]"
														value="우승"
													/>
													우승
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="hidden"
															name="incentive_[]"
															className="border-0 w-100 form-control no-focus form_inputText text-end bg-white"
															id="mPro_incentive_1"
															onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
															value="7"
														/>
														7 %
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-12 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													<input
														type="hidden"
														name="incentiveType_[]"
														value="TOP 2~5"
													/>
													TOP 2~5
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="hidden"
															name="incentive_[]"
															className="border-0 w-100 form-control no-focus form_inputText text-end bg-white"
															id="mPro_incentive_2"
															onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
															value="5"
														/>
														5 %
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-12 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													<input
														type="hidden"
														name="incentiveType_[]"
														value="TOP 6~10"
													/>
													TOP 6~10
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														<input
															type="hidden"
															name="incentive_[]"
															className="border-0 w-100 form-control no-focus form_inputText text-end bg-white"
															id="mPro_incentive_3"
															onkeyup="getNumber(this); input_validation(this, `closest('.border-bottom')`);"
															value="3"
														/>
														3 %
													</div>
												</div>
											</div>
										</div>
									</div>

									{/*제플린 이미지대로 수정한 폼. 아직 확정되지 않아 일단 주석처리 <p className="form_title">인센티브</p>*/}
									{/*        <div className="row cmb-20">*/}
									{/*            <div className="col-12 cmb-10">*/}
									{/*                <div className="row align-items-center">*/}
									{/*                    <div className="col-auto form_subTitle text-end">*/}
									{/*                        <input type="hidden" name="incentiveType_[]" value="우승">*/}
									{/*                        <label className="rgHouse_002_incentiveType" form="rgPro003_incentive_1">*/}
									{/*                            우승*/}
									{/*                        </label>*/}
									{/*                    </div>*/}
									{/*                    <div className="col">*/}
									{/*                        <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                            <input type="text" id="rgPro003_incentive_1" name="incentive_[]" className="rgPro003_incentiveInput border-0 w-100 form-control no-focus form_inputText text-end  bg-white" onkeyup="getNumber(this)" value="7" disabled>*/}
									{/*                            %*/}
									{/*                        </div>*/}
									{/*                    </div>*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*            <div className="col-12 cmb-10">*/}
									{/*                <div className="row align-items-center">*/}
									{/*                    <div className="col-auto form_subTitle text-end">*/}
									{/*                        <input type="hidden" name="incentiveType_[]" value="TOP 2~5">*/}
									{/*                        <label className="rgHouse_002_incentiveType">2 ~ 5위*/}
									{/*                        </label>*/}

									{/*                    </div>*/}
									{/*                    <div className="col">*/}
									{/*                        <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                            <input type="text" name="incentive_[]" className="rgPro003_incentiveInput border-0 w-100 form-control no-focus form_inputText text-end" id="rgPro003_incentive_2" onkeyup="getNumber(this)" value="5" disabled>*/}
									{/*                            %*/}
									{/*                        </div>*/}
									{/*                    </div>*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*            <div className="col-12 cmb-10">*/}
									{/*                <div className="row align-items-center">*/}
									{/*                    <div className="col-auto form_subTitle text-end">*/}
									{/*                        <input type="hidden" name="incentiveType_[]" value="TOP 6~10">*/}
									{/*                        <label className="rgHouse_002_incentiveType">6 ~ 10위*/}
									{/*                        </label>*/}

									{/*                    </div>*/}
									{/*                    <div className="col">*/}
									{/*                        <div className="d-flex justify-content-end align-items-center border-bottom">*/}
									{/*                            <input type="text" id="rgPro003_incentive_3" name="incentive_[]" className="rgPro003_incentiveInput border-0 w-100 form-control no-focus form_inputText text-end" onkeyup="getNumber(this)" value="3" disabled>*/}
									{/*                            %*/}
									{/*                        </div>*/}
									{/*                    </div>*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*             CUT통과 후 임금은 고정값이므로 value 값을 하드코딩으로 입력*/}
									{/*            <div className="col-12 cmb-10">*/}
									{/*                <div className="row align-items-center">*/}
									{/*                    <div className="col-auto form_subTitle text-end">*/}
									{/*                        <input type="hidden" name="incentiveType_[]" value="CUT 통과">*/}
									{/*                        <label className="rgHouse_002_incentiveType">CUT통과*/}
									{/*                        </label>*/}

									{/*                    </div>*/}
									{/*                    <div className="col incenCutBox">*/}
									{/*                        <div className="row justify-content-between">*/}
									{/*                            <div className="col-12 col-md-6 text-end rgHouse_002_incenCut border-bottom pe-0 ps-0" id="rgPro003_incentive_4">*/}
									{/*                                <input type="hidden" name="incentive_[]" value="300,000">*/}
									{/*                                <span>1일 임금</span><span> 300,000원</span>*/}
									{/*                            </div>*/}

									{/*                            <div className="col-12 col-md-5 text-end rgHouse_002_incenCut border-bottom pe-0 me-2" id="rgPro003_incentive_5">*/}
									{/*                                <input type="hidden" name="incentive_[]" value="600,000">*/}
									{/*                                <span>2일 임금</span><span> 600,000원</span>*/}
									{/*                            </div>*/}

									{/*                        </div>*/}
									{/*                    </div>*/}
									{/*                </div>*/}
									{/*            </div>*/}
									{/*        </div>*/}

									<p className="form_title">
										미팅 희망 시간{' '}
										<span className="form_titleInfo">(티타임 전 기준)</span>
									</p>
									<div className="row cmb-20">
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="reg_house_meetingTime_30"
												autocomplete="off"
												value="30"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingTime_30">
												30분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="reg_house_meetingTime_60"
												autocomplete="off"
												value="60"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingTime_60">
												60분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="reg_house_meetingTime_90"
												autocomplete="off"
												value="90"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingTime_90">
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
												id="reg_house_meetingPlace_clubhouse"
												autocomplete="off"
												value="클럽하우스"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingPlace_clubhouse">
												클럽하우스
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="reg_house_meetingPlace_exgreen"
												autocomplete="off"
												value="연습그린"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingPlace_exgreen">
												연습그린
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="reg_house_meetingPlace_ex"
												autocomplete="off"
												value="골프연습장"
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												for="reg_house_meetingPlace_ex">
												골프연습장
											</label>
										</div>
									</div>

									<div className="cmb-30">
										<div className="form_title cmb-10">소속 골프장</div>
										<div>
											<select
												className="rgHouse_001_selectBox border-0 form-control select2-hidden-accessible"
												id="golfzone"
												data-select2-id="golfzone"
												tabindex="-1"
												aria-hidden="true">
												<option
													value="경기 용인시 기흥구 석성로521번길 169 (청덕동, 88컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="88"
													data-select2-id="2">
													[88]경기 용인시 기흥구 석성로521번길 169
													(청덕동, 88컨트리클럽)
												</option>
												<option
													value="경기 여주시 강천면 부평리 산59-5"
													className="text-greyish-brown"
													data-golfname="360도 컨트리클럽">
													[360도 컨트리클럽]경기 여주시 강천면 부평리
													산59-5
												</option>
												<option
													value="전남 장흥군 장평면 제산기동로 326"
													className="text-greyish-brown"
													data-golfname="JNJ골프리조트">
													[JNJ골프리조트]전남 장흥군 장평면 제산기동로 326
												</option>
												<option
													value="부산 기장군 일광면 차양길 26"
													className="text-greyish-brown"
													data-golfname="LPGA인터내셔널부산">
													[LPGA인터내셔널부산]부산 기장군 일광면 차양길 26
												</option>
												<option
													value="충남 아산시 영인면 영인산로 440 (신현리, 아름다운골프장)"
													className="text-greyish-brown"
													data-golfname="SG아름다운 ">
													[SG아름다운 ]충남 아산시 영인면 영인산로 440
													(신현리, 아름다운골프장)
												</option>
												<option
													value="경남 김해시 인제로 502 (삼방동, 가야컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="가야">
													[가야]경남 김해시 인제로 502 (삼방동,
													가야컨트리클럽)
												</option>
												<option
													value="경기도 가평군 상면 둔덕말길 232"
													className="text-greyish-brown"
													data-golfname="가평베네스트">
													[가평베네스트]경기도 가평군 상면 둔덕말길 232
												</option>
												<option
													value="경기도 광주시 새말길 353 (목동)"
													className="text-greyish-brown"
													data-golfname="강남300">
													[강남300]경기도 광주시 새말길 353 (목동)
												</option>
												<option
													value="전남 광양시 가야로 223"
													className="text-greyish-brown"
													data-golfname="거명">
													[거명]전남 광양시 가야로 223
												</option>
												<option
													value="경북 경주시 보문로 319 (신평동, 경주신라컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="경주신라">
													[경주신라]경북 경주시 보문로 319 (신평동,
													경주신라컨트리클럽)
												</option>
												<option
													value="충남 계룡시 신도안면 계룡대로 976길"
													className="text-greyish-brown"
													data-golfname="계룡대">
													[계룡대]충남 계룡시 신도안면 계룡대로 976길
												</option>
												<option
													value="경북 안동시 풍천면 풍일로 1572 (어담리)"
													className="text-greyish-brown"
													data-golfname="고은">
													[고은]경북 안동시 풍천면 풍일로 1572 (어담리)
												</option>
												<option
													value="전북 고창군 심원면 애향갯벌로 70 (고전리, 고창컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="고창">
													[고창]전북 고창군 심원면 애향갯벌로 70 (고전리,
													고창컨트리클럽)
												</option>
												<option
													value="경기 광주시 도척면 도척윗로 280 (도웅리)"
													className="text-greyish-brown"
													data-golfname="곤지암">
													[곤지암]경기 광주시 도척면 도척윗로 280 (도웅리)
												</option>
												<option
													value="경기도 용인시 기흥구 기흥단지로 398 (고매동)"
													className="text-greyish-brown"
													data-golfname="골드">
													[골드]경기도 용인시 기흥구 기흥단지로 398
													(고매동)
												</option>
												<option
													value="전라남도 나주시 남평읍 나주호로 442-129"
													className="text-greyish-brown"
													data-golfname="골드레이크">
													[골드레이크]전라남도 나주시 남평읍 나주호로
													442-129
												</option>
												<option
													value="충남 태안군 근흥면 정산포로 217 (정죽리, 골드베이)"
													className="text-greyish-brown"
													data-golfname="골든베이">
													[골든베이]충남 태안군 근흥면 정산포로 217
													(정죽리, 골드베이)
												</option>
												<option
													value="경남 사천시 서포면 다평리 산16-1"
													className="text-greyish-brown"
													data-golfname="골프존카운티 사천">
													[골프존카운티 사천]경남 사천시 서포면 다평리
													산16-1
												</option>
												<option
													value="경북 구미시 산동면 강동로 953-73"
													className="text-greyish-brown"
													data-golfname="골프존카운티 선산">
													[골프존카운티 선산]경북 구미시 산동면 강동로
													953-73
												</option>
												<option
													value="전라북도 고창군 아산면 운곡로 418"
													className="text-greyish-brown"
													data-golfname="골프존카운티 선운">
													[골프존카운티 선운]전라북도 고창군 아산면 운곡로
													418
												</option>
												<option
													value="경기 안성시 보개면 보삼로 302 (북가현리)"
													className="text-greyish-brown"
													data-golfname="골프존카운티 안성H">
													[골프존카운티 안성H]경기 안성시 보개면 보삼로
													302 (북가현리)
												</option>
												<option
													value="충북 진천군 진천읍 송강로 783-51 (지암리, 아트밸리C.C)"
													className="text-greyish-brown"
													data-golfname="골프존카운티 진천">
													[골프존카운티 진천]충북 진천군 진천읍 송강로
													783-51 (지암리, 아트밸리C.C)
												</option>
												<option
													value="경상북도 영천시 청통면 청통로 733"
													className="text-greyish-brown"
													data-golfname="골프존카운티 청통">
													[골프존카운티 청통]경상북도 영천시 청통면 청통로
													733
												</option>
												<option
													value="전라남도 순천시 주암면 행정리 1길 77"
													className="text-greyish-brown"
													data-golfname="골프존카운티순천">
													[골프존카운티순천]전라남도 순천시 주암면 행정리
													1길 77
												</option>
												<option
													value="경기도 안성시 죽산면 장계길 20-229"
													className="text-greyish-brown"
													data-golfname="골프클럽안성Q">
													[골프클럽안성Q]경기도 안성시 죽산면 장계길
													20-229
												</option>
												<option
													value="경기도 남양주시 진접읍 팔야로 280"
													className="text-greyish-brown"
													data-golfname="광릉">
													[광릉]경기도 남양주시 진접읍 팔야로 280
												</option>
												<option
													value="전라남도 곡성군 옥과면 입면로 455"
													className="text-greyish-brown"
													data-golfname="광주">
													[광주]전라남도 곡성군 옥과면 입면로 455
												</option>
												<option
													value="경북 군위군 군위읍 도군로 2450 (외량리)"
													className="text-greyish-brown"
													data-golfname="구니">
													[구니]경북 군위군 군위읍 도군로 2450 (외량리)
												</option>
												<option
													value="경북 구미시 장천면 송백로 229 (상림리, 구미컨트리클럽하우스)"
													className="text-greyish-brown"
													data-golfname="구미">
													[구미]경북 구미시 장천면 송백로 229 (상림리,
													구미컨트리클럽하우스)
												</option>
												<option
													value="전라북도 군산시 옥서면 남군산로 1685번지"
													className="text-greyish-brown"
													data-golfname="군산">
													[군산]전라북도 군산시 옥서면 남군산로 1685번지
												</option>
												<option
													value="충북 청주시 청원구 오창읍 꽃화산길 14 (화산리, 그랜드컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="그랜드">
													[그랜드]충북 청주시 청원구 오창읍 꽃화산길 14
													(화산리, 그랜드컨트리클럽)
												</option>
												<option
													value="경상북도 청도군 이서면 각계리 서녁길 91"
													className="text-greyish-brown"
													data-golfname="그레이스">
													[그레이스]경상북도 청도군 이서면 각계리 서녁길
													91
												</option>
												<option
													value="제주특별자치도 제주시 조천읍 번영로 1040-70"
													className="text-greyish-brown"
													data-golfname="그린필드">
													[그린필드]제주특별자치도 제주시 조천읍 번영로
													1040-70
												</option>
												<option
													value="경기도 광주시 곤지암읍 내선길 176"
													className="text-greyish-brown"
													data-golfname="그린힐">
													[그린힐]경기도 광주시 곤지암읍 내선길 176
												</option>
												<option
													value="경기도 여주시 가남읍 여주남로 541"
													className="text-greyish-brown"
													data-golfname="금강">
													[금강]경기도 여주시 가남읍 여주남로 541
												</option>
												<option
													value="경기도 화성시 풀무골로106번길 244"
													className="text-greyish-brown"
													data-golfname="기흥">
													[기흥]경기도 화성시 풀무골로106번길 244
												</option>
												<option
													value="경기 김포시 월곶면 김포대로2801번길 219 (포내리)"
													className="text-greyish-brown"
													data-golfname="김포시사이드">
													[김포시사이드]경기 김포시 월곶면
													김포대로2801번길 219 (포내리)
												</option>
												<option
													value="경남 김해시 한림면 김해대로 974번길 198"
													className="text-greyish-brown"
													data-golfname="김해상록">
													[김해상록]경남 김해시 한림면 김해대로 974번길
													198
												</option>
												<option
													value="제주특별자치도 서귀포시 안덕면 광평로 34-156"
													className="text-greyish-brown"
													data-golfname="나인브릿지">
													[나인브릿지]제주특별자치도 서귀포시 안덕면
													광평로 34-156
												</option>
												<option
													value="경기 용인시 기흥구 사은로 163 (보라동, 남부컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="남부">
													[남부]경기 용인시 기흥구 사은로 163 (보라동,
													남부컨트리클럽)
												</option>
												<option
													value="경기도 성남시 분당구 안양판교로1201번길 161 (백현동)"
													className="text-greyish-brown"
													data-golfname="남서울">
													[남서울]경기도 성남시 분당구 안양판교로1201번길
													161 (백현동)
												</option>
												<option
													value="경기도 화성시 송산동 170번지"
													className="text-greyish-brown"
													data-golfname="남수원">
													[남수원]경기도 화성시 송산동 170번지
												</option>
												<option
													value="경상북도 안동시 일직면 풍일로 1887"
													className="text-greyish-brown"
													data-golfname="남안동">
													[남안동]경상북도 안동시 일직면 풍일로 1887
												</option>
												<option
													value="경기도 여주시 가여로 532"
													className="text-greyish-brown"
													data-golfname="남여주">
													[남여주]경기도 여주시 가여로 532
												</option>
												<option
													value="전북 남원시 대산면 월계길 11 (대곡리, 남원상록골프장)"
													className="text-greyish-brown"
													data-golfname="남원상록">
													[남원상록]전북 남원시 대산면 월계길 11 (대곡리,
													남원상록골프장)
												</option>
												<option
													value="경기도 광주시 곤지암읍 부항길 135-38"
													className="text-greyish-brown"
													data-golfname="남촌">
													[남촌]경기도 광주시 곤지암읍 부항길 135-38
												</option>
												<option
													value="강원도 춘천시 신동면 오봉길 156"
													className="text-greyish-brown"
													data-golfname="남춘천">
													[남춘천]강원도 춘천시 신동면 오봉길 156
												</option>
												<option
													value="전북 정읍시 첨단과학로 476 (신정동)"
													className="text-greyish-brown"
													data-golfname="내장산">
													[내장산]전북 정읍시 첨단과학로 476 (신정동)
												</option>
												<option
													value="경남 고성군 회화면 회진로 567 (봉동리)"
													className="text-greyish-brown"
													data-golfname="노벨">
													[노벨]경남 고성군 회화면 회진로 567 (봉동리)
												</option>
												<option
													value="경기 파주시 광탄면 쇠장이길 265"
													className="text-greyish-brown"
													data-golfname="노스팜">
													[노스팜]경기 파주시 광탄면 쇠장이길 265
												</option>
												<option
													value="경기 광주시 삼지곡길 95 (삼동)"
													className="text-greyish-brown"
													data-golfname="뉴서울">
													[뉴서울]경기 광주시 삼지곡길 95 (삼동)
												</option>
												<option
													value="경기도 이천시 모가면 사실로527번길 158"
													className="text-greyish-brown"
													data-golfname="뉴스프링빌">
													[뉴스프링빌]경기도 이천시 모가면 사실로527번길
													158
												</option>
												<option
													value="경기 고양시 덕양구 신원2로 57 (신원동, 뉴코리아컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="뉴코리아">
													[뉴코리아]경기 고양시 덕양구 신원2로 57 (신원동,
													뉴코리아컨트리클럽)
												</option>
												<option
													value="전라남도 담양군 담양읍 깊은실길 169"
													className="text-greyish-brown"
													data-golfname="담양레이나">
													[담양레이나]전라남도 담양군 담양읍 깊은실길 169
												</option>
												<option
													value="경상북도 경산시 진량읍 일연로 718-42"
													className="text-greyish-brown"
													data-golfname="대구">
													[대구]경상북도 경산시 진량읍 일연로 718-42
												</option>
												<option
													value="경기도 포천시 영북면 산정호수로 359-12"
													className="text-greyish-brown"
													data-golfname="대유 몽베르">
													[대유 몽베르]경기도 포천시 영북면 산정호수로
													359-12
												</option>
												<option
													value="경기 양평군 양동면 양동로 756"
													className="text-greyish-brown"
													data-golfname="더스타휴">
													[더스타휴]경기 양평군 양동면 양동로 756
												</option>
												<option
													value="제주특별자치도 서귀포시 남원읍 남조로 1105"
													className="text-greyish-brown"
													data-golfname="더클래식">
													[더클래식]제주특별자치도 서귀포시 남원읍 남조로
													1105
												</option>
												<option
													value="충남 아산시 선장면 삼봉산길 188 (신성리)"
													className="text-greyish-brown"
													data-golfname="도고">
													[도고]충남 아산시 선장면 삼봉산길 188 (신성리)
												</option>
												<option
													value="부산광역시 금정구 하정로 66"
													className="text-greyish-brown"
													data-golfname="동래베네스트">
													[동래베네스트]부산광역시 금정구 하정로 66
												</option>
												<option
													value="경남 양산시 매곡외산로 282 (매곡동, 동부산컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="동부산">
													[동부산]경남 양산시 매곡외산로 282 (매곡동,
													동부산컨트리클럽)
												</option>
												<option
													value="경기도 여주시 가남읍 그랜드그린길 107"
													className="text-greyish-brown"
													data-golfname="동여주">
													[동여주]경기도 여주시 가남읍 그랜드그린길 107
												</option>
												<option
													value="강원도 횡성군 서원면 서원서로339번길 90"
													className="text-greyish-brown"
													data-golfname="동원썬밸리">
													[동원썬밸리]강원도 횡성군 서원면 서원서로339번길
													90
												</option>
												<option
													value="전북 진안군 부귀면부귀로 72-161"
													className="text-greyish-brown"
													data-golfname="동전주써미트">
													[동전주써미트]전북 진안군 부귀면부귀로 72-161
												</option>
												<option
													value="충북 충주시 노은면 감노로 1327"
													className="text-greyish-brown"
													data-golfname="동촌">
													[동촌]충북 충주시 노은면 감노로 1327
												</option>
												<option
													value="경남 창녕군 장마면 영산계성로 469-195 (초곡리, 힐마루골프장)"
													className="text-greyish-brown"
													data-golfname="동훈힐마루">
													[동훈힐마루]경남 창녕군 장마면 영산계성로
													469-195 (초곡리, 힐마루골프장)
												</option>
												<option
													value="인천광역시 서구 거월로 61 "
													className="text-greyish-brown"
													data-golfname="드림파크">
													[드림파크]인천광역시 서구 거월로 61
												</option>
												<option
													value="경남 거제시 장목면 거제북로 1573 (드비치골프장)"
													className="text-greyish-brown"
													data-golfname="드비치">
													[드비치]경남 거제시 장목면 거제북로 1573
													(드비치골프장)
												</option>
												<option
													value="충북 청주시 흥덕구 옥산면 동림2길 149 (동림리)"
													className="text-greyish-brown"
													data-golfname="떼제베">
													[떼제베]충북 청주시 흥덕구 옥산면 동림2길 149
													(동림리)
												</option>
												<option
													value="강원 춘천시 신동면 칠전동길 72 (정족리, 라데나클럽)"
													className="text-greyish-brown"
													data-golfname="라데나">
													[라데나]강원 춘천시 신동면 칠전동길 72 (정족리,
													라데나클럽)
												</option>
												<option
													value="강원 춘천시 동산면 종자리로 436 (조양리, 라비에벨 컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="라비에벨">
													[라비에벨]강원 춘천시 동산면 종자리로 436
													(조양리, 라비에벨 컨트리클럽)
												</option>
												<option
													value="제주특별자치도 제주시 한경면 용금로 998"
													className="text-greyish-brown"
													data-golfname="라온">
													[라온]제주특별자치도 제주시 한경면 용금로 998
												</option>
												<option
													value="제주특별자치도 제주시 명림로 374 (봉개동)"
													className="text-greyish-brown"
													data-golfname="라헨느">
													[라헨느]제주특별자치도 제주시 명림로 374
													(봉개동)
												</option>
												<option
													value="경기도 용인시 처인구 모현읍 능원로 181"
													className="text-greyish-brown"
													data-golfname="레이크사이드">
													[레이크사이드]경기도 용인시 처인구 모현읍 능원로
													181
												</option>
												<option
													value="경기도 양주시 만송로 244"
													className="text-greyish-brown"
													data-golfname="레이크우드">
													[레이크우드]경기도 양주시 만송로 244
												</option>
												<option
													value="경남 함안군 칠원면 운무로 470"
													className="text-greyish-brown"
													data-golfname="레이크힐스경남">
													[레이크힐스경남]경남 함안군 칠원면 운무로 470
												</option>
												<option
													value="제주특별자치도 서귀포시 산록남로 1391 (중문동)"
													className="text-greyish-brown"
													data-golfname="레이크힐스제주">
													[레이크힐스제주]제주특별자치도 서귀포시 산록남로
													1391 (중문동)
												</option>
												<option
													value="충북 음성군 생극면 차생로 168 (생리, 레인보우힐스C.C)"
													className="text-greyish-brown"
													data-golfname="레인보우힐스">
													[레인보우힐스]충북 음성군 생극면 차생로 168
													(생리, 레인보우힐스C.C)
												</option>
												<option
													value="경기도 여주시 산북면 광여로 1115"
													className="text-greyish-brown"
													data-golfname="렉스필드">
													[렉스필드]경기도 여주시 산북면 광여로 1115
												</option>
												<option
													value="강원도 춘천시 동산면 종자리로 148-16"
													className="text-greyish-brown"
													data-golfname="로드힐스">
													[로드힐스]강원도 춘천시 동산면 종자리로 148-16
												</option>
												<option
													value="충북 충주시 신니면 화치3길 35 (대화리, (주)신니개발)"
													className="text-greyish-brown"
													data-golfname="로얄포레">
													[로얄포레]충북 충주시 신니면 화치3길 35 (대화리,
													(주)신니개발)
												</option>
												<option
													value="경상남도 김해시 진례면 고모로134번길 54-49"
													className="text-greyish-brown"
													data-golfname="롯데스카이힐 김해">
													[롯데스카이힐 김해]경상남도 김해시 진례면
													고모로134번길 54-49
												</option>
												<option
													value="충남 부여군 규암면 백제문로 470"
													className="text-greyish-brown"
													data-golfname="롯데스카이힐 부여">
													[롯데스카이힐 부여]충남 부여군 규암면 백제문로
													470
												</option>
												<option
													value="제주특별자치도 서귀포시 색달동 100"
													className="text-greyish-brown"
													data-golfname="롯데스카이힐 제주">
													[롯데스카이힐 제주]제주특별자치도 서귀포시
													색달동 100
												</option>
												<option
													value="경기 화성시 중리길 183 (청계동, 리베라CC클럽하우스)"
													className="text-greyish-brown"
													data-golfname="리베라">
													[리베라]경기 화성시 중리길 183 (청계동,
													리베라CC클럽하우스)
												</option>
												<option
													value="충청남도 천안시 동남구 북면 납안5길 74"
													className="text-greyish-brown"
													data-golfname="마론뉴데이">
													[마론뉴데이]충청남도 천안시 동남구 북면 납안5길
													74
												</option>
												<option
													value="경기 안성시 양성면 안성맞춤대로 2134-36 (노곡리)"
													className="text-greyish-brown"
													data-golfname="마에스트로">
													[마에스트로]경기 안성시 양성면 안성맞춤대로
													2134-36 (노곡리)
												</option>
												<option
													value="경북 경주시 양남면 동남로 982 (신대리, 마우나오션리조트)"
													className="text-greyish-brown"
													data-golfname="마우나오션">
													[마우나오션]경북 경주시 양남면 동남로 982
													(신대리, 마우나오션리조트)
												</option>
												<option
													value="전라남도 화순군 화순읍 오성로 292-90 (무등산CC)"
													className="text-greyish-brown"
													data-golfname="무등산">
													[무등산]전라남도 화순군 화순읍 오성로 292-90
													(무등산CC)
												</option>
												<option
													value="전라남도 무안군 청계면 서호리 818--1"
													className="text-greyish-brown"
													data-golfname="무안">
													[무안]전라남도 무안군 청계면 서호리 818--1
												</option>
												<option
													value="전라북도 무주군 설천면 만선로 185"
													className="text-greyish-brown"
													data-golfname="무주덕유산">
													[무주덕유산]전라북도 무주군 설천면 만선로 185
												</option>
												<option
													value="경북 문경시 마성면 문경골프장길 240 (외어리, (주)문경레저타운)"
													className="text-greyish-brown"
													data-golfname="문경">
													[문경]경북 문경시 마성면 문경골프장길 240
													(외어리, (주)문경레저타운)
												</option>
												<option
													value="경기 화성시 팔탄면 3.1만세로 641-28 (화당리, 발안컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="발리오스">
													[발리오스]경기 화성시 팔탄면 3.1만세로 641-28
													(화당리, 발안컨트리클럽)
												</option>
												<option
													value="충청남도 천안시 동남구 병천면 매성2길 103"
													className="text-greyish-brown"
													data-golfname="버드우드">
													[버드우드]충청남도 천안시 동남구 병천면 매성2길
													103
												</option>
												<option
													value="강원도 평창군 대관령면 올림픽로 715"
													className="text-greyish-brown"
													data-golfname="버치힐">
													[버치힐]강원도 평창군 대관령면 올림픽로 715
												</option>
												<option
													value="경북 김천시 구성면 송죽리 611-2"
													className="text-greyish-brown"
													data-golfname="베네치아">
													[베네치아]경북 김천시 구성면 송죽리 611-2
												</option>
												<option
													value="경기 가평군 가평읍 용추로171번길 100 (승안리, 가평베뉴지골프장)"
													className="text-greyish-brown"
													data-golfname="베뉴지">
													[베뉴지]경기 가평군 가평읍 용추로171번길 100
													(승안리, 가평베뉴지골프장)
												</option>
												<option
													value="전라북도 익산시 웅포면 강변로 130"
													className="text-greyish-brown"
													data-golfname="베어리버">
													[베어리버]전라북도 익산시 웅포면 강변로 130
												</option>
												<option
													value="인천 서구 청라대로316번길 45 (청라동)"
													className="text-greyish-brown"
													data-golfname="베어즈베스트 청라">
													[베어즈베스트 청라]인천 서구 청라대로316번길 45
													(청라동)
												</option>
												<option
													value="경기도 포천시 화현면 달인동로 35 (지현리)"
													className="text-greyish-brown"
													data-golfname="베어크리크">
													[베어크리크]경기도 포천시 화현면 달인동로 35
													(지현리)
												</option>
												<option
													value="강원 춘천시 신동면 혈동리 산123"
													className="text-greyish-brown"
													data-golfname="베어크리크 춘천">
													[베어크리크 춘천]강원 춘천시 신동면 혈동리 산123
												</option>
												<option
													value="부산광역시 기장군 일광면 이천8길 100"
													className="text-greyish-brown"
													data-golfname="베이사이드">
													[베이사이드]부산광역시 기장군 일광면 이천8길 100
												</option>
												<option
													value="울산광역시 울주군 삼동면 삼동로 404"
													className="text-greyish-brown"
													data-golfname="보라">
													[보라]울산광역시 울주군 삼동면 삼동로 404
												</option>
												<option
													value="경상남도 창녕군 부곡면 온천로 445"
													className="text-greyish-brown"
													data-golfname="부곡">
													[부곡]경상남도 창녕군 부곡면 온천로 445
												</option>
												<option
													value="부산광역시 금정구 중앙대로2327번길 112 (노포동)"
													className="text-greyish-brown"
													data-golfname="부산">
													[부산]부산광역시 금정구 중앙대로2327번길 112
													(노포동)
												</option>
												<option
													value="강원도 삼척시 도계읍 도상로 307-84"
													className="text-greyish-brown"
													data-golfname="블랙밸리">
													[블랙밸리]강원도 삼척시 도계읍 도상로 307-84
												</option>
												<option
													value="제주특별자치도 제주시 한림읍 한창로 925-122 (금악리, 블랙스톤골프클럽)"
													className="text-greyish-brown"
													data-golfname="블랙스톤">
													[블랙스톤]제주특별자치도 제주시 한림읍 한창로
													925-122 (금악리, 블랙스톤골프클럽)
												</option>
												<option
													value="경기 이천시 장호원읍 장여로 459-160"
													className="text-greyish-brown"
													data-golfname="블랙스톤 이천">
													[블랙스톤 이천]경기 이천시 장호원읍 장여로
													459-160
												</option>
												<option
													value="경북 경주시 천군동 보불로 391번지"
													className="text-greyish-brown"
													data-golfname="블루원 디아너스">
													[블루원 디아너스]경북 경주시 천군동 보불로
													391번지
												</option>
												<option
													value="경북 상주시 모서면 화현3길 127"
													className="text-greyish-brown"
													data-golfname="블루원상주">
													[블루원상주]경북 상주시 모서면 화현3길 127
												</option>
												<option
													value="경기도 용인시 처인구 원삼면 보개원삼로1534번길 40"
													className="text-greyish-brown"
													data-golfname="블루원용인">
													[블루원용인]경기도 용인시 처인구 원삼면
													보개원삼로1534번길 40
												</option>
												<option
													value="경기 여주시 대신면 고달사로 67 (상구리)"
													className="text-greyish-brown"
													data-golfname="블루헤런">
													[블루헤런]경기 여주시 대신면 고달사로 67
													(상구리)
												</option>
												<option
													value="강원도 홍천군 서면 한치골길 200"
													className="text-greyish-brown"
													data-golfname="비발디파크">
													[비발디파크]강원도 홍천군 서면 한치골길 200
												</option>
												<option
													value="이천시 모가면 어농리 386-1"
													className="text-greyish-brown"
													data-golfname="비에이비스타">
													[비에이비스타]이천시 모가면 어농리 386-1
												</option>
												<option
													value="전라남도 영암군 삼호읍 에프원로 121-1"
													className="text-greyish-brown"
													data-golfname="사우스링스 영암">
													[사우스링스 영암]전라남도 영암군 삼호읍 에프원로
													121-1
												</option>
												<option
													value="경기 이천시 모가면 공원로 64 (소고리)"
													className="text-greyish-brown"
													data-golfname="사우스스프링스">
													[사우스스프링스]경기 이천시 모가면 공원로 64
													(소고리)
												</option>
												<option
													value="경상남도 남해군 창선면 흥선로 1545"
													className="text-greyish-brown"
													data-golfname="사우스케이프">
													[사우스케이프]경상남도 남해군 창선면 흥선로 1545
												</option>
												<option
													value="제주특별자치도 서귀포시 표선면 번영로 2300"
													className="text-greyish-brown"
													data-golfname="사이프러스">
													[사이프러스]제주특별자치도 서귀포시 표선면
													번영로 2300
												</option>
												<option
													value="전라북도 익산시 무왕로38길 111 (덕기동)"
													className="text-greyish-brown"
													data-golfname="상떼힐익산">
													[상떼힐익산]전라북도 익산시 무왕로38길 111
													(덕기동)
												</option>
												<option
													value="강원도 강릉시 저동등길 53 (저동)"
													className="text-greyish-brown"
													data-golfname="샌드파인">
													[샌드파인]강원도 강릉시 저동등길 53 (저동)
												</option>
												<option
													value="강원 홍천군 서면 한서로 247-156 (동막리)"
													className="text-greyish-brown"
													data-golfname="샤인데일">
													[샤인데일]강원 홍천군 서면 한서로 247-156
													(동막리)
												</option>
												<option
													value="경남 사천시 곤양면 흥신로 210 (가화리, 타니골프앤리조트)"
													className="text-greyish-brown"
													data-golfname="서경타니">
													[서경타니]경남 사천시 곤양면 흥신로 210 (가화리,
													타니골프앤리조트)
												</option>
												<option
													value="경상북도 경주시 외동읍 내외로 577-189"
													className="text-greyish-brown"
													data-golfname="서라벌">
													[서라벌]경상북도 경주시 외동읍 내외로 577-189
												</option>
												<option
													value="충남 서산시 대산읍 삼길포7로 6 (화곡리)"
													className="text-greyish-brown"
													data-golfname="서산수">
													[서산수]충남 서산시 대산읍 삼길포7로 6 (화곡리)
												</option>
												<option
													value="경기 파주시 광탄면 혜음로 324 (용미리)"
													className="text-greyish-brown"
													data-golfname="서서울">
													[서서울]경기 파주시 광탄면 혜음로 324 (용미리)
												</option>
												<option
													value="경기 파주시 광탄면 서원길 333 (발랑리, 서원밸리G.C클럽)"
													className="text-greyish-brown"
													data-golfname="서원밸리">
													[서원밸리]경기 파주시 광탄면 서원길 333 (발랑리,
													서원밸리G.C클럽)
												</option>
												<option
													value="전북 고창군 고창읍 석정2로 192 (석정리, 클럽하우스)"
													className="text-greyish-brown"
													data-golfname="석정힐">
													[석정힐]전북 고창군 고창읍 석정2로 192 (석정리,
													클럽하우스)
												</option>
												<option
													value="강원도 양양군 손양면 공항로 230"
													className="text-greyish-brown"
													data-golfname="설해원골든비치">
													[설해원골든비치]강원도 양양군 손양면 공항로 230
												</option>
												<option
													value="경기도 여주시 여양로 530 (오금동)"
													className="text-greyish-brown"
													data-golfname="세라지오">
													[세라지오]경기도 여주시 여양로 530 (오금동)
												</option>
												<option
													value="경상북도 칠곡군 왜관읍 봉계3길 180"
													className="text-greyish-brown"
													data-golfname="세븐밸리">
													[세븐밸리]경상북도 칠곡군 왜관읍 봉계3길 180
												</option>
												<option
													value="여수경도해안단지길22(경호동)"
													className="text-greyish-brown"
													data-golfname="세이지우드 여수경도">
													[세이지우드
													여수경도]여수경도해안단지길22(경호동)
												</option>
												<option
													value="강원 홍천군 두촌면 광석로 898-160 (괘석리)"
													className="text-greyish-brown"
													data-golfname="세이지우드 홍천">
													[세이지우드 홍천]강원 홍천군 두촌면 광석로
													898-160 (괘석리)
												</option>
												<option
													value="제주특별자치도 제주시 구좌읍 선유로 445-55"
													className="text-greyish-brown"
													data-golfname="세인트포">
													[세인트포]제주특별자치도 제주시 구좌읍 선유로
													445-55
												</option>
												<option
													value="세종특별자치시 전의면 운주산로 1510"
													className="text-greyish-brown"
													data-golfname="세종에머슨">
													[세종에머슨]세종특별자치시 전의면 운주산로 1510
												</option>
												<option
													value="세종특별자치시 연기면 정안세종로 1569 (산울리, 세종필드골프클럽)"
													className="text-greyish-brown"
													data-golfname="세종필드">
													[세종필드]세종특별자치시 연기면 정안세종로 1569
													(산울리, 세종필드골프클럽)
												</option>
												<option
													value="강원도 원주시 문막읍 궁말길 193"
													className="text-greyish-brown"
													data-golfname="센추리21">
													[센추리21]강원도 원주시 문막읍 궁말길 193
												</option>
												<option
													value="충북 충주시 노은면 솔고개로 750 (신효리)"
													className="text-greyish-brown"
													data-golfname="센테리움">
													[센테리움]충북 충주시 노은면 솔고개로 750
													(신효리)
												</option>
												<option
													value="경기 여주시 점동면 소피아그린길 84 (현수리)"
													className="text-greyish-brown"
													data-golfname="소피아그린">
													[소피아그린]경기 여주시 점동면 소피아그린길 84
													(현수리)
												</option>
												<option
													value="충남 태안군 태안읍 송암리 1532-3"
													className="text-greyish-brown"
													data-golfname="솔라고">
													[솔라고]충남 태안군 태안읍 송암리 1532-3
												</option>
												<option
													value="경기 여주시 가남읍 솔모로그린길 171 (양귀리)"
													className="text-greyish-brown"
													data-golfname="솔모로">
													[솔모로]경기 여주시 가남읍 솔모로그린길 171
													(양귀리)
												</option>
												<option
													value="경기도 시흥시 마유로 987 (장곡동)"
													className="text-greyish-brown"
													data-golfname="솔트베이">
													[솔트베이]경기도 시흥시 마유로 987 (장곡동)
												</option>
												<option
													value="경기도 양주시 광적면 쇠장이길 435"
													className="text-greyish-brown"
													data-golfname="송추">
													[송추]경기도 양주시 광적면 쇠장이길 435
												</option>
												<option
													value="경기 용인시 기흥구 중부대로 495 (구갈동, 수원컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="수원">
													[수원]경기 용인시 기흥구 중부대로 495 (구갈동,
													수원컨트리클럽)
												</option>
												<option
													value="경기 인천시 중구 운서동 469-1(하늘코스)"
													className="text-greyish-brown"
													data-golfname="스카이72">
													[스카이72]경기 인천시 중구 운서동
													469-1(하늘코스)
												</option>
												<option
													value="경기 인천시 중구 운서동 3238(바다코스)"
													className="text-greyish-brown"
													data-golfname="스카이72">
													[스카이72]경기 인천시 중구 운서동 3238(바다코스)
												</option>
												<option
													value="경기 여주시 북내면 운촌길 254 (운촌리, 스카이밸리CC)"
													className="text-greyish-brown"
													data-golfname="스카이밸리">
													[스카이밸리]경기 여주시 북내면 운촌길 254
													(운촌리, 스카이밸리CC)
												</option>
												<option
													value="경남 함양군 서상면 소로길 207 (대남리)"
													className="text-greyish-brown"
													data-golfname="스카이뷰">
													[스카이뷰]경남 함양군 서상면 소로길 207 (대남리)
												</option>
												<option
													value="충청북도 충주시 앙성면 상대촌1길 198"
													className="text-greyish-brown"
													data-golfname="스타">
													[스타]충청북도 충주시 앙성면 상대촌1길 198
												</option>
												<option
													value="경기 안성시 보개면 동평리 산 11-1"
													className="text-greyish-brown"
													data-golfname="스테이트월셔">
													[스테이트월셔]경기 안성시 보개면 동평리 산 11-1
												</option>
												<option
													value="부산 기장군 일광면 곡천길 317 (용천리)"
													className="text-greyish-brown"
													data-golfname="스톤게이트">
													[스톤게이트]부산 기장군 일광면 곡천길 317
													(용천리)
												</option>
												<option
													value="제주특별자치도 서귀포시 남원읍 서성로 459 (위미리, 스프링데일C.C)"
													className="text-greyish-brown"
													data-golfname="스프링데일">
													[스프링데일]제주특별자치도 서귀포시 남원읍
													서성로 459 (위미리, 스프링데일C.C)
												</option>
												<option
													value="강원 춘천시 동면 금베이길 93-27 (만천리)"
													className="text-greyish-brown"
													data-golfname="스프링베일">
													[스프링베일]강원 춘천시 동면 금베이길 93-27
													(만천리)
												</option>
												<option
													value="전남 순천시 별량면 오실길 333 (덕정리)"
													className="text-greyish-brown"
													data-golfname="승주">
													[승주]전남 순천시 별량면 오실길 333 (덕정리)
												</option>
												<option
													value="충청북도 충주시 앙성면 중방곡길 57-44"
													className="text-greyish-brown"
													data-golfname="시그너스">
													[시그너스]충청북도 충주시 앙성면 중방곡길 57-44
												</option>
												<option
													value="경기도 여주시 북내면 신라그린길 84"
													className="text-greyish-brown"
													data-golfname="신라">
													[신라]경기도 여주시 북내면 신라그린길 84
												</option>
												<option
													value="경기도 안성시 고삼면 개울말길 149"
													className="text-greyish-brown"
													data-golfname="신안">
													[신안]경기도 안성시 고삼면 개울말길 149
												</option>
												<option
													value="경기도 용인시 처인구 이동면 이원로 225"
													className="text-greyish-brown"
													data-golfname="신원">
													[신원]경기도 용인시 처인구 이동면 이원로 225
												</option>
												<option
													value="충청북도 청주시 서원구 남이면 문곡구절골길 235"
													className="text-greyish-brown"
													data-golfname="실크리버">
													[실크리버]충청북도 청주시 서원구 남이면
													문곡구절골길 235
												</option>
												<option
													value="경기 용인시 처인구 백암면 고안로51번길 205"
													className="text-greyish-brown"
													data-golfname="써닝포인트">
													[써닝포인트]경기 용인시 처인구 백암면
													고안로51번길 205
												</option>
												<option
													value="충북 음성군 삼성면 범말길 49 (대사리, 썬벨리컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="썬밸리">
													[썬밸리]충북 음성군 삼성면 범말길 49 (대사리,
													썬벨리컨트리클럽)
												</option>
												<option
													value="경기도 가평군 조종면 운악청계로 809"
													className="text-greyish-brown"
													data-golfname="썬힐">
													[썬힐]경기도 가평군 조종면 운악청계로 809
												</option>
												<option
													value="경기도 가평군 설악면 유명로 961-34"
													className="text-greyish-brown"
													data-golfname="아난티클럽서울">
													[아난티클럽서울]경기도 가평군 설악면 유명로
													961-34
												</option>
												<option
													value="제주 제주시 한림읍 금악리 화전길 82"
													className="text-greyish-brown"
													data-golfname="아덴힐">
													[아덴힐]제주 제주시 한림읍 금악리 화전길 82
												</option>
												<option
													value="경남 합천군 가야면 가조가야로 1916-10"
													className="text-greyish-brown"
													data-golfname="아델스코트">
													[아델스코트]경남 합천군 가야면 가조가야로
													1916-10
												</option>
												<option
													value="경상남도 창원시 진해구 수제로 36"
													className="text-greyish-brown"
													data-golfname="아라미르">
													[아라미르]경상남도 창원시 진해구 수제로 36
												</option>
												<option
													value="충청북도 보은군 보은읍 보은로 148, 2층"
													className="text-greyish-brown"
													data-golfname="아리솔">
													[아리솔]충청북도 보은군 보은읍 보은로 148, 2층
												</option>
												<option
													value="경기도 용인시 처인구 양지면 양대로 290"
													className="text-greyish-brown"
													data-golfname="아시아나">
													[아시아나]경기도 용인시 처인구 양지면 양대로 290
												</option>
												<option
													value="경기 안산시 단원구 대부남동 1111"
													className="text-greyish-brown"
													data-golfname="아일랜드">
													[아일랜드]경기 안산시 단원구 대부남동 1111
												</option>
												<option
													value="전남 영암군 금정면 안적동길 403 (세류리, 아크로컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="아크로">
													[아크로]전남 영암군 금정면 안적동길 403 (세류리,
													아크로컨트리클럽)
												</option>
												<option
													value="경기 안성시 죽산면 걸미로 487 (장계리)"
													className="text-greyish-brown"
													data-golfname="안성">
													[안성]경기 안성시 죽산면 걸미로 487 (장계리)
												</option>
												<option
													value="경기도 안성시 금광면 삼흥로 660"
													className="text-greyish-brown"
													data-golfname="안성베네스트">
													[안성베네스트]경기도 안성시 금광면 삼흥로 660
												</option>
												<option
													value="경기도 군포시 군포로 364 (부곡동)"
													className="text-greyish-brown"
													data-golfname="안양">
													[안양]경기도 군포시 군포로 364 (부곡동)
												</option>
												<option
													value="강원 평창군 대관령면 솔봉로 325 (용산리)"
													className="text-greyish-brown"
													data-golfname="알펜시아">
													[알펜시아]강원 평창군 대관령면 솔봉로 325
													(용산리)
												</option>
												<option
													value="경남 양산시 상북면 충렬로 687 (소토리, 양산컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="양산">
													[양산]경남 양산시 상북면 충렬로 687 (소토리,
													양산컨트리클럽)
												</option>
												<option
													value="양산시 원동면 어실로 910"
													className="text-greyish-brown"
													data-golfname="양산에덴밸리">
													[양산에덴밸리]양산시 원동면 어실로 910
												</option>
												<option
													value="경기 남양주시 화도읍 북한강로 1525-52 (금남리, 양주컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="양주">
													[양주]경기 남양주시 화도읍 북한강로 1525-52
													(금남리, 양주컨트리클럽)
												</option>
												<option
													value="경기 용인시 처인구 양지면 남평로 112 (남곡리, 양지파인리조트)"
													className="text-greyish-brown"
													data-golfname="양지파인">
													[양지파인]경기 용인시 처인구 양지면 남평로 112
													(남곡리, 양지파인리조트)
												</option>
												<option
													value="경기도 양평군 지평면 대평평장길 113-8"
													className="text-greyish-brown"
													data-golfname="양평TPC">
													[양평TPC]경기도 양평군 지평면 대평평장길 113-8
												</option>
												<option
													value="광주 광산구 무진대로 31 (운수동)"
													className="text-greyish-brown"
													data-golfname="어등산">
													[어등산]광주 광산구 무진대로 31 (운수동)
												</option>
												<option
													value="경기 안성시 죽산면 녹배길 175 (장능리)"
													className="text-greyish-brown"
													data-golfname="에덴블루">
													[에덴블루]경기 안성시 죽산면 녹배길 175 (장능리)
												</option>
												<option
													value="충남 금산군 진산면 살구정길 167"
													className="text-greyish-brown"
													data-golfname="에딘버러">
													[에딘버러]충남 금산군 진산면 살구정길 167
												</option>
												<option
													value="충청북도 진천군 백곡면 배티로 818-105"
													className="text-greyish-brown"
													data-golfname="에머슨GC">
													[에머슨GC]충청북도 진천군 백곡면 배티로 818-105
												</option>
												<option
													value="제주특별자치도 제주시 애월읍 평화로 1693-75 (어음리, 에버리스골프장)"
													className="text-greyish-brown"
													data-golfname="에버리스">
													[에버리스]제주특별자치도 제주시 애월읍 평화로
													1693-75 (어음리, 에버리스골프장)
												</option>
												<option
													value="경남 양산시 덕명로 190 (매곡동, 에이원컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="에이원">
													[에이원]경남 양산시 덕명로 190 (매곡동,
													에이원컨트리클럽)
												</option>
												<option
													value="경기도 이천시 호법면 장자터로 115"
													className="text-greyish-brown"
													data-golfname="에이치원 클럽">
													[에이치원 클럽]경기도 이천시 호법면 장자터로 115
												</option>
												<option
													value="강원도 춘천시 남산면 북한강변길 688"
													className="text-greyish-brown"
													data-golfname="엘리시안 강촌">
													[엘리시안 강촌]강원도 춘천시 남산면 북한강변길
													688
												</option>
												<option
													value="제주특별자치도 제주시 애월읍 평화로 1738-116"
													className="text-greyish-brown"
													data-golfname="엘리시안 제주">
													[엘리시안 제주]제주특별자치도 제주시 애월읍
													평화로 1738-116
												</option>
												<option
													value="경기 여주시 월평로 78 (월송동)"
													className="text-greyish-brown"
													data-golfname="여주">
													[여주]경기 여주시 월평로 78 (월송동)
												</option>
												<option
													value="강원 춘천시 남산면 동촌로 667 (수동리)"
													className="text-greyish-brown"
													data-golfname="오너스">
													[오너스]강원 춘천시 남산면 동촌로 667 (수동리)
												</option>
												<option
													value="제주특별자치도 제주시 오라남로 130-16 (오라2동, 오라칸트리클럽)"
													className="text-greyish-brown"
													data-golfname="오라">
													[오라]제주특별자치도 제주시 오라남로 130-16
													(오라2동, 오라칸트리클럽)
												</option>
												<option
													value="경북 영덕군 강구면 동해대로 4265-43 (삼사리, 오션비치골프&amp;리조트)"
													className="text-greyish-brown"
													data-golfname="오션비치">
													[오션비치]경북 영덕군 강구면 동해대로 4265-43
													(삼사리, 오션비치골프&amp;리조트)
												</option>
												<option
													value="경북 영천시 임고면 방목길 34-2 (효리, 오션힐스영천컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="오션힐스영천">
													[오션힐스영천]경북 영천시 임고면 방목길 34-2
													(효리, 오션힐스영천컨트리클럽)
												</option>
												<option
													value="경상북도 청도군 매전면 곰티로 370-204"
													className="text-greyish-brown"
													data-golfname="오션힐스청도">
													[오션힐스청도]경상북도 청도군 매전면 곰티로
													370-204
												</option>
												<option
													value="경북 포항시 북구 송라면 대전길 7 (방석리, 오션힐스포항CC)"
													className="text-greyish-brown"
													data-golfname="오션힐스포항">
													[오션힐스포항]경북 포항시 북구 송라면 대전길 7
													(방석리, 오션힐스포항CC)
												</option>
												<option
													value="강원도 원주시 지정면 오크밸리1길 66"
													className="text-greyish-brown"
													data-golfname="오크밸리">
													[오크밸리]강원도 원주시 지정면 오크밸리1길 66
												</option>
												<option
													value="강원도 태백시 서학로 861 (황지동)"
													className="text-greyish-brown"
													data-golfname="오투">
													[오투]강원도 태백시 서학로 861 (황지동)
												</option>
												<option
													value="경상북도 영천시 고경면 호국로 1221-24"
													className="text-greyish-brown"
													data-golfname="오펠">
													[오펠]경상북도 영천시 고경면 호국로 1221-24
												</option>
												<option
													value="강원도 횡성군 서원면 경강로유현6길 28"
													className="text-greyish-brown"
													data-golfname="옥스필드">
													[옥스필드]강원도 횡성군 서원면 경강로유현6길 28
												</option>
												<option
													value="경남 창원시 진해구 가주로 133 (용원동, 용원GC클럽)"
													className="text-greyish-brown"
													data-golfname="용원">
													[용원]경남 창원시 진해구 가주로 133 (용원동,
													용원GC클럽)
												</option>
												<option
													value="강원도 평창군 대관령면 올림픽로 715"
													className="text-greyish-brown"
													data-golfname="용평">
													[용평]강원도 평창군 대관령면 올림픽로 715
												</option>
												<option
													value="제주특별자치도 서귀포시 산록남로 2914 (상효동)"
													className="text-greyish-brown"
													data-golfname="우리들">
													[우리들]제주특별자치도 서귀포시 산록남로 2914
													(상효동)
												</option>
												<option
													value="충남 천안시 동남구 목천읍 충절로 1048-68 (운전리, 우정힐스컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="우정힐스 CC">
													[우정힐스 CC]충남 천안시 동남구 목천읍 충절로
													1048-68 (운전리, 우정힐스컨트리클럽)
												</option>
												<option
													value="울산 울주군 웅촌면 웅촌로 1 (대대리)"
													className="text-greyish-brown"
													data-golfname="울산">
													[울산]울산 울주군 웅촌면 웅촌로 1 (대대리)
												</option>
												<option
													value="강원 횡성군 둔내면 조항로 360"
													className="text-greyish-brown"
													data-golfname="웰리힐리">
													[웰리힐리]강원 횡성군 둔내면 조항로 360
												</option>
												<option
													value="경기 이천시 모가면 사실로725번길 119-73"
													className="text-greyish-brown"
													data-golfname="웰링턴">
													[웰링턴]경기 이천시 모가면 사실로725번길 119-73
												</option>
												<option
													value="경기도 안성시 서운면 오촌길 97-31"
													className="text-greyish-brown"
													data-golfname="윈체스트안성">
													[윈체스트안성]경기도 안성시 서운면 오촌길 97-31
												</option>
												<option
													value="대전광역시 유성구 현충원로 200 (덕명동)"
													className="text-greyish-brown"
													data-golfname="유성">
													[유성]대전광역시 유성구 현충원로 200 (덕명동)
												</option>
												<option
													value="경기 용인시 처인구 백옥대로 860-38 (호동, 은화삼C.C)"
													className="text-greyish-brown"
													data-golfname="은화삼">
													[은화삼]경기 용인시 처인구 백옥대로 860-38
													(호동, 은화삼C.C)
												</option>
												<option
													value="충청북도 청원군 미원면 대신2길 31"
													className="text-greyish-brown"
													data-golfname="이븐데일">
													[이븐데일]충청북도 청원군 미원면 대신2길 31
												</option>
												<option
													value="경기 광주시 곤지암읍 건업길 195 (건업리)"
													className="text-greyish-brown"
													data-golfname="이스트밸리">
													[이스트밸리]경기 광주시 곤지암읍 건업길 195
													(건업리)
												</option>
												<option
													value="경기 이천시 설성면 설가로 602 (송계리)"
													className="text-greyish-brown"
													data-golfname="이천마이다스">
													[이천마이다스]경기 이천시 설성면 설가로 602
													(송계리)
												</option>
												<option
													value="경기도 여주시 금사면 장흥로 416"
													className="text-greyish-brown"
													data-golfname="이포">
													[이포]경기도 여주시 금사면 장흥로 416
												</option>
												<option
													value="인천 서구 도요지로 37 (경서동, 인천국제 C.C Club House)"
													className="text-greyish-brown"
													data-golfname="인천국제">
													[인천국제]인천 서구 도요지로 37 (경서동,
													인천국제 C.C Club House)
												</option>
												<option
													value="경북 경산시 삼성현로 614-26 (평산동, 인터불고경산컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="인터불고">
													[인터불고]경북 경산시 삼성현로 614-26 (평산동,
													인터불고경산컨트리클럽)
												</option>
												<option
													value="경기 포천시 일동면 화동로 738 (유동리)"
													className="text-greyish-brown"
													data-golfname="일동레이크">
													[일동레이크]경기 포천시 일동면 화동로 738
													(유동리)
												</option>
												<option
													value="충북 충주시 금가면 다래울길 52"
													className="text-greyish-brown"
													data-golfname="임페리얼레이크">
													[임페리얼레이크]충북 충주시 금가면 다래울길 52
												</option>
												<option
													value="경기 여주군 가남면 삼군리 산 44"
													className="text-greyish-brown"
													data-golfname="자유">
													[자유]경기 여주군 가남면 삼군리 산 44
												</option>
												<option
													value="인천광역시 연수구 아카데미로 209 (송도동)"
													className="text-greyish-brown"
													data-golfname="잭니클라우스">
													[잭니클라우스]인천광역시 연수구 아카데미로 209
													(송도동)
												</option>
												<option
													value="전북 임실군 신덕면 수지로 559-90 (지장리, 전주샹그릴라컨트리클럽(골프장))"
													className="text-greyish-brown"
													data-golfname="전주샹그릴라">
													[전주샹그릴라]전북 임실군 신덕면 수지로 559-90
													(지장리, 전주샹그릴라컨트리클럽(골프장))
												</option>
												<option
													value="경남 김해시 주촌면 서부로1637번길 299-194 (덕암리)"
													className="text-greyish-brown"
													data-golfname="정산">
													[정산]경남 김해시 주촌면 서부로1637번길 299-194
													(덕암리)
												</option>
												<option
													value="강원 춘천시 남산면 경춘로 212-30 (서천리, 제이드팰리스G.C.)"
													className="text-greyish-brown"
													data-golfname="제이드팰리스">
													[제이드팰리스]강원 춘천시 남산면 경춘로 212-30
													(서천리, 제이드팰리스G.C.)
												</option>
												<option
													value="경기 안산시 상록구 태마당로 28 (부곡동, 제일문화프라자)제일컨트리클럽"
													className="text-greyish-brown"
													data-golfname="제일">
													[제일]경기 안산시 상록구 태마당로 28 (부곡동,
													제일문화프라자)제일컨트리클럽
												</option>
												<option
													value="제주특별자치도 제주시 516로 2695 (영평동)"
													className="text-greyish-brown"
													data-golfname="제주">
													[제주]제주특별자치도 제주시 516로 2695 (영평동)
												</option>
												<option
													value="충북 음성군 삼성면 덕호로 382 (용대리, 젠스필드CC)"
													className="text-greyish-brown"
													data-golfname="젠스필드">
													[젠스필드]충북 음성군 삼성면 덕호로 382 (용대리,
													젠스필드CC)
												</option>
												<option
													value="제주특별자치도 서귀포시 중문관광로72번길 60 (색달동, 중문골프장)"
													className="text-greyish-brown"
													data-golfname="중문">
													[중문]제주특별자치도 서귀포시 중문관광로72번길
													60 (색달동, 중문골프장)
												</option>
												<option
													value="경기도 광주시 곤지암읍 경충대로 451"
													className="text-greyish-brown"
													data-golfname="중부">
													[중부]경기도 광주시 곤지암읍 경충대로 451
												</option>
												<option
													value="충청북도 충주시 산척면 인등로 392"
													className="text-greyish-brown"
													data-golfname="중원">
													[중원]충청북도 충주시 산척면 인등로 392
												</option>
												<option
													value="경기도 용인시 처인구 원삼면 죽양대로 2000번길 60"
													className="text-greyish-brown"
													data-golfname="지산">
													[지산]경기도 용인시 처인구 원삼면 죽양대로
													2000번길 60
												</option>
												<option
													value="경남 진주시 진성면 진성로464번길 82 (구천리, 진주 컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="진주">
													[진주]경남 진주시 진성면 진성로464번길 82
													(구천리, 진주 컨트리클럽)
												</option>
												<option
													value="경남 창원시 의창구 대봉로 137 (봉림동, (주)창원컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="창원">
													[창원]경남 창원시 의창구 대봉로 137 (봉림동,
													(주)창원컨트리클럽)
												</option>
												<option
													value="충북 진천군 이월면 진안로 347-123 (신계리, 천룡컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="천룡">
													[천룡]충북 진천군 이월면 진안로 347-123 (신계리,
													천룡컨트리클럽)
												</option>
												<option
													value="충청남도 천안시 동남구 수신면 수신로 576"
													className="text-greyish-brown"
													data-golfname="천안상록">
													[천안상록]충청남도 천안시 동남구 수신면 수신로
													576
												</option>
												<option
													value="경기 가평군 설악면 다락재로 73-111 (이천리, 청평마이다스골프장)"
													className="text-greyish-brown"
													data-golfname="청평마이다스">
													[청평마이다스]경기 가평군 설악면 다락재로 73-111
													(이천리, 청평마이다스골프장)
												</option>
												<option
													value="경기 하남시 감이로 317 (감이동)"
													className="text-greyish-brown"
													data-golfname="캐슬렉스">
													[캐슬렉스]경기 하남시 감이로 317 (감이동)
												</option>
												<option
													value="제주특별자치도 서귀포시 안덕면 평화로 1241"
													className="text-greyish-brown"
													data-golfname="캐슬렉스제주">
													[캐슬렉스제주]제주특별자치도 서귀포시 안덕면
													평화로 1241
												</option>
												<option
													value="경기도 용인시 처인구 이동면 서리 784-7"
													className="text-greyish-brown"
													data-golfname="코리아">
													[코리아]경기도 용인시 처인구 이동면 서리 784-7
												</option>
												<option
													value="충북 음성군 음성읍 동음로 318"
													className="text-greyish-brown"
													data-golfname="코스카">
													[코스카]충북 음성군 음성읍 동음로 318
												</option>
												<option
													value="경기 광주시 곤지암읍 오향길 180 (오향리)"
													className="text-greyish-brown"
													data-golfname="큐로">
													[큐로]경기 광주시 곤지암읍 오향길 180 (오향리)
												</option>
												<option
													value="제주특별자치도 제주시 조천읍 북흘로 144"
													className="text-greyish-brown"
													data-golfname="크라운">
													[크라운]제주특별자치도 제주시 조천읍 북흘로 144
												</option>
												<option
													value="경기도 가평군 상면 대보간선로 602-111"
													className="text-greyish-brown"
													data-golfname="크리스탈밸리">
													[크리스탈밸리]경기도 가평군 상면 대보간선로
													602-111
												</option>
												<option
													value="강원도 홍천군 서면 장락동길 111"
													className="text-greyish-brown"
													data-golfname="클럽모우">
													[클럽모우]강원도 홍천군 서면 장락동길 111
												</option>
												<option
													value="경기 남양주시 화도읍 마치로 226-220 (녹촌리, (주)비전힐스)"
													className="text-greyish-brown"
													data-golfname="클럽비전힐스">
													[클럽비전힐스]경기 남양주시 화도읍 마치로
													226-220 (녹촌리, (주)비전힐스)
												</option>
												<option
													value="충북 충주시 주덕읍 기업도시3로 2 (화곡리, 킹스데일)"
													className="text-greyish-brown"
													data-golfname="킹스데일">
													[킹스데일]충북 충주시 주덕읍 기업도시3로 2
													(화곡리, 킹스데일)
												</option>
												<option
													value="제주특별자치도 제주시 애월읍 화전길 201"
													className="text-greyish-brown"
													data-golfname="타미우스">
													[타미우스]제주특별자치도 제주시 애월읍 화전길
													201
												</option>
												<option
													value="경기도 파주시 파평면 술이홀로 1857-100"
													className="text-greyish-brown"
													data-golfname="타이거">
													[타이거]경기도 파주시 파평면 술이홀로 1857-100
												</option>
												<option
													value="경기도 용인시 기흥구 흥덕4로 77 (영덕동)"
													className="text-greyish-brown"
													data-golfname="태광">
													[태광]경기도 용인시 기흥구 흥덕4로 77 (영덕동)
												</option>
												<option
													value="서울특별시 노원구 화랑로 574 (공릉동)"
													className="text-greyish-brown"
													data-golfname="태릉">
													[태릉]서울특별시 노원구 화랑로 574 (공릉동)
												</option>
												<option
													value="충청남도 태안군 근흥면 갈음이길 77"
													className="text-greyish-brown"
													data-golfname="태안비치">
													[태안비치]충청남도 태안군 근흥면 갈음이길 77
												</option>
												<option
													value="전북 정읍시 태인면 상증길 6-22"
													className="text-greyish-brown"
													data-golfname="태인">
													[태인]전북 정읍시 태인면 상증길 6-22
												</option>
												<option
													value="제주특별자치도 서귀포시 안덕면 한창로 365"
													className="text-greyish-brown"
													data-golfname="테디밸리">
													[테디밸리]제주특별자치도 서귀포시 안덕면 한창로
													365
												</option>
												<option
													value="경남 양산시 하북면 신평남부길 78-130"
													className="text-greyish-brown"
													data-golfname="통도파인이스트">
													[통도파인이스트]경남 양산시 하북면 신평남부길
													78-130
												</option>
												<option
													value="경기 동두천시 평화로 3202 (하봉암동)"
													className="text-greyish-brown"
													data-golfname="티클라우드">
													[티클라우드]경기 동두천시 평화로 3202 (하봉암동)
												</option>
												<option
													value="강원 춘천시 남면 소주고개로 145-10 (후동리)"
													className="text-greyish-brown"
													data-golfname="파가니카">
													[파가니카]강원 춘천시 남면 소주고개로 145-10
													(후동리)
												</option>
												<option
													value="경북 칠곡군 왜관읍 봉계로 263 (매원리, 파미힐스CC)"
													className="text-greyish-brown"
													data-golfname="파미힐스">
													[파미힐스]경북 칠곡군 왜관읍 봉계로 263 (매원리,
													파미힐스CC)
												</option>
												<option
													value="강원도 고성군 토성면 잼버리동로 267"
													className="text-greyish-brown"
													data-golfname="파인리즈">
													[파인리즈]강원도 고성군 토성면 잼버리동로 267
												</option>
												<option
													value="강원도 삼척시 근덕면 미근로 1629"
													className="text-greyish-brown"
													data-golfname="파인밸리">
													[파인밸리]강원도 삼척시 근덕면 미근로 1629
												</option>
												<option
													value="전라남도 해남군 화원면 시아로 224"
													className="text-greyish-brown"
													data-golfname="파인비치">
													[파인비치]전라남도 해남군 화원면 시아로 224
												</option>
												<option
													value="충청남도 당진시 송산면 무수들길 90"
													className="text-greyish-brown"
													data-golfname="파인스톤">
													[파인스톤]충청남도 당진시 송산면 무수들길 90
												</option>
												<option
													value="경기도 안성시 양성면 안성맞춤대로 2417-13"
													className="text-greyish-brown"
													data-golfname="파인크리크">
													[파인크리크]경기도 안성시 양성면 안성맞춤대로
													2417-13
												</option>
												<option
													value="전라남도 순천시 주암면 송광사길 99"
													className="text-greyish-brown"
													data-golfname="파인힐스">
													[파인힐스]전라남도 순천시 주암면 송광사길 99
												</option>
												<option
													value="경기 파주시 법원읍 화합로 306 (갈곡리)"
													className="text-greyish-brown"
													data-golfname="파주">
													[파주]경기 파주시 법원읍 화합로 306 (갈곡리)
												</option>
												<option
													value="대구시 동구 팔공산로 237길 186"
													className="text-greyish-brown"
													data-golfname="팔공">
													[팔공]대구시 동구 팔공산로 237길 186
												</option>
												<option
													value="경기 여주시 점동면 점동로 181 (사곡리)"
													className="text-greyish-brown"
													data-golfname="페럼">
													[페럼]경기 여주시 점동면 점동로 181 (사곡리)
												</option>
												<option
													value="경기도 포천시 신북면 포천로 2499"
													className="text-greyish-brown"
													data-golfname="포천아도니스">
													[포천아도니스]경기도 포천시 신북면 포천로 2499
												</option>
												<option
													value="경기도 포천시 군내면 반월산성로375번길 34"
													className="text-greyish-brown"
													data-golfname="포천힐스">
													[포천힐스]경기도 포천시 군내면 반월산성로375번길
													34
												</option>
												<option
													value="경기도 포천시 가산면 금우로 276"
													className="text-greyish-brown"
													data-golfname="푸른솔포천">
													[푸른솔포천]경기도 포천시 가산면 금우로 276
												</option>
												<option
													value="경기도 가평군 설악면 유명로 1243-199"
													className="text-greyish-brown"
													data-golfname="프리스틴밸리">
													[프리스틴밸리]경기도 가평군 설악면 유명로
													1243-199
												</option>
												<option
													value="충청남도 공주시 정안면 방자들길 81-50"
													className="text-greyish-brown"
													data-golfname="프린세스">
													[프린세스]충청남도 공주시 정안면 방자들길 81-50
												</option>
												<option
													value="강원 속초시 미시령로2983번길 111 (장사동)"
													className="text-greyish-brown"
													data-golfname="플라자CC 설악">
													[플라자CC 설악]강원 속초시 미시령로2983번길 111
													(장사동)
												</option>
												<option
													value="경기도 용인시 처인구 남사면 봉무로153번길 79"
													className="text-greyish-brown"
													data-golfname="플라자CC 용인">
													[플라자CC 용인]경기도 용인시 처인구 남사면
													봉무로153번길 79
												</option>
												<option
													value="강원 춘천시 동산면 새술막길 438 (군자리)"
													className="text-greyish-brown"
													data-golfname="플레이어스">
													[플레이어스]강원 춘천시 동산면 새술막길 438
													(군자리)
												</option>
												<option
													value="제주특별자치도 서귀포시 안덕면 산록남로 863 (상천리)"
													className="text-greyish-brown"
													data-golfname="핀크스">
													[핀크스]제주특별자치도 서귀포시 안덕면 산록남로
													863 (상천리)
												</option>
												<option
													value="경기 포천시 일동면 운악청계로 1507 (기산리)"
													className="text-greyish-brown"
													data-golfname="필로스">
													[필로스]경기 포천시 일동면 운악청계로 1507
													(기산리)
												</option>
												<option
													value="강원도 정선군 고한읍 고한7길 399"
													className="text-greyish-brown"
													data-golfname="하이원">
													[하이원]강원도 정선군 고한읍 고한7길 399
												</option>
												<option
													value="제주특별자치도 제주시 선돌목동길 56-70"
													className="text-greyish-brown"
													data-golfname="한라산">
													[한라산]제주특별자치도 제주시 선돌목동길 56-70
												</option>
												<option
													value="경기 용인시 처인구 남사면 경기동로 628 (창리, 레이크힐스C.C)"
													className="text-greyish-brown"
													data-golfname="한림용인">
													[한림용인]경기 용인시 처인구 남사면 경기동로 628
													(창리, 레이크힐스C.C)
												</option>
												<option
													value="경기 용인시 기흥구 구교동로 151 (마북동, 한성컨트리클럽)"
													className="text-greyish-brown"
													data-golfname="한성">
													[한성]경기 용인시 기흥구 구교동로 151 (마북동,
													한성컨트리클럽)
												</option>
												<option
													value="경기 고양시 덕양구 고양대로1643번길 164 (원당동)"
													className="text-greyish-brown"
													data-golfname="한양">
													[한양]경기 고양시 덕양구 고양대로1643번길 164
													(원당동)
												</option>
												<option
													value="경기도 용인시 처인구 남사면 전나무골길2번길 94"
													className="text-greyish-brown"
													data-golfname="한원">
													[한원]경기도 용인시 처인구 남사면
													전나무골길2번길 94
												</option>
												<option
													value="전남 함평군 학교면 서당매길 242"
													className="text-greyish-brown"
													data-golfname="함평엘리체">
													[함평엘리체]전남 함평군 학교면 서당매길 242
												</option>
												<option
													value="경기도 남양주시 화도읍 재재기로190번길 160"
													className="text-greyish-brown"
													data-golfname="해비치(서울)">
													[해비치(서울)]경기도 남양주시 화도읍
													재재기로190번길 160
												</option>
												<option
													value="제주특별자치도 서귀포시 남원읍 원님로399번길 319"
													className="text-greyish-brown"
													data-golfname="해비치(제주)">
													[해비치(제주)]제주특별자치도 서귀포시 남원읍
													원님로399번길 319
												</option>
												<option
													value="경기 여주시 명품1로 76 (연라동)"
													className="text-greyish-brown"
													data-golfname="해슬리나인브릿지">
													[해슬리나인브릿지]경기 여주시 명품1로 76
													(연라동)
												</option>
												<option
													value="부산광역시 기장군 정관면 병산2로 265"
													className="text-greyish-brown"
													data-golfname="해운대">
													[해운대]부산광역시 기장군 정관면 병산2로 265
												</option>
												<option
													value="부산광역시 기장군 기장읍 대변로 74(해운대비치 골프앤리조트)"
													className="text-greyish-brown"
													data-golfname="해운대비치">
													[해운대비치]부산광역시 기장군 기장읍 대변로
													74(해운대비치 골프앤리조트)
												</option>
												<option
													value="전라남도 나주시 다도면 다도로 171-60"
													className="text-greyish-brown"
													data-golfname="해피니스">
													[해피니스]전라남도 나주시 다도면 다도로 171-60
												</option>
												<option
													value="경기도 용인시 처인구 이동면 화산로 239 (화산리, 화산C.C)"
													className="text-greyish-brown"
													data-golfname="화산">
													[화산]경기도 용인시 처인구 이동면 화산로 239
													(화산리, 화산C.C)
												</option>
												<option
													value="경기 화성시 풀무골로60번길 80 (중동)"
													className="text-greyish-brown"
													data-golfname="화성상록">
													[화성상록]경기 화성시 풀무골로60번길 80 (중동)
												</option>
												<option
													value="전남 화순군 도곡면 천태로 1000-151"
													className="text-greyish-brown"
													data-golfname="화순">
													[화순]전남 화순군 도곡면 천태로 1000-151
												</option>
												<option
													value="전남 화순군 춘양면 장곡길 55"
													className="text-greyish-brown"
													data-golfname="화순엘리체">
													[화순엘리체]전남 화순군 춘양면 장곡길 55
												</option>
												<option
													value="경기도 이천시 모가면 공원로 64"
													className="text-greyish-brown"
													data-golfname="휘닉스스프링스">
													[휘닉스스프링스]경기도 이천시 모가면 공원로 64
												</option>
												<option
													value="강원도 평창군 봉평면 태기로 227-84, 일원"
													className="text-greyish-brown"
													data-golfname="휘닉스평창">
													[휘닉스평창]강원도 평창군 봉평면 태기로 227-84,
													일원
												</option>
												<option
													value="강원 춘천시 남산면 동촌로 501 (행촌리, 휘슬링락CC)"
													className="text-greyish-brown"
													data-golfname="휘슬링락">
													[휘슬링락]강원 춘천시 남산면 동촌로 501 (행촌리,
													휘슬링락CC)
												</option>
												<option
													value="강원 홍천군 남면 한서로 2840 (화전리)"
													className="text-greyish-brown"
													data-golfname="힐드로사이">
													[힐드로사이]강원 홍천군 남면 한서로 2840
													(화전리)
												</option>
											</select>
											<span
												className="select2 select2-container select2-container--default"
												dir="ltr"
												data-select2-id="1"
												style="width: 100%">
												<span className="selection">
													<span
														className="select2-selection select2-selection--single"
														role="combobox"
														aria-haspopup="true"
														aria-expanded="false"
														tabindex="0"
														aria-disabled="false"
														aria-labelledby="select2-golfzone-container">
														<span
															className="select2-selection__rendered"
															id="select2-golfzone-container"
															role="textbox"
															aria-readonly="true"
															title="[88]경기 용인시 기흥구 석성로521번길 169 (청덕동, 88컨트리클럽)">
															[88]경기 용인시 기흥구 석성로521번길 169
															(청덕동, 88컨트리클럽)
														</span>
														<span
															className="select2-selection__arrow"
															role="presentation">
															<b role="presentation"></b>
														</span>
													</span>
												</span>
												<span
													className="dropdown-wrapper"
													aria-hidden="true"></span>
											</span>
										</div>
										<div>
											<div className="d-flex justify-content-between align-items-center border-bottom cmb-10">
												<input
													type="text"
													name="golfZone"
													id="mPro_golfZone"
													className="form-control border-0 bg-transparent no-focus cursor-auto"
													placeholder="선택안됨"
													value="선택안함"
													readonly=""
													required=""
												/>
												<i
													className="fas fa-times text-danger cursor-pointer"
													onclick="clearTarget('#mPro_golfZone', 'value');"
													aria-hidden="true"></i>
											</div>
										</div>
									</div>

									<div className="row align-items-center cmb-30">
										<div className="col-auto w-100" style="height: 35px">
											<span className="form_title">근무 시작 년도</span>
										</div>
										<select
											name="year"
											id="reg_house_yearStartWork"
											className="form-control underbarInput"
											style="padding-top: 11px">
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
									</div>

									{/*경력 추가시 데이터 입출력지점. 나중에 제대로 된 데이터 들어오면 수정해야한다. 순위 같은 추가 데이터가 들어가야함*/}
									{/*        해당 모달창은 방식이 바뀌어서 비활성화*/}
									{/*        <p className="form_title cmb-10">경력</p>*/}
									{/*        <p className="cmb-10" id="career" name="career" style="font-size:0.875rem; color:#aeaeae">※경력은 최근 3년의 캐디 경력을 입력해주시고, 그 외에는 본인의 우승경력을 입력해주세요.</p>*/}
									{/*        <button className="btn btn-light btn-white cmb-20" type="button" data-bs-toggle="modal" data-bs-target="#chkCareerModal">+경력 추가</button>*/}
									{/*        <div className="row cmb-20 carrerDiv">*/}
									{/*        </div>*/}

									<div className="rg002_inputBox">
										<p className="form_title cmb-10">경력</p>

										<div className="row align-items-center w-100 cmb-30">
											<p
												className="cmb-10"
												id="career"
												name="career"
												style="font-size: 0.875rem; color: #aeaeae">
												※경력은 최근 3년의 캐디 경력을 입력해주시고, 그
												외에는 본인의 우승경력을 입력해주세요.
											</p>

											<div className="col-10">
												<div className="d-flex">
													<select
														className="rgAgen001_memberAddSelect"
														id="tourType"
														name="tourType">
														{/*onchange="changeStyleColor(this, 'var(--greyish-brown');"*/}
														<option
															value="KPGA"
															className="text-greyish-brown"
															selected="">
															KPGA
														</option>
														<option
															value="KLPGA"
															className="text-greyish-brown">
															KLPGA
														</option>
													</select>
													{/*<input type="number" name="house_year" id="house_year" className="form-control underbarInput rgAgen001_name me-2" placeholder="경기연도">*/}
													<select
														name="house_year"
														id="house_year"
														className="form-control underbarInput rgAgen001_name me-2">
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
													<input
														type="text"
														name="comp_name"
														id="comp_name"
														className="form-control underbarInput rgAgen001_name me-2"
														placeholder="대회명"
													/>
													<input
														type="button"
														className="btn btn-dark rgAgen001_memberAddBtn"
														value="추가"
														id="comp_addBtn"
													/>
												</div>
											</div>
											<div className="col">
												<div className="d-flex">
													<input
														type="date"
														name="sdt"
														id="comp_sdt"
														className="form-control underbarInput rgAgen001_name me-2"
														placeholder="시작날짜"
													/>
													<input
														type="date"
														name="edt"
														id="comp_edt"
														className="form-control underbarInput rgAgen001_name me-2"
														placeholder="종료날짜"
													/>
													<input
														type="number"
														name="grade"
														id="comp_grade"
														className="form-control underbarInput rgAgen001_memNum me-2"
														placeholder="순위"
													/>
												</div>
											</div>
										</div>
										<div className="d-flex w-100">
											<table
												className="table table-hover text-center rgAgen001_table"
												id="comp_table">
												<thead>
													<tr>
														<th>투어</th>
														<th>연도</th>
														<th>대회명</th>
														<th>날짜</th>
														<th>순위</th>
														<th>관리</th>
													</tr>
												</thead>
												<tbody className="proTbody"></tbody>
											</table>
										</div>
									</div>
									<button
										type="button"
										className="btn btn-dark nextPageButton"
										id="reg_house_submitBtn"
										onclick="updateInfo(this)">
										회원가입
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
