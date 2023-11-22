import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import Modal from 'react-bootstrap/Modal'
import { Link, useNavigate } from 'react-router-dom'
import { getValue } from '@testing-library/user-event/dist/utils'

export const ProposalDetailView = ({ ...props }) => {
	const [tabKey, setTabKey] = useState('SENT')
	const [refusalModalVisible, setRefusalModalVisible] = useState(false)
	const [cancelModalVisible, setCancelModalVisible] = useState(false)
	const cancelProposal = () => {
		// TODO: cancelProposal
	}

	const refusalProposal = (data) => {
		// TODO: refusalProposal
	}

	const handleProposalTabSelect = (key) => {
		setTabKey(key)
	}

	const handleCancelModalOpen = () => setCancelModalVisible(true)
	const handleCancelModalClose = () => setCancelModalVisible(false)

	const handleRefusalModalOpen = () => setRefusalModalVisible(true)
	const handleRefusalModalClose = () => setRefusalModalVisible(false)

	return (
		<div className="wrap form_page">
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
													테스트
												</p>
											</div>
											<div className="">
												<img
													src={`/images/pro-main-001-like-01.png`}
													alt="thumbup"
													className="button_thumup"
													id="thumb-"
													onClick="toggleLike('','');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												1년
											</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">없음</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two">
											TOP통과{' '}
											<span className="color-greyish-brown"> 준비중</span>
										</p>
										<p className="font-L00 fontSize-15 color-greyish-two mb-2">
											CUT통과{' '}
											<span className="color-greyish-brown">준비중</span>
										</p>
										<button className="btn btn-light form_titleSubButton radius-5">
											KPGA / 1,000,000 원
										</button>
									</div>
								</div>
							</div>
						</div>

						<div className="col-12 col-md-6 c mb-10">
							<div className="row h-100 align-items-end">
								{/*<button className="btn pb-4 pt-4 btn-white-three w-100" data-bs-toggle="modal" data-bs-target="#cancelModal">제안 취소하기</button>*/}
								<button
									className="btn pb-4 pt-4 btn-white-three w-100"
									onClick={handleCancelModalOpen}>
									제안 취소하기
								</button>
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
									2023-11-02 ~ 2023-11-05(총 1경기){' '}
									<button
										type="button"
										className="btn btn-light form_titleSubButton"
										data-bs-toggle="modal"
										data-bs-target="#challengeListModal">
										목록보기
									</button>
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									본문
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00"></div>
							</div>
						</div>
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleProposalTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'SENT'} className="cumbw-100 tab-camel">
									제안한 계약 조건
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'RECEIVED'} className="cumbw-100 tab-camel">
									회신받은 제안
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'SENT'} className="py-3">
								<div className="card cmb-30" style={{ position: 'relative' }}>
									<div className="non-div d-none">보낸 제안이 없습니다.</div>
									<div className="card-body">
										{/*<div className="row border">*/}
										{/*    <div className="col">*/}

										<div className="row">
											<div className="col-12 col-md-6">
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
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														주급
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">
														900,000원
													</div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														임금 지급 주기
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
														경기당
													</div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														인센티브 세금포함 여부{' '}
														<span style={{ fontSize: '0.875rem' }}>
															원천징수,협회별 특별회비(KLPGA: 6%,
															KPGA: 6.7%)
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
													<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														업무 외 비용
													</div>
													<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
														제주 대회 출전시: 300,000원, 해외 출전시:
														항공료,숙박비
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>
							</Tab.Pane>

							<Tab.Pane eventKey={'RECEIVED'} className="py-3">
								<p className="form_title ">계약정보</p>
								<div className="card cmb-30" style={{ position: 'relative' }}>
									<div className="non-div d-none">회신받은 제안이 없습니다.</div>
									<div className="card-body">
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														임금 세금포함 여부{' '}
														<span style={{ fontSize: '0.875rem' }}>
															원천징수3.3%
														</span>
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left"></div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														주급
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 color-spruce text-lg-end text-sm-left">
														원
													</div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														임금 지급 주기
													</div>
													<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left"></div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														인센티브 세금포함 여부{' '}
														<span style={{ fontSize: '0.875rem' }}>
															원천징수,협회별 특별회비(KLPGA: 6%,
															KPGA: 6.7%)
														</span>
													</div>
													<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left"></div>
												</div>
											</div>
										</div>
										<div className="row">
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10 cm-border-right">
													<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														인센티브
													</div>
													<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left"></div>
												</div>
											</div>
											<div className="col-12 col-md-6">
												<div className="row mbcmb-10">
													<div className="col-12 col-md-3 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-L00 color-greyish-two">
														업무 외 비용
													</div>
													<div className="col-12 col-md-9 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 fontSize-18 font-R00 text-lg-end text-sm-left">
														제주 대회 출전시: 미지원
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>

								<div className="row">
									<div className="col-12 col-md-6">
										<button
											className="btn pb-4 pt-4 btn-danger w-100 cmb-10"
											onClick={handleRefusalModalOpen}>
											거절하기
										</button>
									</div>
									<div className="col-12 col-md-6">
										<a
											href="./negotiation_detail.html"
											className="btn pb-4 pt-4 btn-primary w-100 cmb-10">
											협상시도
										</a>
									</div>
								</div>

								<Link
									to={'/matching/complete'}
									className="btn pb-4 pt-4 btn-success w-100 cmb-30">
									수락하기
								</Link>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>

			<CancelProposalModal
				modalVisible={cancelModalVisible}
				cancelProposal={cancelProposal}
				onClose={handleCancelModalClose}
			/>

			<RefusalProposalModal
				modalVisible={refusalModalVisible}
				refusalProposal={refusalProposal}
				onClose={handleRefusalModalClose}
			/>
		</div>
	)
}

