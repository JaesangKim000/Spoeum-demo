import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export const ProposalCard = ({ proposal, ...props }) => {
	const { user, ...proposalInfo } = proposal

	const renderProposalType = (proposalStatus) => {
		// 회신 대기 중
		// <p className="font-M00 fontSize-16 color-greyish-two">회신을 기다리는 중입니다.</p>
		// 다른 제안이 왔을 때
		// <p className="font-M00 fontSize-16 color-greyish-brown">다른 제안이 도착했습니다.</p>
		// 거절 시
		// <p className="font-L00 fontSize-16 color-rouge">아쉽게도 거절되었습니다.</p>
		// <p className="font-L00 fontSize-16 color-rouge text-end">(사유확인)</p>
		// 수락 시
		// <p className="font-M00 fontSize-16 color-spruce">축하합니다. 수락되었습니다.</p>
		// <p className="font-M00 fontSize-16 color-spruce">결제 후 계약을 마무리하세요.</p>
		// 회신 대기 중
		// <p className="font-M00 fontSize-16 color-greyish-two">새 제안이 도착했습니다.</p>
	}

	return (
		<Link to={`/mypages/proposals/${proposal?.id}`}>
		<div className="card">
			<div className="card-body">
				<div className="col-12 col-md-12">
					<Link
						to={'/mypages/proposals/detail'}
						className="card cmb-30 pro_matching_list_001_card">
						<div className="d-flex">
							<div className="cardImage_caddie">
								<img src={user?.profileImg} alt="profileIma" />
							</div>
							<div className="card-body">
								<div className="d-flex justify-content-between">
									<div>
										<p className="font-L00 fontSize-12 color-greyish-two mb-1">
											{user?.userType}
										</p>
										<p className="font-SB00 fontSize-18 color-greyish-brown mb-2">
											{user?.name}
										</p>
									</div>
									<div className="pe-none">
										{/*<img src={`/images/pro-main-001-like-01.png`} alt="thumbup" className="button_thumup">*/}
									</div>
								</div>
								<div className="d-flex justify-content-between">
									<div>
										<p className="font-L00 fontSize-16 color-greyish-two">
											계약기간
											<span className="color-greyish-brown ms-2 me-3">
												2023-10-12 ~ 2023-10-15(총 1경기)
											</span>
										</p>
										<p className="font-L00 fontSize-16 color-greyish-two">
											계약대회
											<span className="color-greyish-brown ms-2 me-3">
												제네시스 챔피언십
											</span>
										</p>
									</div>
									<div className="abbox">
										<p className="font-M00 fontSize-16 color-greyish-two">
											새 제안이 도착했습니다.
										</p>
										{/*회신 대기 중*/}
										{/*<p className="font-M00 fontSize-16 color-greyish-two">회신을 기다리는 중입니다.</p>*/}
										{/*다른 제안이 왔을 때*/}
										{/*<p className="font-M00 fontSize-16 color-greyish-brown">다른 제안이 도착했습니다.</p>*/}
										{/*거절 시*/}
										{/*<p className="font-L00 fontSize-16 color-rouge">아쉽게도 거절되었습니다.</p>*/}
										{/*<p className="font-L00 fontSize-16 color-rouge text-end">(사유확인)</p>*/}
										{/*수락 시*/}
										{/*<p className="font-M00 fontSize-16 color-spruce">축하합니다. 수락되었습니다.</p>*/}
										{/*<p className="font-M00 fontSize-16 color-spruce">결제 후 계약을 마무리하세요.</p>*/}
										{/*회신 대기 중*/}
										{/*<p className="font-M00 fontSize-16 color-greyish-two">새 제안이 도착했습니다.</p>*/}
									</div>
								</div>
								<button className="btn btn-light form_titleSubButton radius-5">
									제안한 주급 900,000 원
								</button>
							</div>
						</div>
					</Link>
				</div>
			</div>
		</div>
		</Link>
	)
}
