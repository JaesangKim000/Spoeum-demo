import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import Modal from 'react-bootstrap/Modal'
import { Link } from 'react-router-dom'

export const OfferDetailView = ({ ...props }) => {
	const [tabKey, setTabKey] = useState('WRITTEN')
	const [destroyModalVisible, setDestroyModalVisible] = useState(false)

	const destroyOffer = () => {
		// TODO: destroyOffer
	}

	const handleOfferTabSelect = (key) => {
		setTabKey(key)
	}

	const handleDestroyModalOpen = () => setDestroyModalVisible(true)
	const handleDestroyModalClose = () => setDestroyModalVisible(false)

	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-20">
						<div className="col-auto col-md-6">
							<div className="col-auto fontSize-30 cmb-10">testset</div>
							<div className="col-auto fontSize-20 color-greyish-two cmb-10">
								2023-10-06
							</div>
						</div>
						<div className="col-12 col-md-6 d-flex align-items-center cmb-10 mb_btn_size">
							<button
								className="btn btn-white-three"
								style={{ width: '80%', height: '80%' }}
								onClick={handleDestroyModalOpen}>
								공고 삭제하기
							</button>
						</div>
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleOfferTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'WRITTEN'} className="cumbw-100 tab-camel">
									작성한 공고
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'OFFER'} className="cumbw-100 tab-camel">
									신청 내역
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'WRITTEN'} className="py-3">
								<p className="form_title cmt-10">기본정보</p>
								<div className="card cmb-30">
									<div className="card-body">
										<div className="row">
											<div className="col-12 col-md-auto color-greyish-two">
												구인유형
											</div>
											<div className="col-12 col-md-auto">투어캐디</div>
										</div>
										<div className="row cmt-10">
											<div className="col-12 col-md-auto color-greyish-two">
												계약유형
											</div>
											<div className="col-12 col-md-auto">단일계약</div>
										</div>
										<div className="row cmt-10">
											<div className="col-12 col-md-auto color-greyish-two">
												계약기간
											</div>
											<div className="col-12 col-md-auto">
												2023-10-19 ~ 2023-10-22 총 1경기{' '}
												<button
													className="btn btn-light form_titleSubButton text-nowrap"
													type="button"
													data-bs-toggle="modal"
													data-bs-target="#challengeListModal">
													대회목록보기
												</button>
											</div>
										</div>
										<div className="row cmt-10">
											<div className="col-12 col-md-auto color-greyish-two">
												공고내용
											</div>
											<div className="col-12 col-md-auto">test</div>
										</div>
									</div>
								</div>

								<p className="form_title">계약정보</p>
								<div className="card cmb-30">
									<div className="card-body">
										{/*<div className="row border">*/}
										{/*    <div className="col">*/}
										<p>투어캐디 구인정보</p>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														임금 세금포함 여부{' '}
														<span style={{ fontSize: '0.875rem' }}>
															원천징수3.3%
														</span>
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														세후
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														인센티브 세금포함 여부{' '}
														<span style={{ fontSize: '0.875rem' }}>
															원천징수,협회별 특별회비(KLPGA: 6%,
															KPGA: 6.7%)
														</span>
													</div>
													<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														세후
													</div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														임금 지급 방식
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														경기당
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														주급
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-spruce text-lg-end text-sm-left">
														900,000원
													</div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														인센티브
													</div>
													<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														우승: 10%, CUT 통과: 0%
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														업무 외 비용
													</div>
													<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														제주 대회 출전시: 미지원
													</div>
												</div>
											</div>
										</div>
										<p>공통 사항</p>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														선수 스폰서 모자 착용 가능 여부
													</div>
													<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														미착용
													</div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6 cm-border-right">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														미팅 희망 시간{' '}
														<span style={{ fontSize: '0.875rem' }}>
															티타임 전 기준
														</span>
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														90분
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
														미팅 장소
													</div>
													<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
														골프연습장
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</Tab.Pane>

							<Tab.Pane eventKey={'OFFER'} className="py-3">
								<p className="form_title cmt-10">받은 신청 0개</p>
								<div className="row align-items-center cmb-30">
									<div className="col-12 col-md-6 cmb-10">
										<Link to={`/mypages/offers/requester`}>
											<div className="card">
												<div className="d-flex">
													<div className="cardImage_caddie">
														<img
															src={`/images/noImg02.png`}
															alt="profileImage"
														/>
													</div>
													<div className="card-body">
														<div className="d-flex justify-content-between">
															<div>
																<p className="font-R00 fontSize-13 color-greyish-two mb-1">
																	투어캐디
																</p>
																<p className="font-SB00 fontSize-17 color-black mb-2">
																	이슬희
																</p>
															</div>
															<div className="pe-none">
																<img
																	src={`
																'/images/pro-main-001-like-01.png'
															`}
																	alt="thumbup"
																	className="button_thumup"
																/>
															</div>
														</div>
														<p className="font-L00 fontSize-15 color-greyish-two">
															소속
															<span className="color-greyish-brown ms-2">
																없음
															</span>
														</p>
														<div>
															<button className="btn btn-light form_titleSubButton radius-5">
																제안금액 / 900,000 원
															</button>
														</div>
														<p></p>
													</div>
												</div>
											</div>
										</Link>
									</div>
								</div>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>

			<ModalDestroyOffer
				modalVisible={destroyModalVisible}
				destroyOffer={destroyOffer}
				onClose={handleDestroyModalClose}
			/>
		</div>
	)
}

const ModalDestroyOffer = ({ modalVisible, destroyOffer, onClose, ...props }) => {
	return (
		<Modal
			id="destroyModal"
			backdrop="static"
			centered={true}
			tabIndex="-1"
			aria-labelledby="destroyModalLabel"
			aria-hidden="true"
			show={modalVisible}
			onHide={onClose}
			centered>
			<Modal.Header className="border-0">
				<button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
			</Modal.Header>
			<Modal.Body>
				<p class="fontSize-20 font-L00 color-greyish-brown text-center">
					제안이 취소됩니다.
				</p>
				<p class="fontSize-20 font-L00 color-greyish-brown text-center cmb-30">
					진행하시겠습니까?
				</p>
				<div className="row cmb-20">
					<div className="col-6">
						<button
							type="button"
							aria-label="Close"
							className="btn btn-danger registerNextButton w-100 pb-3 pt-3 cmb-10"
							onClick={onClose}>
							취소
						</button>
					</div>
					<div className="col-6">
						<button
							type="button"
							className="btn btn-dark registerNextButton w-100 pb-3 pt-3 cmb-10"
							onClick={destroyOffer}>
							확인
						</button>
					</div>
				</div>
			</Modal.Body>
		</Modal>
	)
}
