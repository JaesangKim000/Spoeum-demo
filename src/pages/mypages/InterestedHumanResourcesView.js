import React, { useEffect, useState } from 'react'
import {
	DEFAULT_USER_SESSION_COOKIE_NAME,
	getCookie,
	getCurrentYear,
	getMatchTypeOptions,
	useAuthStatus,
	userTypes,
} from '../../utils'

export const InterestedHumanResourcesView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [hrList, setHrList] = useState([])
	const [unlikedHRList, setUnlikedHRList] = useState([])

	const user = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

	useEffect(() => {
		fetchHRList()
	}, [])

	const fetchHRList = async () => {
		await fetch(`${API_ENDPOINT}/users/my-page/${auth.user.id}/favored`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setHrList(result)
			})
			.catch((errors) => setHrList([]))
	}

	const unlikeUser = (caddieId) => async (event) => {
		await fetch(`${API_ENDPOINT}/users/my-page/${user.id}/favored`, { method: 'DELETE' }).then(
			async (response) => {
				const result = await response.json

				if (result.success === false) {
					throw new Error('관심인재 삭제 실패')
				}

				const unlikedList = unlikedHRList.push(caddieId)
				setUnlikedHRList(unlikedList)
			},
		)
	}

	const currentYear = getCurrentYear()

	return (
		<div className="wrap pro_form form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30 pro_my_title_text">관심 인재</div>

					<div className="row cmb-30">
						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem' }}
								aria-label="Default select example">
								<option selected="">전체</option>
								<option value="1">경력순</option>
								<option value="2">성적순</option>
								<option value="3">주급순</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem' }}
								aria-label="Default select example">
								<option selected="">캐디전체</option>
								<option value="houseCaddie">하우스 캐디</option>
								<option value="tourCaddie">투어 캐디</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<input
								type="checkbox"
								className="btn-check"
								name="contract"
								id="contractcheck"
								autoComplete="off"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheck">
								계약중
							</label>
						</div>
					</div>

					<div className="row align-items-center cmb-30" id="caddieList">
						{hrList?.map((caddie) => (
							<div className={`col-12 col-md-6 cmb-10 onlyPc`}>
								{/*<div className="col-12 col-md-6 cmb-10 onlyMobile">*/}
								<div
									className="card"
									data-id={caddie.id}
									onClick="location.href = 'matching_caddie_detail.html'"
									style={{ cursor: 'pointer' }}>
									<div className="d-flex">
										<div className="cardImage_caddie">
											<img src={caddie.profileImg} alt="profileImage" />
										</div>
										<div className="card-body mobile-card-body">
											<div className="d-flex justify-content-between">
												<div>
													<p className="font-R00 fontSize-13 color-greyish-two mb-1">
														{getMatchTypeOptions(
															userTypes,
															caddie.userType,
														)}
													</p>
													<p className="font-SB00 fontSize-17 color-black mb-2">
														{caddie.name}
													</p>
												</div>
												<div>
													<img
														src={`/images/${
															unlikedHRList.includes(caddie.id)
																? 'pro-main-001-like-01.png'
																: 'pro-main-001-like-02.png'
														}`}
														alt="thumbup"
														className="button_thumup"
														id="thumb-6"
														onClick={unlikeUser(caddie.id)}
													/>
												</div>
											</div>
											<p className="font-L00 fontSize-15 color-greyish-two">
												경력
												<span className="color-greyish-brown ms-2 me-3">
													{currentYear - caddie.employmentYear + 1} 년차
												</span>
											</p>
											<p className="font-L00 fontSize-15 color-greyish-two">
												구단
												<span className="color-greyish-brown ms-2">
													{caddie.club}
												</span>
											</p>
											<br />
											{!!caddie.weeklySalaryForKPGA && (
												<button className="btn btn-light form_titleSubButton radius-5">
													KPGA / {caddie.weeklySalaryForKPGA} 원
												</button>
											)}
											{!!caddie.weeklySalaryForKLPGA && (
												<button className="btn btn-light form_titleSubButton radius-5">
													KLPGA / {caddie.weeklySalaryForKLPGA} 원
												</button>
											)}
										</div>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
