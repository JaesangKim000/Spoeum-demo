import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
	changeStyleColor,
	FETCH_HEADER_OPTIONS,
	formattingPrice,
	parseStringToBool,
} from '../../utils'

export const RegisterTourCaddieView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()

	const { register, getValues, setValue, setValueAs, resetField, watch, handleSubmit } = useForm({
		defaultValues: {
			isSalaryTaxIncluded: 'true',
			payrollCycles: 'weekly',
			isIncentiveTaxIncluded: 'true',
		},
		mode: 'onBlur',
	})

	const [preferredIncentiveVisible, setPreferredIncentiveVisible] = useState(false)

	const onSubmit = async (data) => {
		// input format
		// {
		// 	"name": "string",
		// 	"firstName": "string",
		// 	"lastName": "string",
		// 	"email": "string",
		// 	"password": "string",
		// 	"phone": "string",
		// 	"notification": true,
		// 	"userType": "tourPro",
		// 	"preferredMeetingTime": "string",
		// 	"preferredMeetingPlace": "string",
		// 	"club": "string",
		// 	"employmentYear": "string",
		// 	"currentContractEndedAt": "2023-11-08T19:48:20.781Z",
		// 	"dailySalaryPerOfficialMatch": 0,
		// 	"dailySalaryPerPracticeMatch": 0,
		// 	"isSalaryTaxIncluded": true,
		// 	"weeklySalaryForKPGA": 0,
		// 	"weeklySalaryForKLPGA": 0,
		// 	"payrollCycles": "weekly",
		// 	"isIncentiveTaxIncluded": true,
		// 	"preferredIncentive1": 0,
		// 	"preferredIncentive2": 0,
		// 	"preferredIncentive3": 0,
		// 	"expenseReimbursementJeju": true,
		// 	"expenseReimbursementAbroadAirfare": true,
		// 	"expenseReimbursementAbroadLoadging": true,
		// 	"preferredTour": "KPGA",
		// 	"wearSponsoredHat": true
		// }

		const { profileImg, checkEmail, ...basicFields } = JSON.parse(
			localStorage.getItem('basicInfo'),
		)
		const additionalFields = Object.keys(data).reduce((acc, cv) => {
			acc[cv] = parseStringToBool(data[cv])

			return acc
		}, {})

		const preferredTour =
			additionalFields.preferredTour.length > 1 ? 'BOTH' : additionalFields.preferredTour[0]

		const input = { userType: 'tourCaddie', ...basicFields, ...additionalFields, preferredTour }

		// TODO: create player
		await fetch(`${API_ENDPOINT}/users/tourcaddie`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				console.log(result)

				if (result.success) {
					localStorage.clear()
					navigate('/login')
				}
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const onInvailid = (errors) => {
		console.log(errors)
	}

	const addPreferredIncentive = () => {
		setPreferredIncentiveVisible(true)
	}
	const destroyPreferredIncentive = () => {
		resetField('preferredIncentive3')

		setPreferredIncentiveVisible(false)
	}

	const onClickBooleanValue = (fieldName) => (event) => {
		const value = parseStringToBool(event.target.value)

		setValue(fieldName, value)
		getValues(fieldName)
	}

	const onChangeNumber = (fieldName) => (event) => {
		const parsedNumber = event.target.value
			.replace(/^([^.]*\.)|\.+/g, '$1')
			.replace(/[^\d.]+/g, '')

		setValue(fieldName, parsedNumber)
	}

	const onKeyupPrice = (key) => (event) => {
		const price = formattingPrice(event.target.value)

		setValue(key, price)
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

	console.log(watch('expenseReimbursementJeju') ==='true')

	return (
		<div className="wrap register_page form_page re_form">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							className="needs-validation"
							id="form_registorTour"
							noValidate
							onSubmit={handleSubmit(onSubmit, onInvailid)}>
							<p className="form_topTitle">회원가입</p>

							<div
								className="card"
								id="registerTour2_card"
								style={{ display: 'flex' }}>
								<div className="card-body">
									<p className="regInfoText cmb-30">
										※ 매칭 서비스 이용에 필요한 부가 정보입니다.
										<br />
										바로 회원가입 버튼을 누르시면 생략 가능하며, 서비스 이용 때
										다시 입력할 수 있습니다.
									</p>
									<span className="form_title pe-1">임금 세금포함 여부</span>
									<span className="regTaxText">원천징수 3.3%</span>
									<div className="row cmt-20 cmb-20">
										<div className="col cmb-10">
											<input
												id="rgTour_paymentTax_1"
												type="radio"
												className="btn-check"
												autoComplete="off"
												value="true"
												{...register('isSalaryTaxIncluded', {
													required: true,
												})}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTax_1">
												세전
											</label>
										</div>
										<div className="col cmb-10">
											<input
												id="rgTour_paymentTax_2"
												type="radio"
												className="btn-check"
												autoComplete="off"
												value="false"
												{...register('isSalaryTaxIncluded', {
													required: true,
												})}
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
													KPGA
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center underbarInput">
														<input
															id="weekIncenKPGA"
															type="number"
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															placeholder="금액을 입력해 주세요."
															{...register('weeklySalaryForKPGA', {
																required: true,
																setValueAs: (value) =>
																	parseInt(value),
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
													KLPGA
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center underbarInput">
														<input
															id="weekIncenKLPGA"
															type="number"
															className="border-0 w-100 form-control no-focus form_inputText regUnderbarInput"
															placeholder="금액을 입력해 주세요."
															{...register('weeklySalaryForKLPGA', {
																required: true,
																setValueAs: (value) =>
																	parseInt(value),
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
										<div className="col">
											<input
												type="radio"
												className="btn-check rgPro003_radio"
												id="rgTour_paymentTypeWeekly"
												name="radioPayment"
												autoComplete="off"
												value="weekly"
												{...register('payrollCycles', { required: true })}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeWeekly">
												주급
											</label>
										</div>
										<div className="col">
											<input
												id="rgTour_paymentTypeYear"
												type="radio"
												className="btn-check rgPro003_radio"
												autoComplete="off"
												value="annual"
												{...register('payrollCycles', { required: true })}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeYear">
												연봉
											</label>
										</div>
										<div className="col" id="rgTour_paymentTypeGamesDiv">
											<input
												id="rgTour_paymentTypeGames"
												type="radio"
												className="btn-check text-end rgPro003_radio"
												autoComplete="off"
												value="perGame"
												{...register('payrollCycles', { required: true })}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_paymentTypeGames">
												경기당
											</label>
										</div>
									</div>
									<div className="row justify-content-end cmb-30 mt-2">
										<div className="col"></div>
										<div className="col"></div>
										<div className="col-12 col-md text-end">
											<div className="underbarInput" id="regTourGameCountDiv">
												<input
													type="text"
													className="border-0 w-100 text-end placeholderRFix pe-2"
													id="rgTour_gameCount"
													name="paymentGame"
													placeholder="경기수를 입력하세요."
													onKeyUp={onChangeNumber('gameCount')}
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
												id="rgTour_incentiveTax_1"
												type="radio"
												className="btn-check"
												name="radioTax2"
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
												id="rgTour_incentiveTax_2"
												type="radio"
												className="btn-check"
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
															type="number"
															id="incen_win"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															{...register('preferredIncentive1', {
																valueAsNumber: true,
																required: true,
																maxLength: 2,
																setValueAs: (value) =>
																	parseInt(value),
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
																type="number"
																className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
																placeholder="0"
																{...register(
																	'preferredIncentive3',
																	{
																		valueAsNumber: true,
																		required: true,
																		maxLength: 2,
																		setValueAs: (value) =>
																			parseInt(value),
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
															type="number"
															id="incen_cut"
															className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"
															placeholder="0"
															{...register('preferredIncentive2', {
																valueAsNumber: true,
																required: true,
																maxLength: 2,
																setValueAs: (value) =>
																	parseInt(value),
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
									</div>
									<button
										type="button"
										className="btn btn-light rgPro003_addIncentive"
										disabled={preferredIncentiveVisible}
										onClick={addPreferredIncentive}>
										+ 추가하기
									</button>

									<p className="form_title">업무 외 비용</p>
									<div className="row align-items-center cmb-10">
										<div className="col-auto regNWExpensesText text-end">
											<p>제주대회 출전 시</p>
										</div>
										{/*{watch('expenseReimbursementJeju') === 'true' && (*/}
										{/*	<div className="col">*/}
										{/*		<div className="d-flex justify-content-end">*/}
										{/*			<div*/}
										{/*				className="col justify-content-end regUnderbarInput"*/}
										{/*				id="hopePriceDiv">*/}
										{/*				<input*/}
										{/*					type="text"*/}
										{/*					className="border-0 no-focus text-end"*/}
										{/*					id="hopePrice"*/}
										{/*					placeholder="희망 금액을 입력해 주세요."*/}
										{/*					{...register(*/}
										{/*						'expenseReimbursementJejuPrice',*/}
										{/*						{*/}
										{/*							required: !!getValues(*/}
										{/*								'expenseReimbursementJeju',*/}
										{/*							),*/}
										{/*						},*/}
										{/*					)}*/}
										{/*					onKeyUp={onKeyupPrice(*/}
										{/*						'expenseReimbursementJejuPrice',*/}
										{/*					)}*/}
										{/*				/>*/}
										{/*				원*/}
										{/*			</div>*/}
										{/*		</div>*/}
										{/*	</div>*/}
										{/*)}*/}
									</div>
									<div className="row cmb-30">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgTour_jeju_1"
												autoComplete="off"
												value="true"
												{...register('expenseReimbursementJeju')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_jeju_1">
												지원
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												id="rgTour_jeju_2"
												autoComplete="off"
												value="false"
												{...register('expenseReimbursementJeju')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_jeju_2">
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
												id="rgTour_airfare"
												type="checkbox"
												className="btn-check"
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
												id="rgTour_roomCharge"
												type="checkbox"
												className="btn-check"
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
												id="rgTour_meetingTime_30"
												type="radio"
												className="btn-check"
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
												id="rgTour_meetingTime_60"
												type="radio"
												className="btn-check"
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
												id="rgTour_meetingTime_90"
												type="radio"
												className="btn-check"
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
									{/*id 수정필요*/}
									<div className="row align-items-stretch cmb-30">
										<div className="col">
											<input
												id="rgTour_clubHouse"
												type="radio"
												className="btn-check"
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
													클럽하우스
												</div>
											</label>
										</div>
										<div className="col">
											<input
												id="rgTour_practiceGreen"
												type="radio"
												className="btn-check"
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
												id="rgTour_golfDrivingRange"
												type="radio"
												className="btn-check text-end"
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
									<p className="form_title">구단</p>
									<div className="row cmb-30">
										<div className="col">
											<div className="d-flex justify-content-between align-items-center border-bottom">
												<select
													id="rgTour_clubName"
													className="form-select underbarSelect"
													{...register('club', {
														onChange:
															changeStyleColor(
																'var(--greyish-brown)',
															),
													})}>
													<option value="0" selected="" disabled="">
														구단에 가입되어 있으면 추가해 주세요.
													</option>
													<option
														value="6"
														className="text-greyish-brown">
														스포이음
													</option>
													<option
														value="7"
														className="text-greyish-brown">
														보이스캐디
													</option>
													<option
														value="8"
														className="text-greyish-brown">
														브리지스톤
													</option>
													<option
														value="9"
														className="text-greyish-brown">
														에스코
													</option>
													<option
														value="11"
														className="text-greyish-brown">
														없음
													</option>
													<option
														value="12"
														className="text-greyish-brown">
														캐디톡
													</option>
													<option
														value="13"
														className="text-greyish-brown">
														팜스플랜
													</option>
													<option
														value="14"
														className="text-greyish-brown">
														BHC
													</option>
												</select>
											</div>
										</div>
									</div>

									<p className="form_title">
										근무 희망 투어
										<span className="regTaxText">복수선택가능</span>
									</p>
									<div className="row align-items-center cmb-30">
										<div className="col">
											<input
												id="rgTour_kpgaChk"
												type="checkbox"
												className="btn-check"
												autoComplete="off"
												value="KPGA"
												{...register('preferredTour')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgTour_kpgaChk">
												KPGA
											</label>
										</div>
										<div className="col">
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

									<p className="form_title">선수 스폰서 모자 착용 가능 여부</p>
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
										<div className="col-auto w-100" style={{ height: '35px' }}>
											<span className="form_title">근무 시작 년도</span>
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
										{/*	<input type="number" id="yearStartWork" name="year" className="form-control underbarInput" style="padding-top:11px;" placeholder="숫자만 입력해주세요" required>*/}
										{/*</div>*/}
									</div>

									<button
										type="submit"
										className="btn btn-dark nextPageButton"
										id="rgTour_submitBtn"
										onClick={onSubmit}>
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