const CancelProposalModal = ({ modalVisible, cancelProposal, onClose, ...props }) => {
	return (
		<Modal
			id="cancelModal"
			backdrop="static"
			tabIndex="-1"
			aria-labelledby="cancelModalLabel"
			aria-hidden="true"
			show={modalVisible}
			onHide={onClose}>
			<Modal.Header className="border-0">
				<button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
			</Modal.Header>
			<Modal.Body>
				<p className="fontSize-20 font-L00 color-greyish-brown text-center">
					제안이 취소됩니다.
				</p>
				<p className="fontSize-20 font-L00 color-greyish-brown text-center cmb-30">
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
							onClick={cancelProposal}>
							확인
						</button>
					</div>
				</div>
			</Modal.Body>
		</Modal>
	)
}

const RefusalProposalModal = ({ modalVisible, refusalProposal, onClose, ...props }) => {
	const { register, getValues, watch, reset, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	useEffect(() => {
		reset()
	}, [modalVisible])

	const onSubmit = (data) => refusalProposal(data)

	return (
		<Modal
			id="refusalModal"
			backdrop="static"
			tabIndex="-1"
			aria-labelledby="refusalModalLabel"
			aria-hidden="true"
			show={modalVisible}
			onHide={onClose}>
			<Modal.Header className="border-0">
				<button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
			</Modal.Header>
			<Modal.Body>
				<p className="fontSize-25 font-M00 color-greyish-brown text-center cmb-30">
					제안 거절
				</p>
				<p className="fontSize-20 font-L00 color-greyish-brown">
					받은 제안서를 거절하시겠습니까?
				</p>
				<p className="fontSize-20 font-L00 color-greyish-brown cmb-30">
					거절 결과는 상대방에게 전달되며, 취소할 수 없습니다.
				</p>

				<form id="refusal-proposal" noValidate onSubmit={handleSubmit(onSubmit)}>
					<div className="col-12 cmb-10">
						<select
							id="rejectSelect"
							className="form-select"
							aria-label="Default select example"
							{...register('refusalReason', {
								required: true,
							})}>
							<option selected disabled>
								거절 사유를 선택해주세요.
							</option>
							<option value="1">
								제안 감사합니다. 다만 다른분과 먼저 계약하였습니다.
							</option>
							<option value="2">
								제안 감사하오나, 상황이 달라져 새로운 조건으로 작성할 예정입니다.
							</option>
							<option value="3">
								개인 사정으로 구인 공고를 취소하게 되었습니다. 죄송합니다.
							</option>
							<option value="4">직접 입력</option>
						</select>
					</div>
					{watch('refusalReason') === '4' && (
						<div className="col-12 cmb-30">
							<input
								type="text"
								id="rejectInput"
								className="border w-100 pb-2 pt-2 d-none"
								placeholder="내용을 입력해 주세요."
								{...register('refusalReasonDetail', {
									required: true,
								})}
							/>
						</div>
					)}
					<button
						type="submit"
						id="offercaddiebtn"
						className="btn btn-danger registerNextButton w-100 pb-3 pt-3">
						거절하기
					</button>
				</form>
			</Modal.Body>
		</Modal>
	)
}
