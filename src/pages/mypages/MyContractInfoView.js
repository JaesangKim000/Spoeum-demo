import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { changeStyleColor, REG_EMAIL, REG_PASSWORD } from '../../utils'

export const MyContractInfoView = ({ ...props }) => {
	const { register, watch, setValue, resetField, handleSubmit } = useForm({
		defaultValues: {
			isSalaryTaxIncluded: 'true',
			payrollCycles: 'weekly',
			isIncentiveTaxIncluded: 'true',
		},
		mode: 'onBlur',
	})

	const [preferredIncentiveVisible, setPreferredIncentiveVisible] = useState(false)

	const onSubmit = async (data) => {
		// TODO: update contract info
	}

	const addPreferredIncentive = () => {
		resetField('preferredIncentive2')

		setPreferredIncentiveVisible(true)
	}
	const destroyPreferredIncentive = () => {
		resetField('preferredIncentive3')

		setPreferredIncentiveVisible(false)
	}

	const onChangeNumber = (fieldName) => (event) => {
		const parsedNumber = event.target.value
			.replace(/^([^.]*\.)|\.+/g, '$1')
			.replace(/[^\d.]+/g, '')

		setValue(fieldName, parsedNumber)
	}

	const onClickAbroad = (fieldName) => (event) => {
		setValue(fieldName, event?.target?.checked)
	}

	const rangeYears = () => {
		const currentYear = new Date().getFullYear()
		const result = []

		for (let i = currentYear; i > currentYear - 51; --i) {
			result.push(i)
		}

		return result
	}

	const years = rangeYears()

	return (
		<div className="wrap register_page re_form form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							id="form_matchingPro"
							className="needs-validation"
							noValidate
							onSubmit={handleSubmit(onSubmit)}>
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
												id="rgTour_paymentTax_1"
												autoComplete="off"
												value="true"
												{...register('isSalaryTaxIncluded')}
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
												id="rgTour_paymentTax_2"
												autoComplete="off"
												value="false"
												{...register('isSalaryTaxIncluded')}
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
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															onKeyUp="getNumber(this)"
															value="1,000,000"
															placeholder="금액을 입력해 주세요."
															{...register('weeklySalaryForKPGA', {
																required: true,
															})}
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
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															onKeyUp="getNumber(this)"
															value="1,000,000"
															placeholder="금액을 입력해 주세요."
															{...register('weeklySalaryForKLPGA', {
																required: true,
															})}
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
												autoComplete="off"
												value="weekly"
												{...register('payrollCycles', {})}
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
												autoComplete="off"
												value="annual"
												{...register('payrollCycles')}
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
												autoComplete="off"
												value="perGame"
												{...register('payrollCycles')}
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
												value="true"
												{...register('isIncentiveTaxIncluded')}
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
												value="false"
												{...register('isIncentiveTaxIncluded')}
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
													우승
												</div>
												<div className="col-md-4 col-3 d-flex">
													<div className="incentiveItemInput underbarInput">
														<input
															type="text"
															maxLength="2"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
															{...register('preferredIncentive1', {
																required: true,
																onChange:
																	onChangeNumber(
																		'preferredIncentive1',
																	),
															})}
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
										{preferredIncentiveVisible && (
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
															<span>2</span>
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
																{...register(
																	'preferredIncentive2',
																	{
																		required: true,
																		onChange:
																			onChangeNumber(
																				'preferredIncentive2',
																			),
																	},
																)}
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
															onClick={destroyPreferredIncentive}>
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
										)}
										<div className="col-12 cmb-10" id="incencutBox">
											<div className="row flex-nowrap align-items-center">
												<div className="col-1 fontSize-16 font-SB00 text-end incenNum">
													{preferredIncentiveVisible ? 3 : 2}
												</div>
												<div className="col fontSize-16 font-SB00 text-end">
													CUT통과
												</div>
												<div className="col-md-4 col-3 d-flex">
													<div className="incentiveItemInput underbarInput">
														<input
															type="text"
															maxLength="2"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"
															value="5"
															{...register(
																preferredIncentiveVisible
																	? 'preferredIncentive3'
																	: 'preferredIncentive2',
																{
																	required: true,
																	onChange: onChangeNumber(
																		preferredIncentiveVisible
																			? 'preferredIncentive3'
																			: 'preferredIncentive2',
																	),
																},
															)}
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
										onClick={addPreferredIncentive}>
										+ 추가하기
									</button>

									<p className="form_title">업무 외 비용</p>
									<div className="row align-items-center cmb-10">
										<div className="col-auto regNWExpensesText text-end">
											제주대회 출전 시
										</div>
										{watch('expenseReimbursementJeju') === 'true' && (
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
															onkeyup="getNumber(this); input_validation(this, `closest('.regUnderbarInput')`);"
														/>
														원
													</div>
												</div>
											</div>
										)}
									</div>
									<div className="row cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgTour_takeCap_1"
												autoComplete="off"
												value="true"
												{...register('expenseReimbursementJeju')}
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
												id="rgTour_takeCap_2"
												autoComplete="off"
												value="false"
												{...register('expenseReimbursementJeju')}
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
												autoComplete="off"
												{...register('expenseReimbursementAbroadAirfare', {
													onChange: onClickAbroad(
														'expenseReimbursementAbroadAirfare',
													),
												})}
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
												autoComplete="off"
												{...register('expenseReimbursementAbroadLoadging', {
													onChange: onClickAbroad(
														'expenseReimbursementAbroadLoadging',
													),
												})}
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
												id="rgTour_meetingTime_30"
												autoComplete="off"
												value="30"
												{...register('preferredMeetingTime')}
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
												id="rgTour_meetingTime_60"
												autoComplete="off"
												value="60"
												{...register('preferredMeetingTime')}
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
												id="rgTour_meetingTime_90"
												autoComplete="off"
												value="90"
												{...register('preferredMeetingTime')}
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
												autoComplete="off"
												value="클럽하우스"
												{...register('preferredMeetingPlace')}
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
												autoComplete="off"
												value="연습그린"
												{...register('preferredMeetingPlace')}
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
												autoComplete="off"
												value="골프연습장"
												{...register('preferredMeetingPlace')}
											/>
											<label
												className="btn btn-light btn-whiteShadow h-100"
												htmlFor="rgTour_golfDrivingRange">
												<div
													className="d-flex justify-content-center align-items-center h-100"
													style={{ wordBreak: 'keep-all' }}>
													골프연습장
												</div>
											</label>
										</div>
									</div>
									<p class="form_title">구단</p>
									<div class="row cmb-30">
										<div class="col">
											<div class="d-flex justify-content-between align-items-center border-bottom">
												<select
													className="form-select underbarSelect"
													id="rgTour_clubName"
													{...register('club', {
														onChange:
															changeStyleColor(
																'var(--greyish-brown)',
															),
													})}>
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
												id="rgTour_kpgaChk"
												type="checkbox"
												className="btn-check"
												autoComplete="off"
												{...register('preferredTour')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_kpgaChk">
												KPGA
											</label>
										</div>
										<div class="col">
											<input
												id="rgTour_klpgaChk"
												type="checkbox"
												className="btn-check"
												value="KLPGA"
												{...register('preferredTour')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_klpgaChk">
												KLPGA
											</label>
										</div>
									</div>

									<p class="form_title">선수 스폰서 모자 착용 가능 여부</p>
									<div className="row cmb-30">
										<div className="col">
											<input
												id="rgTour_wearing"
												type="radio"
												className="btn-check"
												autoComplete="off"
												value="true"
												{...register('wearSponsoredHat')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_wearing">
												착용
											</label>
										</div>
										<div className="col">
											<input
												id="rgTour_notWorn"
												type="radio"
												className="btn-check"
												autoComplete="off"
												value="false"
												{...register('wearSponsoredHat')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_notWorn">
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
											className="form-control underbarInput"
											style={{ paddingTop: '11px' }}
											{...register('employmentYear')}>
											{years.map((year) => (
												<option value={year.toString()}>{year}</option>
											))}
										</select>
										{/*<div className="col">*/}
										{/*    <input type="number" id="yearStartWork" name="year" className="form-control underbarInput" style="padding-top:11px;" placeholder="숫자만 입력해주세요" value="$myInfo['u_c_year']?>" required>*/}
										{/*</div>*/}
									</div>

									<button
										type="submit"
										className="btn btn-dark nextPageButton"
										id="rgTour_submitBtn">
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
