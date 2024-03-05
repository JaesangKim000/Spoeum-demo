import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Tab, Nav, Modal, Card } from 'react-bootstrap'
import { contractTypes, getMatchTypeOptions, useAuthStatus } from '../../../utils'
import { BasicContractInfo, ModalAcceptOffer, ModalSuggestionForm } from '../../../components'

export const ProposalDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	const { proposalId } = useParams()

	const [proposal, setProposal] = useState(null)

	const [anotherSuggestionFormVisible, setAnotherSuggestionFormVisible] = useState(false)

	useEffect(() => {
		fetchProposal()
	}, [])

	const fetchProposal = async () => {
		await fetch(`${API_ENDPOINT}/contract/contract/${proposalId}`)
			.then(async (response) => {
				const result = await response.json()

				setProposal(result)
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const acceptProposal = async () => {
		// /api/contract/contract/update/{contractId}/{status}

		await fetch(`${API_ENDPOINT}/api/contract/contract/update/${proposal?.id}/PROCEEDING`)
			.then()
			.catch
			// TODO : 에러메세지 관련 안내창 출력
			()
	}

	const cancelProposal = () => {
		// TODO: cancelProposal
	}

	const refusalProposal = (data) => {
		// TODO: refusalProposal
	}

	const handleSuggestionModalModalOpen = () => {
		setAnotherSuggestionFormVisible(true)
	}
	const handleSuggestionModalModalClose = () => {
		setAnotherSuggestionFormVisible(false)
	}

	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="fontSize-30 font-SB00 cmb-10">{proposal?.post_title}</div>
					<div className="fontSize-20 font-R00 color-greyish-two cmb-30">
						2023-10-08 / 김진성 (01050238680)
					</div>
					<p className="form_title cmt-10">기본 정보</p>
					<Card className="cmb-30">
						<Card.Body>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">계약유형</div>
								<div className="col-12 col-md-auto">
									{getMatchTypeOptions(contractTypes, proposal?.contract_type)}
								</div>
							</div>
							{['single', 'long_term'].includes(proposal?.contract_type) && (
								<div className="row cmt-10">
									<div className="col-12 col-md-auto color-greyish-two">
										계약기간
									</div>
									<div className="col-12 col-md-auto">
										2023-11-02 ~ 2023-11-05 총 1경기
										<br />
										대회이름
									</div>
								</div>
							)}
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">내용</div>
								<div
									className="col-12 col-md-auto"
									dangerouslySetInnerHTML={{
										__html: proposal?.post_detail,
									}}></div>
							</div>
						</Card.Body>
					</Card>

					<p className="form_title cmb-30">계약 정보</p>
					<BasicContractInfo contract={proposal} incentives={[]} />

					{proposal?.targetId === auth?.user?.id && (
						<React.Fragment>
							<div className="row">
								<div
									className={`${
										auth?.user?.user_type === 'houseCaddie' ? 'col-12' : 'col-6'
									}`}>
									<button
										className="btn btn-success nextPageButton"
										onClick={acceptProposal}>
										현재 조건으로 수락하기
									</button>
								</div>
								{auth?.user?.user_type !== 'houseCaddie' && (
									<div className="col-6">
										<button
											className="btn btn-primary nextPageButton"
											onClick={handleSuggestionModalModalOpen}>
											다른 조건으로 제안하기
										</button>
									</div>
								)}
							</div>
						</React.Fragment>
					)}
				</div>
			</div>

			<ModalSuggestionForm
				modalVisible={anotherSuggestionFormVisible}
				modalTitle="다른 조건으로 제안하기"
				onClose={handleSuggestionModalModalClose}
			/>
		</div>
	)
}

const CancelProposalModal = ({ modalVisible, cancelProposal, onClose, ...props }) => {
	return (
		<Modal
			id="cancelModal"
			backdrop="static"
			centered={true}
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
			centered={true}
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
