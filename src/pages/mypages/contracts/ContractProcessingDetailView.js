import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal'
import { Calendar } from '../../../components'
import { useAuthStatus } from '../../../utils'

export const ContractProcessingDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const [challengeListModalVisible, setChallengeListModalVisible] = useState(false)

	const handleChallengeListModalOpen = () => setChallengeListModalVisible(true)

	const handleChallengeListModalClose = () => setChallengeListModalVisible(false)
	return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<div className="card">
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img src={`/images/noImg02.png`} alt="profileImage" />
									</div>
									<div className="card-body">
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													이챔프
												</p>
											</div>
											{/*<div className="pe-none">*/}
											{/*    <img src="static/img/pro-main-001-like-01.png" alt="thumbup" className="button_thumup">*/}
											{/*</div>*/}
										</div>
										{/*<p className="font-L00 fontSize-15 color-greyish-two">경력<span className="color-greyish-brown ms-2 me-3">13년</span>소속<span className="color-greyish-brown ms-2">청주CC</span></p>*/}
										{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
										{/*<button className="btn btn-light form_titleSubButton radius-5">주급 / 1,234,000 원</button>*/}
									</div>
								</div>
								<a href="javascript:void(0)" className="stretched-link"></a>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end">
								{/*선수가 투어캐디에게*/}
								{/*<button className="btn pb-4 pt-4 btn-spruce w-100" data-bs-toggle="modal" data-bs-target="#dealProTInfoModal">계약 체결하기</button>*/}
								{/*선수가 하우스캐디에게*/}
								{/*<button className="btn pb-4 pt-4 btn-spruce w-100" data-bs-toggle="modal" data-bs-target="#dealProHInfoModal">계약 체결하기</button>*/}
								{/*캐디가 스포이음에게*/}
								<button
									className="btn pb-4 pt-4 btn-spruce w-100 d-none"
									data-bs-toggle="modal"
									data-bs-target="#dealCaddieInfoModal">
									계약 체결하기
								</button>
								<Link
									to={'/mypages/contract-detail'}
									className="btn pb-4 pt-4 btn-dark w-100 ">
									계약서 보기
								</Link>
							</div>
						</div>
					</div>

					<p className="form_title cmt-10">기본정보</p>
					<div className="card cmb-30">
						<div className="card-body">
							{/*<div className="row">*/}
							{/*    <div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">구인유형</div>*/}
							{/*    <div className="col-12 col-md-auto fontSize-18 font-R00">투어 캐디</div>*/}
							{/*</div>*/}
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약유형
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00">
									단기계약
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약기간
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00 me-2">
									2023-10-26 ~ 2023-10-29(총 1경기){' '}
									<button
										type="button"
										className="btn btn-light form_titleSubButton"
										onClick={handleChallengeListModalOpen}>
										목록보기
									</button>
								</div>
							</div>
						</div>
					</div>

					<p className="form_title">계약정보</p>
					<div className="card cmb-30">
						<div className="card-body">
							{/*<div className="row border">*/}
							{/*    <div className="col">*/}
							<div className="row">
								<div className="col-12 col-md-6 ">
									<div className="row mbcmb-10 cm-border-right">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											임금 세금포함 여부{' '}
											<span style={{ fontSize: '0.875rem' }}>
												원천징수3.3%
											</span>
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											세후
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											인센티브 세금포함 여부{' '}
											<span style={{ fontSize: '0.875rem' }}>
												원천징수,협회별 특별회비(KLPGA: 6%, KPGA: 6.7%)
											</span>
										</div>
										<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											세후
										</div>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10 cm-border-right">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											경기당
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">
											900,000원
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10 ">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											임금 지급 주기
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											경기당
										</div>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10 cm-border-right">
										<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											인센티브
										</div>
										<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											우승: 10%, TOP2~10: 5%, CUT 통과: 0%
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											업무 외 비용
										</div>
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											제주 대회 출전 시:원
										</div>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10 cm-border-right">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											입회년도
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											없음
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											선수 스폰서 모자 착용 가능 여부
										</div>
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											미착용
										</div>
									</div>
								</div>
							</div>
							<div className="row">
								<div className="col-12 col-md-6 cm-border-right">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											미팅 희망 시간{' '}
											<span style={{ fontSize: '0.875rem' }}>
												티타임 전 기준
											</span>
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											90분
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
											미팅 장소
										</div>
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
											골프연습장
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<ModalChallengeList
				modalVisible={challengeListModalVisible}
				onClose={handleChallengeListModalClose}
			/>
		</div>
	)
}

