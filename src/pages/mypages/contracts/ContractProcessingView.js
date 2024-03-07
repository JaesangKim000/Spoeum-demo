import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal'
import moment from 'moment'
import {
	contractStatusTypes,
	contractTypes,
	getMatchTypeOptions,
	useAuthStatus,
} from '../../../utils'

export const ContractProcessingView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const navigate = useNavigate()

	const [contracts, setContracts] = useState([])
	const [infoModalVisible, setInfoModalVisible] = useState(false)

	useEffect(() => {
		fetchContracts()
	}, [])

	const fetchContracts = async () => {
		const res = await fetch(`${API_ENDPOINT}/contract/contract/${auth?.user?.id}`)
		const contracts = await res.json()

		setContracts(contracts)
	}

	const onClickContract = (contractId) => (event) => {
		navigate(`/mypages/contract-process/${contractId}`)
	}

	const handleInfoModalOpen = () => setInfoModalVisible(true)
	const handleInfoModalClose = () => setInfoModalVisible(false)

	return (
		<div className="wrap form_page pro_form">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-auto col-md-8">
							<div className="col-auto contract_topTitleText">계약 진행 상황</div>
							<div className="col-auto contract_topSubTitleText">
								전체 계약의 진행 상황을 확인해 보세요.
							</div>
						</div>

						<div
							className="col-auto col-md-4 align-items-center cmb-10 mb_btn_size form_termBox"
							style={{ paddingTop: '21px' }}>
							<div className="d-flex justify-content-between cmb-10">
								<div className="form_termText">
									임의 계약기간 지정 서비스
									<img
										src={`/images/contracting_001.png`}
										alt="contracting_001"
										className="contracting_001_qes"
										onClick={handleInfoModalOpen}
									/>
								</div>

								<div className="form-check form-switch">
									<input
										className="form-check-input"
										type="checkbox"
										id="reg_house_checkServiceAgreeInput"
										name="checkServiceAgree"
									/>
								</div>
							</div>
							<div
								className="d-flex justify-content-start"
								style={{ paddingBottom: '14px' }}>
								<div className="col-auto pe-2">
									<button
										type="button"
										// onClick="ss()"
										className="form_settingBtn form_settingBtnText">
										날짜설정
									</button>
								</div>
								<div className="col-auto col-md-10 border-bottom">
									<input
										type="text"
										className="border-0"
										placeholder="사용중이 아닙니다."
										id="cd"
										value=""
									/>
								</div>
							</div>
						</div>
					</div>

					<div className="row cmb-30 align-items-end" id="filterRadio">
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheckAll"
								autoComplete="off"
								value="전체"
								checked
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckAll">
								전체 ({contracts?.length})
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheckPre"
								autoComplete="off"
								value="PRE"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckPre">
								계약전 (0)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheckProceeding"
								autoComplete="off"
								value="PROCEEDING"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckProceeding">
								계약중 (0)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheck3"
								autoComplete="off"
								value="NOTPAY"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheck3">
								미입금 (0)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheckEnd"
								autoComplete="off"
								value="END"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckEnd">
								입금완료 (0)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="contract"
								id="contractcheckCancel"
								autoComplete="off"
								value="CANCEL"
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckCancel">
								계약취소 (0)
							</label>
						</div>
					</div>

					<div className="row align-items-center cmb-30">
						<table className="table table-hover text-center">
							<thead>
								<tr>
									<th>상태</th>
									<th>날짜</th>
									<th>계약종류</th>
									<th>계약상대</th>
									<th>계약 승인일</th>
								</tr>
							</thead>
							<tbody className="fontSize-16 font-M00" id="hrefTrs">
								{contracts.map((contract) => (
									<tr
										className="padding-top"
										onClick={onClickContract(contract?.id)}>
										<td>
											{getMatchTypeOptions(
												contractStatusTypes,
												contract?.status,
											)}
										</td>
										<td>
											{moment(contract.created_at).format(
												'YYYY.MM.DD HH:mm:ss',
											)}
										</td>
										<td>
											{getMatchTypeOptions(
												contractTypes,
												contract?.contract_type,
											)}
										</td>
										<td>{contract?.target?.name}</td>
										<td>
											{!!contract?.contract_date
												? moment(contract?.contract_date).format(
														'YYYY.MM.DD HH:mm:ss',
												  )
												: '-'}
										</td>
									</tr>
								))}
							</tbody>
						</table>

						{contracts.length === 0 && (
							<div className="col">
								<div className="cmb-30">
									<p className="contract_contentText">새로운 알림이 없습니다.</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						)}
					</div>
				</div>
			</div>

			<ModalInfo modalVisible={infoModalVisible} onClose={handleInfoModalClose} />
		</div>
	)
}

const ModalInfo = ({ modalVisible, onClose, ...props }) => {
	return (
		<Modal
			id="infoModal"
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
				<p class="fontSize-25 font-M00 color-greyish-brown text-center cmb-30">
					임의 계약기간 지정이란?
				</p>
				<p class="fontSize-20 font-R00 color-greyish-brown text-center cmb-10">
					외부 계약이 있으실 경우 사용하여,
				</p>
				<p class="fontSize-20 font-R00 color-greyish-brown text-center cmb-10">
					지정 기간 동안 스포이음 매칭 서비스에서도
				</p>
				<p class="fontSize-20 font-R00 color-greyish-brown text-center cmb-30">
					계약중으로 나타나 혼선을 막습니다
				</p>
				<button
					type="button"
					className="btn btn-dark pb-4 pt-4 registerNextButton w-100"
					onClick={onClose}>
					확인
				</button>
			</Modal.Body>
		</Modal>
	)
}
