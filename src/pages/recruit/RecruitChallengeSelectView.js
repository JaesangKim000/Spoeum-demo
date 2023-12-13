import React, { useEffect, useState } from 'react'
import { Calendar } from '../../components'

export const RecruitChallengeSelectView = ({ API_ENDPOINT, ...props }) => {
	const [challenges, setChallenges] = useState([])
	const [selectedChallenges, setSelectedChallenges] = useState([])
	const [selectedType, setSelectedType] = useState('')
	const contractType = localStorage.getItem('contractType')

	useEffect(() => {
		fetchChallenges()
	}, [])

	const fetchChallenges = async () =>
		await fetch(`${API_ENDPOINT}/admin/db-manage/tours`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error(result.message)
				}

				const color = (type) => {
					if (type === 'KPGA') return '#6495ed'
					else if (type === 'KLPGA') return '#ecdae3'
				}

				const challenges = result.map((item) => {
					return {
						id: item.id,
						seq: item.id,
						title: item.name,
						start: item.startedAt,
						end: item.endedAt,
						color: color(item.type),
					}
				})
				setChallenges(challenges)
			})
			.catch((errors) => console.log(errors))

	const onSelectedChallenges = () => {}

	const onClickAll = () => {
		setSelectedChallenges(challenges)
	}

	const onClickType = (key) => (event) => {
		const filteredChallenges = challenges.filter((challenge) => challenge.type === 'key')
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
													<Calendar events={challenges} />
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
											{/*<div className="row cmb-10 challengecheckedBox kind_KPGA">*/}
											{/*	<div className="col-auto">*/}
											{/*		<div className="form-check">*/}
											{/*			<input*/}
											{/*				className="form-check-input challengechecked"*/}
											{/*				type="checkbox"*/}
											{/*				id="ccheck_154"*/}
											{/*				data-seq="154"*/}
											{/*				data-sdt="2023-10-12"*/}
											{/*				data-edt="2023-10-15"*/}
											{/*			/>*/}
											{/*		</div>*/}
											{/*	</div>*/}
											{/*	<div className="col">*/}
											{/*		<label htmlFor="ccheck_154">*/}
											{/*			<div className="indexScheduleBoard">*/}
											{/*				<div className="d-flex">*/}
											{/*					<div className="indexScheduleBoardDateLeftBar"></div>*/}
											{/*					<p className="indexScheduleBoardDate">*/}
											{/*						2023-10-12 ~ 2023-10-15*/}
											{/*					</p>*/}
											{/*				</div>*/}
											{/*				<p className="indexScheduleBoardTitle">*/}
											{/*					제네시스 챔피언십*/}
											{/*				</p>*/}
											{/*				<p className="indexScheduleSubtitle">*/}
											{/*					총상금 1,500,000,000 원*/}
											{/*				</p>*/}
											{/*			</div>*/}
											{/*		</label>*/}
											{/*	</div>*/}
											{/*</div>*/}

											{/*<div className="row cmb-10 challengecheckedBox kind_KPGA">*/}
											{/*	<div className="col-auto">*/}
											{/*		<div className="form-check">*/}
											{/*			<input*/}
											{/*				className="form-check-input challengechecked"*/}
											{/*				type="checkbox"*/}
											{/*				id="ccheck_155"*/}
											{/*				data-seq="155"*/}
											{/*				data-sdt="2023-10-19"*/}
											{/*				data-edt="2023-10-22"*/}
											{/*			/>*/}
											{/*		</div>*/}
											{/*	</div>*/}
											{/*	<div className="col">*/}
											{/*		<label htmlFor="ccheck_155">*/}
											{/*			<div className="indexScheduleBoard">*/}
											{/*				<div className="d-flex">*/}
											{/*					<div className="indexScheduleBoardDateLeftBar"></div>*/}
											{/*					<p className="indexScheduleBoardDate">*/}
											{/*						2023-10-19 ~ 2023-10-22*/}
											{/*					</p>*/}
											{/*				</div>*/}
											{/*				<p className="indexScheduleBoardTitle">*/}
											{/*					메뉴톡 KPGA 오픈*/}
											{/*				</p>*/}
											{/*				<p className="indexScheduleSubtitle">*/}
											{/*					총상금 500,000,000 원*/}
											{/*				</p>*/}
											{/*			</div>*/}
											{/*		</label>*/}
											{/*	</div>*/}
											{/*</div>*/}

											<div className="row cmb-10 challengecheckedBox kind_KPGA">
												<div className="col">
													<div className="indexScheduleBoard">
														<p className="indexScheduleBoardTitle">
															해당 기간에 대회가 없습니다.
														</p>
													</div>
												</div>
											</div>
										</div>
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
