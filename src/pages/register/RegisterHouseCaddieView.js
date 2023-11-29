import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {FETCH_HEADER_OPTIONS, isEmpty, parseStringToBool, useAuthStatus} from '../../utils'

export const RegisterHouseCaddieView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const navigate = useNavigate()

	const [golfZones, setGolfZones] = useState([])

	const { register, getValues, setValue, watch, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	useEffect(() => {
		if (auth.isAuthentication) {
			navigate('/')
		}

		fetchGolfzones()
	}, [])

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
		// 	"currentContractEndedAt": "2023-11-09T14:39:55.455Z",
		// 	"dailySalaryPerOfficialMatch": 0,
		// 	"dailySalaryPerPracticeMatch": 0
		// 	"career": [
		// 		null
		// 	]
		// }

		const { profileImg, ...basicFields } = JSON.parse(localStorage.getItem('basicInfo'))
		const additionalFields = Object.keys(data).reduce((acc, cv) => {
			acc[cv] = parseStringToBool(data[cv])

			return acc
		}, {})

		const input = { userType: 'houseCaddie', ...basicFields, ...additionalFields }

		// TODO: create player
		await fetch(`${API_ENDPOINT}/users/housecaddie`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error('회원가입 실패')
				} else {
					localStorage.clear()
					navigate('/login')
				}
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const fetchGolfzones = async () => {
		await fetch(`${API_ENDPOINT}/admin/db-manage/golf-course`)
			.then(async (response) => {
				const result = await response.json()

				if (!result.success) {
					throw new Error('Fail fetch')
				} else {
					setGolfZones(result)
				}
			})
			.catch((errors) => {
				setGolfZones([])
			})
	}

	const addCareer = (value) => {
		const originValue = getValues('career') || []
		originValue.push(value)

		setValue('career', originValue)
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
		<div className="wrap form_page re_form">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<form
							className="needs-validation"
							id="form_registorTour"
							noValidate
							onSubmit={handleSubmit(onSubmit)}>
							<p className="form_topTitle">회원가입</p>

							<div
								className="card"
								id="register_house2_card"
								style={{ display: 'flex' }}>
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
															value="300,000"
															readOnly
															{...register(
																'dailySalaryPerOfficialMatch',
															)}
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
															value="200,000"
															readOnly
															{...register(
																'dailySalaryPerPracticeMatch',
															)}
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
												autoComplete="off"
												value="true"
												disabled
												readOnly
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgPro003_radioTax2_1">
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
												autoComplete="off"
												value="false"
												checked
												readOnly
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="rgPro003_radioTax2_2">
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
													우승
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														7 %
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-12 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													TOP 2~5
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														5 %
													</div>
												</div>
											</div>
										</div>
										<div className="col-12 col-md-12 cmb-10">
											<div className="row align-items-center">
												<div className="col-auto form_subTitle text-end">
													TOP 6~10
												</div>
												<div className="col">
													<div className="d-flex justify-content-end align-items-center border-bottom">
														3 %
													</div>
												</div>
											</div>
										</div>
									</div>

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
												autoComplete="off"
												value="30"
												{...register('preferredMeetingTime')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingTime_30">
												30분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="reg_house_meetingTime_60"
												autoComplete="off"
												value="60"
												{...register('preferredMeetingTime')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingTime_60">
												60분
											</label>
										</div>
										<div className="col cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingTime"
												id="reg_house_meetingTime_90"
												autoComplete="off"
												value="90"
												{...register('preferredMeetingTime')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingTime_90">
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
												autoComplete="off"
												value="클럽하우스"
												{...register('preferredMeetingPlace')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingPlace_clubhouse">
												클럽하우스
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="reg_house_meetingPlace_exgreen"
												autoComplete="off"
												value="연습그린"
												{...register('preferredMeetingPlace')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingPlace_exgreen">
												연습그린
											</label>
										</div>
										<div className="ol-12 col-md-4 cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="meetingPlace"
												id="reg_house_meetingPlace_ex"
												autoComplete="off"
												value="골프연습장"
												{...register('preferredMeetingPlace')}
											/>
											<label
												className="btn btn-light btn-whiteShadow"
												htmlFor="reg_house_meetingPlace_ex">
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
												tabIndex="-1"
												style={{ width: '100%' }}
												aria-hidden="true"
												{...register('club')}>
												{golfZones.map((golfZone, index) => (
													<option
														key={golfZone.id}
														value={golfZone.id}
														className="text-greyish-brown">
														[{golfZone.name}] {golfZone.address}
													</option>
												))}
											</select>
											{/*<span*/}
											{/*	className="select2 select2-container select2-container--default"*/}
											{/*	dir="ltr"*/}
											{/*	data-select2-id="1"*/}
											{/*	style={{ width: '100%' }}>*/}
											{/*	<span className="selection">*/}
											{/*		<span*/}
											{/*			className="select2-selection select2-selection--single"*/}
											{/*			role="combobox"*/}
											{/*			aria-haspopup="true"*/}
											{/*			aria-expanded="false"*/}
											{/*			tabindex="0"*/}
											{/*			aria-disabled="false"*/}
											{/*			aria-labelledby="select2-golfzone-container">*/}
											{/*			<span*/}
											{/*				className="select2-selection__rendered"*/}
											{/*				id="select2-golfzone-container"*/}
											{/*				role="textbox"*/}
											{/*				aria-readonly="true"*/}
											{/*				title="[88]경기 용인시 기흥구 석성로521번길 169 (청덕동, 88컨트리클럽)">*/}
											{/*				[88]경기 용인시 기흥구 석성로521번길 169*/}
											{/*				(청덕동, 88컨트리클럽)*/}
											{/*			</span>*/}
											{/*			<span*/}
											{/*				className="select2-selection__arrow"*/}
											{/*				role="presentation">*/}
											{/*				<b role="presentation"></b>*/}
											{/*			</span>*/}
											{/*		</span>*/}
											{/*	</span>*/}
											{/*	<span*/}
											{/*		className="dropdown-wrapper"*/}
											{/*		aria-hidden="true"></span>*/}
											{/*</span>*/}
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
													readOnly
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
										<div className="col-auto w-100" style={{ height: '35px' }}>
											<span className="form_title">근무 시작 년도</span>
										</div>
										<select
											name="year"
											id="reg_house_yearStartWork"
											className="form-control underbarInput"
											style={{ paddingTop: '11px' }}
											{...register('employmentYear')}>
											{years.map((year) => (
												<option
													key={year.toString()}
													value={year.toString()}>
													{year}
												</option>
											))}
										</select>
									</div>

									{/*경력 추가시 데이터 입출력지점. 나중에 제대로 된 데이터 들어오면 수정해야한다. 순위 같은 추가 데이터가 들어가야함*/}
									{/*        해당 모달창은 방식이 바뀌어서 비활성화*/}
									{/*        <p className="form_title cmb-10">경력</p>*/}
									{/*        <p className="cmb-10" id="career" name="career" style="font-size:0.875rem; color:#aeaeae">※경력은 최근 3년의 캐디 경력을 입력해주시고, 그 외에는 본인의 우승경력을 입력해주세요.</p>*/}
									{/*        <button className="btn btn-light btn-white cmb-20" type="button" data-bs-toggle="modal" data-bs-target="#chkCareerModal">+경력 추가</button>*/}
									{/*        <div className="row cmb-20 carrerDiv">*/}
									{/*        </div>*/}

									<CareerForm
										career={watch('career') || []}
										addCareer={addCareer}
									/>

									<button
										type="submit"
										className="btn btn-dark nextPageButton"
										id="reg_house_submitBtn">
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

const CareerForm = ({ career, addCareer, ...props }) => {
	const { register, getValues, reset, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	const onSubmit = (event) => {
		event.preventDefault()
		event.stopPropagation()

		const career = getValues()

		addCareer(career)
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
		<div className="rg002_inputBox">
			<p className="form_title cmb-10">경력</p>

			<div className="row align-items-center w-100 cmb-30">
				<p
					className="cmb-10"
					id="career"
					name="career"
					style={{ fontSize: '0.875rem', color: '#aeaeae' }}>
					※경력은 최근 3년의 캐디 경력을 입력해주시고, 그 외에는 본인의 우승경력을
					입력해주세요.
				</p>

				<div className="col-10">
					<div className="d-flex">
						<select
							className="rgAgen001_memberAddSelect"
							id="tourType"
							{...register(`tourType`, { value: 'KPGA' })}>
							{/*onchange="changeStyleColor(this, 'var(--greyish-brown');"*/}
							<option key="KPGA" value="KPGA" className="text-greyish-brown">
								KPGA
							</option>
							<option key="KLPGA" value="KLPGA" className="text-greyish-brown">
								KLPGA
							</option>
						</select>

						<select
							name="house_year"
							id="house_year"
							className="form-control underbarInput rgAgen001_name me-2"
							{...register(`challengeYear`)}>
							{years.map((year) => (
								<option key={year.toString()} value={year.toString()}>
									{year}
								</option>
							))}
						</select>

						<input
							type="text"
							name="comp_name"
							id="comp_name"
							className="form-control underbarInput rgAgen001_name me-2"
							placeholder="대회명"
							{...register(`challengeName`)}
						/>
						<button
							id="comp_addBtn"
							type="button"
							style={{ width: '50%' }}
							className="btn btn-dark rgAgen001_memberAddBtn"
							onClick={onSubmit}>
							추가
						</button>
					</div>
				</div>
				<div className="col">
					<div className="d-flex">
						<input
							type="date"
							id="comp_sdt"
							className="form-control underbarInput rgAgen001_name me-2"
							placeholder="시작날짜"
							{...register(`startAt`)}
						/>
						<input
							type="date"
							id="comp_edt"
							className="form-control underbarInput rgAgen001_name me-2"
							placeholder="종료날짜"
							{...register(`endAt`)}
						/>
						<input
							type="number"
							id="comp_grade"
							className="form-control underbarInput rgAgen001_memNum me-2"
							placeholder="순위"
							{...register(`grade`)}
						/>
					</div>
				</div>
			</div>
			<div className="d-flex w-100">
				<table className="table table-hover text-center rgAgen001_table" id="comp_table">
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
					<tbody className="proTbody">
						{career.map((item, index) => (
							<tr key={`career-${index}`}>
								<td>{item.tourType}</td>
								<td>{item.challengeYear}</td>
								<td>{item.challengeName}</td>
								<td>
									{item.startAt} ~ {item.endAt}
								</td>
								<td>{item.grade}</td>
								<td></td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}
