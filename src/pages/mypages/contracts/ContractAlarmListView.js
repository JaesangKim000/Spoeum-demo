import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../../utils'
import moment from 'moment'

export const ContractAlarmListView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const navigate = useNavigate()

	const [contractNotices, setContractNotices] = useState([])

	useEffect(() => {
		fetchContractNotices()
	}, [])

	const fetchContractNotices = async () => {
		const res = await fetch(`${API_ENDPOINT}/users/my-contract/notification/${auth.user.id}`)
		const contractNotices = await res.json()

		setContractNotices(contractNotices)
	}

	const onClickContract = () => {
		navigate('/mypages/contract-process/detail')
	}

	return (
		<div className="wrap form_page pro_form">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-auto col-md-6">
							<div className="col-auto cmb-10 contract_topTitleText">계약알림</div>
							<div className="col-auto contract_topSubTitleText">
								계약 상태 변경 등 알림을 전달드립니다.
							</div>
						</div>
						<div className="col-12 col-md-6 d-flex align-items-end cmb-10 mb_btn_size">
							<button
								onClick="allCheck()"
								className="btn btn-white-three"
								style={{ width: '60%', height: '60%' }}>
								모두 읽음 상태로 표시
							</button>
						</div>
					</div>
					{/*여기서 반복문이 한번 더 돌아야 될듯*/}
					{contractNotices.length > 0 ? (
						contractNotices.map((contract) => (
							<React.Fragment>
								<p className="cmb-30 contract_contentTopTime">
									{moment(contract.createdAt).format('YYYY.MM.DD')}
								</p>
								<div className="row align-items-center cmb-30">
									<div
										className="row cmb-30 pointer gray"
										onClick={onClickContract}>
										{/*글 별로 간격지정*/}
										<div className="col">
											<div className="cmb-30">
												{/*글의 구분선과 간격지정*/}
												<div className="d-flex">
													<div className=""></div>
													<p className="contract_subtime">
														{moment(contract.createdAt).format(
															'YYYY. MM. DD HH:mm:ss',
														)}
													</p>
												</div>
												<p className="contract_contentText">
													{contract.content}
												</p>
											</div>
											<div className="border-bottom w-100"></div>
										</div>
									</div>
								</div>
							</React.Fragment>
						))
					) : (
						<div className="row align-items-center cmb-30">
							<div className="row cmb-30 pointer gray" onClick={onClickContract}>
								<div className="col">
									<div className="cmb-30">
										<p className="contract_contentText">
											새로운 알림이 없습니다.
										</p>
									</div>
									<div className="border-bottom w-100"></div>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
