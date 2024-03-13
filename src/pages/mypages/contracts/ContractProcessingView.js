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
	const [contractTypeFilter, setContractTypeFilter] = useState('ALL')
	const [infoModalVisible, setInfoModalVisible] = useState(false)

	useEffect(() => {
		fetchContracts()
	}, [])

	const fetchContracts = async () => {
		await fetch(`${API_ENDPOINT}/contract/contract/${auth?.user?.id}`)
			.then(async (response) => {
				const result = await response.json()
				const contracts =
					contractTypeFilter === 'ALL'
						? result
						: result?.filter(
								(item) => item?.contract?.contract_status === contractTypeFilter,
						  )

				setContracts(contracts)
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const onClickContract = (contractId) => (event) => {
		navigate(`/mypages/contract-process/${contractId}`)
	}

	const onClickFilter = async (event) => {
		setContractTypeFilter(event?.target?.value)
		await fetchContracts()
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
								id="contractcheckAll"
								className="btn-check"
								autoComplete="off"
								value="ALL"
								checked={contractTypeFilter === 'ALL'}
								onClick={onClickFilter}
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
								id="contractcheckPre"
								className="btn-check"
								autoComplete="off"
								value="PRE"
								checked={contractTypeFilter === 'PRE'}
								onClick={onClickFilter}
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
								계약전 (
								{
									contracts?.filter(
										(item) => item?.contract?.contract_status === 'PRE',
									)?.length
								}
								)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								id="contractcheckProceeding"
								className="btn-check"
								autoComplete="off"
								value="PROCEEDING"
								checked={contractTypeFilter === 'PROCEEDING'}
								onClick={onClickFilter}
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
								계약중 (
								{
									contracts?.filter(
										(item) => item?.contract?.contract_status === 'PROCEEDING',
									)?.length
								}
								)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								id="contractcheckNotpay"
								className="btn-check"
								autoComplete="off"
								value="NOTPAY"
								checked={contractTypeFilter === 'NOTPAY'}
								onClick={onClickFilter}
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="contractcheckNotpay">
								미입금 (
								{
									contracts?.filter(
										(item) => item?.contract?.contract_status === 'NOTPAY',
									)?.length
								}
								)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								id="contractcheckEnd"
								className="btn-check"
								autoComplete="off"
								value="END"
								checked={contractTypeFilter === 'END'}
								onClick={onClickFilter}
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
								입금완료 (
								{
									contracts?.filter(
										(item) => item?.contract?.contract_status === 'END',
									)?.length
								}
								)
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								id="contractcheckCancel"
								className="btn-check"
								autoComplete="off"
								value="CANCEL"
								checked={contractTypeFilter === 'CANCEL'}
								onClick={onClickFilter}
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
								계약취소 (
								{
									contracts?.filter(
										(item) => item?.contract?.contract_status === 'CANCEL',
									)?.length
								}
								)
							</label>
						</div>
					</div>

					<div className="row align-items-center cmb-30">
						<table className="table table-hover text-center" style={{overflowX: 'scroll'}}>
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
										onClick={onClickContract(contract?.contract?.id)}>
										<td>
											{getMatchTypeOptions(
												contractStatusTypes,
												contract?.contract?.contract_status,
											)}
										</td>
										<td>
											{moment(contract?.contract?.created_at).format(
												'YYYY.MM.DD HH:mm:ss',
											)}
										</td>
										<td>
											{getMatchTypeOptions(
												contractTypes,
												contract?.contract?.contract_type,
											)}
										</td>
										<td>
											{auth?.user?.id === contract?.contract?.user_id &&
												contract?.targetUser?.name}
											{auth?.user?.id === contract?.contract?.target_user_id &&
												contract?.user?.name}
										</td>
										<td>
											{!!contract?.contract_date
												? moment(contract?.contract?.contract_date).format(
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
