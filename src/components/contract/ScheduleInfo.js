import React, { useState } from 'react'
import { ModalContractCancelModal } from './ModalContractCancelModal'
import {contractTypes, formattingPrice, getCurrentYear, getMatchTypeOptions} from '../../utils'
import moment from 'moment'

export const ScheduleInfo = ({ userType, contract, incentives, cancelContract, ...props }) => {
	const [selectedContract, setSelectedContract] = useState(null)
	const [contractCancelModelVisible, setContractCancelModelVisible] = useState(false)

	const currentYear = getCurrentYear()

	const onOpenCancelModal = () => {
		setContractCancelModelVisible(true)
	}
	const onCloseCancelModal = () => {
		setSelectedContract(null)
	}

	return (
		<div className="card">
			<div className="card-body">
				<div className="card cmb-30">
					<div className="d-flex">
						<div className="cardImage_caddie">
							<img src={`/images/noImg02.png`} alt="profileImage" />
						</div>
						<div className="card-body">
							<div className="d-flex justify-content-between">
								<div>
									<p className="font-R00 fontSize-13 color-greyish-two mb-1"></p>
									<p className="font-SB00 fontSize-17 color-black mb-2">
										{contract?.target?.name}
									</p>
								</div>
							</div>
							<p className="font-L00 fontSize-15 color-greyish-two">
								경력
								<span className="color-greyish-brown ms-2 me-3">
									{currentYear - contract?.target?.employment_year + 1 || 0} 년
								</span>
							</p>
							<p className="font-L00 fontSize-15 color-greyish-two">
								구단
								<span className="color-greyish-brown ms-2">
									{contract?.target?.club?.name}
								</span>
							</p>
							{/*<a href="tel:" className="btn btn-spruce form_titleSubButton radius-5">*/}
							{/*	<img src={`/images/calendar_002_call_icn.png`} alt="call-icon" />*/}
							{/*	통화*/}
							{/*</a>*/}
						</div>
					</div>
				</div>

				<p className="fontSize-20 color-greyish-brown cmd-30">계약 정보</p>

				<div className="w-100 border-bottom cmb-30"></div>

				<div className="d-flex align-items-start cmb-15">
					<p className="fontSize-16 neoL00_16_greyish-two">계약유형</p>
					<p className="neoL00_16_greyish-brown ms-4">
						{getMatchTypeOptions(contractTypes, contract?.contract_type)}
					</p>
				</div>

				<div className="d-flex align-items-start cmb-30">
					<p className="neoL00_16_greyish-two text-nowrap">계약기간</p>
					{['single', 'long_term'].includes(contract?.contract_type) && (
						<p className="neoM00_16_greyish-brown ms-4">
							{moment(contract?.tour?.start_at).format('YYYY-MM-DD')} ~{' '}
							{moment(contract?.tour?.end_at).format('YYYY-MM-DD')}
						</p>
					)}
					{['year_first_half', 'year_second_half'].includes(contract?.contract_type) && (
						<p className="neoM00_16_greyish-brown ms-4">
							{contract?.contract_type === 'year_first_half' ? '계약일' : '설정일'} ~{' '}
							{contract?.contract_type === 'year_second_half' ? '설정일' : '계약일'}
						</p>
					)}
				</div>

				<div className="d-flex align-items-start cmb-15">
					<p className="fontSize-16 neoL00_16_greyish-two">계약임금</p>
					<p className="neoL00_16_greyish-brown ms-4">
						{['single', 'long_term'].includes(contract?.contract_type) && (
							<React.Fragment>
								<div className="row mbcmb-10">
									<div className="col-auto pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0">
										(주급)
									</div>
									<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
										컷통과: {formattingPrice(contract?.weekly_salary)} 원 (
										{contract?.is_tax_included ? '세전' : '세후'})) / (세후
										금액) {formattingPrice(contract?.weekly_salary)} 원
										<br />
										컷탈락: {formattingPrice(contract?.weekly_salary_f)} 원 (
										{contract?.is_tax_included ? '세전' : '세후'})) / (세후
										금액) {formattingPrice(contract?.weekly_salary_f)} 원
									</div>
								</div>
							</React.Fragment>
						)}
						{['year_first_half', 'year_second_half'].includes(
							contract?.contract_type,
						) && (
							<React.Fragment>
								<div className="row mbcmb-10">
									<div className="col-auto pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0">
										(
										{contract?.contract_type === 'year_first_half' &&
											'상반기 연봉'}
										{contract?.contract_type === 'year_second_half' &&
											'하반기 연봉'}
										)
									</div>
									<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
										{formattingPrice(contract?.weekly_salary)} 원 (
										{contract?.is_tax_included ? '세전' : '세후'})) / (세후
										금액) {formattingPrice(contract?.weekly_salary)} 원
									</div>
								</div>
							</React.Fragment>
						)}
					</p>
				</div>
				<div className="d-flex align-items-start cmb-15">
					<p className="fontSize-16 neoL00_16_greyish-two">임금지급기간</p>
					<p className="neoL00_16_greyish-brown ms-4">2023.11.01 까지</p>
				</div>

				{['single', 'long_term'].includes(contract?.contract_type) && (
					<React.Fragment>
						<div className="d-flex align-items-start cmb-15">
							<p className="fontSize-16 neoL00_16_greyish-two">인센티브</p>
							<p className="neoL00_16_greyish-brown ms-4">
								{incentives
									?.sort((a, b) => {
										return a?.startRank - b?.startRank
									})
									?.map((item, index) => {
										if (item?.endRank === 1) {
											return <span>우승: {item?.percentage}%</span>
										} else {
											return (
												<span>
													TOP{item?.startRank}~{item?.endRank || 'CUT'}:{' '}
													{item?.percentage}%
												</span>
											)
										}
									})
									?.join(', ')}
							</p>
						</div>

						<div className="d-flex align-items-start cmb-30">
							<p className="neoL00_16_greyish-two text-nowrap">대회장소</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{contract?.tour?.venue?.address} ( {contract?.tour?.venue?.name} )
							</p>
						</div>

						<div className="d-flex align-items-start cmb-30">
							<p className="neoL00_16_greyish-two text-nowrap">계약대회</p>
							<p className="neoM00_16_greyish-brown ms-4">{contract?.tour?.name}</p>
						</div>

						<div className="d-flex align-items-start cmb-30">
							<p className="neoL00_16_greyish-two text-nowrap">기타</p>
							<p className="neoM00_16_greyish-brown ms-4">
								<span>
									제주대회 출전 시{' '}
									{contract?.expense_reimbursement_jeju > 0
										? `${contract?.expense_reimbursement_jeju}원`
										: '미지원'}
									원
								</span>
								<br />
								<span>
									스폰서 모자 {contract?.wear_sponsored_hat ? '착용' : '미착용'}
								</span>
							</p>
						</div>
					</React.Fragment>
				)}
				<p className="fontSize-20 color-greyish-brown cmd-30">경기 결과</p>

				<div className="w-100 border-bottom cmb-30"></div>
				<div className="d-flex align-items-start cmb-15">
					<p className="fontSize-16 neoL00_16_greyish-two">대회 결과 발표 전 입니다</p>
				</div>

				<div
					className="d-flex justify-content-center cmb-20"
					id="cancleBox"
					style={{ display: 'block' }}>
					<button
						className="btn btn-dark border border-greyish-brown font-R00 fontSize-20 color-white w-100 pb-2 pt-2"
						onClick={onOpenCancelModal}>
						계약 취소하기
					</button>
				</div>
			</div>

			<ModalContractCancelModal
				modalVisible={contractCancelModelVisible}
				userType={userType}
				contractId={contract?.id}
				cancelContract={cancelContract}
				onClose={onCloseCancelModal}
			/>
		</div>
	)
}