const ModalChallengeList = ({ modalVisible, onClose, ...props }) => {
	const [challengeType, setChallengeType] = useState('ALL')
	const onChangeChallengeTypes = (key) => (event) => {
		// TODO : challenge list 조회

		setChallengeType(key)
	}

	// TODO : 대회 정보 calendar에 전달
	return (
		<Modal
			id="challengeListModal"
			backdrop="static"
			centered={true}
			tabIndex="-1"
			aria-labelledby="refusalModalLabel"
			aria-hidden="true"
			show={modalVisible}
			onHide={onClose}>
			<Modal.Header className="border-0">
				<h5 className="modal-title w-100 text-center">계약 기간을 선택해 주세요</h5>
				<button type="button" className="btn-close" onClick={onClose}></button>
			</Modal.Header>
			<Modal.Body>
				<div className="col-12 col-md-12 cmb-40">
					<div className="card card-boxShadow h-100">
						<div className="card-body">
							<Calendar id="scheduleCalendar" />
						</div>
					</div>
				</div>

				<div className="border-bottom border-707070 w-100 cmb-30"></div>

				<div className="row cmb-20">
					<div className="col-auto cmb-10">
						<input
							type="radio"
							id="challengeALL"
							className="btn-check"
							name="challenge"
							value="ALL"
							checked={challengeType === 'ALL'}
							autoComplete="off"
							onChange={onChangeChallengeTypes('ALL')}
						/>
						<label
							className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
							style={{
								width: '7rem',
								height: '38px',
								alignItems: 'center',
								padding: 'unset',
							}}
							htmlFor="challengeALL">
							전체선택
						</label>
					</div>
					<div className="col-auto cmb-10">
						<input
							type="radio"
							id="challengeKPGA"
							className="btn-check"
							name="challenge"
							value="KPGA"
							checked={challengeType === 'KPGA'}
							autoComplete="off"
							onChange={onChangeChallengeTypes('KPGA')}
						/>
						<label
							className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
							style={{
								width: '7rem',
								height: '38px',
								alignItems: 'center',
								padding: 'unset',
							}}
							htmlFor="challengeKPGA">
							KPGA
						</label>
					</div>
					<div className="col-auto cmb-10">
						<input
							type="radio"
							id="challengeKLPGA"
							className="btn-check"
							name="challenge"
							value="KLPGA"
							checked={challengeType === 'KLPGA'}
							autoComplete="off"
							onChange={onChangeChallengeTypes('KLPGA')}
						/>
						<label
							className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
							style={{
								width: '7rem',
								height: '38px',
								alignItems: 'center',
								padding: 'unset',
							}}
							htmlFor="challengeKLPGA">
							KLPGA
						</label>
					</div>
				</div>

				<div className="card card-boxShadow indexScheduleBoardBox cmb-30">
					<div className="card-body modal_overflow_y" id="scheduleList">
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
										<p className="indexScheduleBoardTitle">제네시스 챔피언십</p>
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
										<p className="indexScheduleBoardTitle">메뉴톡 KPGA 오픈</p>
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
								<label htmlFor="ccheck_157">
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
										<p className="indexScheduleSubtitle">총상금 원</p>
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
								<label htmlFor="ccheck_158">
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
				</div>

				<button
					type="button"
					className="btn btn-dark pt-4 pb-4 registerNextButton w-100"
					onclick="confirm();"
					data-bs-dismiss="modal">
					계약 기간 선택
				</button>
			</Modal.Body>
		</Modal>
	)
}
