import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal'
import { BasicContractInfo, Calendar } from '../../../components'
import { contractTypes, getMatchTypeOptions, useAuthStatus } from '../../../utils'
import { ModalContractTourList } from '../../../components/contract/ModalContractTourList'
import moment from 'moment/moment'

export const ContractProcessingDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const { contractId } = useParams()

	const [contract, setContract] = useState(null)
	const [contractIncentives, setContractIncentives] = useState([])

	useEffect(() => {
		Promise.all([fetchContract(), fetchContractIncentives(contractId)]).then()
	}, [])

	const fetchContract = async () => {
		await fetch(`${API_ENDPOINT}/contract/contract/${contractId}`)
			.then(async (response) => {
				const result = await response.json()

				setContract(result)
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const fetchContractIncentives = async (contractId) => {
		await fetch(`${API_ENDPOINT}/contract/contract/detail/incentive/${contractId}`)
			.then(async (response) => {
				const result = await response.json()

				setContractIncentives(result)
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const matchContractUserType = () => {
		const myId = auth?.user?.userId

		if (contract?.user_id === myId) return 'USER'
		else if (contract?.target_id === myId) return 'TARGET'
	}

	return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="fontSize-30 font-SB00 cmb-10">
							{matchContractUserType() === 'USER' &&
								`${contract?.target?.name} (${contract?.target?.phone})`}
							{matchContractUserType() === 'TARGET' &&
								`${contract?.user?.name} (${contract?.user?.phone})`}
						</div>
						<div className="fontSize-20 font-R00 color-greyish-two cmb-30">
							{moment(contract?.created_at).format('YYYY-MM-DD')} /{' '}
							{getMatchTypeOptions(contractTypes, contract?.contract_type)}
						</div>
					</div>

					<p className="form_title cmt-10 cmb-10">기본정보</p>
					<div className="card cmb-30">
						<div className="card-body">
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약유형
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00">
									{getMatchTypeOptions(contractTypes, contract?.contract_type)}
								</div>
							</div>
							{['single', 'long_term'].includes(contract?.contract_type) && (
								<div className="row cmt-10">
									<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
										계약기간
									</div>
									<div className="col-12 col-md-auto fontSize-18 font-R00 me-2">
										2023-10-26 ~ 2023-10-29(총 1경기) 대회 이름
									</div>
								</div>
							)}

							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									내용
								</div>
								<div
									className="col-12 col-md-auto fontSize-18 font-R00"
									dangerouslySetInnerHTML={{ __html: contract?.etc }}
								/>
							</div>
						</div>
					</div>

					<p className="form_title cmb-10">계약정보</p>
					<BasicContractInfo contract={contract} incentives={contractIncentives} />
				</div>
			</div>
		</div>
	)
}
