import React, {useState} from 'react'
import { Calendar } from '../../components'

export const RecruitChallengeSelectView = ({ ...props }) => {
	const [challenges, setChallenges] = useState([])
	const [selectedChallenges, setSelectedChallenges] = useState([])
	const [selectedType, setSelectedType] = useState('')
	const contractType = localStorage.getItem('contractType')

	const onSelectedChallenges = () => {

	}

	const onClickAll = () => {
		setSelectedChallenges(challenges)
	}

	const onClickType = (key) => event => {
		const filteredChallenges = challenges.filter(challenge => challenge.type === 'key')
		setChallenges(filteredChallenges)
	}

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<p className="form_topTitle fw-bold">
							계약할 대회(기간)를{' '}
							<span className="text-nowrap" style={{ fontWeight: 'normal' }}>
								선택해 주세요.
							</span>
						</p>
						<div className="card">
							<div className="card-body">
								<form
									action="recruit_request_03.html"
									className="needs-validation form_mw-662 mx-auto"
									id="form_recruit"
									noValidate="">
									<input type="hidden" name="cookieName" value="agency_request" />
									<input type="hidden" name="cookieSub" value="003" />
									<p className="form_progressTitle cmt-30">
										항목을 선택하시면 제안서가 작성됩니다. 2/3
									</p>
									<div className="progress">
										<div
											className="progress-bar"
											role="progressbar"
											style={{ width: '66.6666%' }}
											aria-valuenow="66.6666"
											aria-valuemin="0"
											aria-valuemax="100"></div>
									</div>

									<div className="col-12 col-md-12 cmb-40">
										<div className="card card-boxShadow h-100">
											<div className="card-body">
												<div id="scheduleCalendar">
													<Calendar />
												</div>
											</div>
										</div>
									</div>

									<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

									<div className="row cmb-20">
										<div className="col-auto cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="challenge"
												id="challengecheck1"
												autoComplete="off"
												checked={selectedType === 'ALL'}
												onChange={onClickAll}

											/>
											<label
												className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
												style={{
													width: '7rem',
													height: '38px',
													alignItems: 'center',
													padding: 'unset',
												}}
												htmlFor="challengecheck1">
												전체선택
											</label>
										</div>
										<div className="col-auto cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="challenge"
												id="challengecheck2"
												autoComplete="off"
												checked={selectedType === 'KPGA'}
												onChange={onClickType('KPGA')}
											/>
											<label
												className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
												style={{
													width: '7rem',
													height: '38px',
													alignItems: 'center',
													padding: 'unset',
												}}
												htmlFor="challengecheck2">
												KPGA
											</label>
										</div>
										<div className="col-auto cmb-10">
											<input
												type="radio"
												className="btn-check"
												name="challenge"
												id="challengecheck3"
												autoComplete="off"
												checked={selectedType === 'KLPGA'}
												onChange={onClickType('KLPGA')}
											/>
											<label
												className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
												style={{
													width: '7rem',
													height: '38px',
													alignItems: 'center',
													padding: 'unset',
												}}
												htmlFor="challengecheck3">
												KLPGA
											</label>
										</div>
									</div>
									<div className="card card-boxShadow indexScheduleBoardBox cmb-30 input-group-box">
										<div
											className="card-body input-group-target"
											id="scheduleList"
											data-checktype="only">
											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col-auto">
													<div className="form-check">
														<input
															className="form-check-input challengechecked"
															type="checkbox"
															id="ccheck_154"
															data-seq="154"
															data-sdt="2023-10-12"
															data-edt="2023-10-15"
														/>
													</div>
												</div>
												<div className="col">
													<label htmlFor="ccheck_154">
														<div className="indexScheduleBoard">
															<div className="d-flex">
																<div className="indexScheduleBoardDateLeftBar"></div>
																<p className="indexScheduleBoardDate">
																	2023-10-12 ~ 2023-10-15
																</p>
															</div>
															<p className="indexScheduleBoardTitle">
																제네시스 챔피언십
															</p>
															<p className="indexScheduleSubtitle">
																총상금 1,500,000,000 원
															</p>
														</div>
													</label>
												</div>
											</div>

											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col-auto">
													<div className="form-check">
														<input
															className="form-check-input challengechecked"
															type="checkbox"
															id="ccheck_155"
															data-seq="155"
															data-sdt="2023-10-19"
															data-edt="2023-10-22"
														/>
													</div>
												</div>
												<div className="col">
													<label htmlFor="ccheck_155">
														<div className="indexScheduleBoard">
															<div className="d-flex">
																<div className="indexScheduleBoardDateLeftBar"></div>
																<p className="indexScheduleBoardDate">
																	2023-10-19 ~ 2023-10-22
																</p>
															</div>
															<p className="indexScheduleBoardTitle">
																메뉴톡 KPGA 오픈
															</p>
															<p className="indexScheduleSubtitle">
																총상금 500,000,000 원
															</p>
														</div>
													</label>
												</div>
											</div>

											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col-auto">
													<div className="form-check">
														<input
															className="form-check-input challengechecked"
															type="checkbox"
															id="ccheck_156"
															data-seq="156"
															data-sdt="2023-10-26"
															data-edt="2023-10-29"
														/>
													</div>
												</div>
												<div className="col">
													<label htmlFor="ccheck_156">
														<div className="indexScheduleBoard">
															<div className="d-flex">
																<div className="indexScheduleBoardDateLeftBar"></div>
																<p className="indexScheduleBoardDate">
																	2023-10-26 ~ 2023-10-29
																</p>
															</div>
															<p className="indexScheduleBoardTitle">
																백송홀딩스-아시아드CC 부산오픈
															</p>
															<p className="indexScheduleSubtitle">
																총상금 1,200,000,000 원
															</p>
														</div>
													</label>
												</div>
											</div>

											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col-auto">
													<div className="form-check">
														<input
															className="form-check-input challengechecked"
															type="checkbox"
															id="ccheck_157"
															data-seq="157"
															data-sdt="2023-11-02"
															data-edt="2023-11-05"
														/>
													</div>
												</div>
												<div className="col">
													<label for="ccheck_157">
														<div className="indexScheduleBoard">
															<div className="d-flex">
																<div className="indexScheduleBoardDateLeftBar"></div>
																<p className="indexScheduleBoardDate">
																	2023-11-02 ~ 2023-11-05
																</p>
															</div>
															<p className="indexScheduleBoardTitle">
																골프존 - 도레이 오픈
															</p>
															<p className="indexScheduleSubtitle">
																총상금 원
															</p>
														</div>
													</label>
												</div>
											</div>

											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col-auto">
													<div className="form-check">
														<input
															className="form-check-input challengechecked"
															type="checkbox"
															id="ccheck_158"
															data-seq="158"
															data-sdt="2023-11-09"
															data-edt="2023-11-12"
														/>
													</div>
												</div>
												<div className="col">
													<label for="ccheck_158">
														<div className="indexScheduleBoard">
															<div className="d-flex">
																<div className="indexScheduleBoardDateLeftBar"></div>
																<p className="indexScheduleBoardDate">
																	2023-11-09 ~ 2023-11-12
																</p>
															</div>
															<p className="indexScheduleBoardTitle">
																LG SIGNATURE 플레이어스 챔피언십
															</p>
															<p className="indexScheduleSubtitle">
																총상금 1,300,000,000 원
															</p>
														</div>
													</label>
												</div>
											</div>
										</div>
										<input
											type="text"
											className="d-none"
											name="challengechecked"
											id="challengechecked"
											required=""
										/>
									</div>

									<button
										type="button"
										className="btn btn-dark nextPageButton"
										onClick="nextRecruit(this)">
										다음 단계로
									</button>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
