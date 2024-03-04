import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Modal from 'react-bootstrap/Modal'
import { BasicContractInfo, Calendar } from '../../../components'
import { contractTypes, getMatchTypeOptions, useAuthStatus } from '../../../utils'
import { ModalContractTourList } from '../../../components/contract/ModalContractTourList'

export const ContractProcessingDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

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
										</div>
									</div>
								</div>
								<a href="javascript:void(0)" className="stretched-link"></a>
							</div>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end">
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
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약유형
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00">
									{getMatchTypeOptions(contractTypes, '')}
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto fontSize-18 font-R00 color-greyish-two">
									계약기간
								</div>
								<div className="col-12 col-md-auto fontSize-18 font-R00 me-2">
									2023-10-26 ~ 2023-10-29(총 1경기) 대회 이름
								</div>
							</div>
						</div>
					</div>

					<p className="form_title">계약정보</p>
					<BasicContractInfo />
				</div>
			</div>
		</div>
	)
}
