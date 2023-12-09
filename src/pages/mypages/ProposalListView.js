import React, { useState } from 'react'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import { Link, useNavigate } from 'react-router-dom'

export const ProposalListView = ({ ...props }) => {
	const navigate = useNavigate()

	const [tabKey, setTabKey] = useState('RECEIVED')

	const onClickContract = () => {
		navigate('/mypages/proposals/detail')
	}

	const handleOfferTabSelect = (key) => {
		if (key === 'RECEIVED') {
			// TODO: 받은 제안 목록
		} else if (key === 'SENT') {
			// TODO: 보낸 제안 목록
		}
		setTabKey(key)
	}

	// TODO: 인재검색, 구인공고 버튼 링크 연결

	return (
		<div className="wrap pro_form form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-auto col-md-6">
							<div className="col-auto cmb-10 contract_topTitleText">
								내 제안/회신 내역
							</div>
							<div className="col-auto contract_topSubTitleText">
								받은 제안,보낸 제안을 확인해보세요
							</div>
						</div>
						<div className="col-6 col-md-3 d-flex align-items-center cmb-10 mb_btn_size">
							<Link
								to={'/matching'}
								className="btn btn-spruce pb-4 pt-4"
								style={{ width: '100%' }}>
								인재 검색 바로가기 &gt;
							</Link>
						</div>

						<div className="col-6 col-md-3 d-flex align-items-center cmb-10 mb_btn_size">
							<Link
								to={'/recruits'}
								className="btn btn-white-three pb-4 pt-4"
								style={{ width: '100%' }}>
								구인공고 바로가기 &gt;
							</Link>
						</div>
					</div>

					<div className="col-auto cmb-30">
						<select
							className="form-select rounded-pill"
							style={{ width: '7rem', height: '45px' }}
							aria-label="Default select example">
							<option selected="">전체</option>
							<option value="1">단기 대회</option>
							<option value="2">장기 대회</option>
						</select>
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleOfferTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'RECEIVED'} className="cumbw-100 tab-camel">
									받은 제안서 보기
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'SENT'} className="cumbw-100 tab-camel">
									보낸 제안서 보기
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'RECEIVED'} className="py-3">
								{/*<div className="card">*/}
								{/*	<div className="card-body">*/}
								{/*		<div className="col-12 col-md-12">*/}
								{/*			<Link*/}
								{/*				to={'/mypages/proposals/detail'}*/}
								{/*				className="card cmb-30 pro_matching_list_001_card">*/}
								{/*				<div className="d-flex">*/}
								{/*					<div className="cardImage_caddie">*/}
								{/*						<img*/}
								{/*							src={`/images/noImg02.png`}*/}
								{/*							alt="profileIma"*/}
								{/*						/>*/}
								{/*					</div>*/}
								{/*					<div className="card-body">*/}
								{/*						<div className="d-flex justify-content-between">*/}
								{/*							<div>*/}
								{/*								<p className="font-L00 fontSize-12 color-greyish-two mb-1">*/}
								{/*									투어프로*/}
								{/*								</p>*/}
								{/*								<p className="font-SB00 fontSize-18 color-greyish-brown mb-2">*/}
								{/*									김진성*/}
								{/*								</p>*/}
								{/*							</div>*/}
								{/*							<div className="pe-none">*/}
								{/*								/!*<img src={`/images/pro-main-001-like-01.png`} alt="thumbup" className="button_thumup">*!/*/}
								{/*							</div>*/}
								{/*						</div>*/}
								{/*						<div className="d-flex justify-content-between">*/}
								{/*							<div>*/}
								{/*								<p className="font-L00 fontSize-16 color-greyish-two">*/}
								{/*									계약기간*/}
								{/*									<span className="color-greyish-brown ms-2 me-3">*/}
								{/*										2023-10-12 ~ 2023-10-15(총*/}
								{/*										1경기)*/}
								{/*									</span>*/}
								{/*								</p>*/}
								{/*								<p className="font-L00 fontSize-16 color-greyish-two">*/}
								{/*									계약대회*/}
								{/*									<span className="color-greyish-brown ms-2 me-3">*/}
								{/*										제네시스 챔피언십*/}
								{/*									</span>*/}
								{/*								</p>*/}
								{/*							</div>*/}
								{/*							<div className="abbox">*/}
								{/*								<p className="font-M00 fontSize-16 color-greyish-two">*/}
								{/*									새 제안이 도착했습니다.*/}
								{/*								</p>*/}
								{/*								/!*회신 대기 중*!/*/}
								{/*								/!*<p className="font-M00 fontSize-16 color-greyish-two">회신을 기다리는 중입니다.</p>*!/*/}
								{/*								/!*다른 제안이 왔을 때*!/*/}
								{/*								/!*<p className="font-M00 fontSize-16 color-greyish-brown">다른 제안이 도착했습니다.</p>*!/*/}
								{/*								/!*거절 시*!/*/}
								{/*								/!*<p className="font-L00 fontSize-16 color-rouge">아쉽게도 거절되었습니다.</p>*!/*/}
								{/*								/!*<p className="font-L00 fontSize-16 color-rouge text-end">(사유확인)</p>*!/*/}
								{/*								/!*수락 시*!/*/}
								{/*								/!*<p className="font-M00 fontSize-16 color-spruce">축하합니다. 수락되었습니다.</p>*!/*/}
								{/*								/!*<p className="font-M00 fontSize-16 color-spruce">결제 후 계약을 마무리하세요.</p>*!/*/}
								{/*								/!*회신 대기 중*!/*/}
								{/*								/!*<p className="font-M00 fontSize-16 color-greyish-two">새 제안이 도착했습니다.</p>*!/*/}
								{/*							</div>*/}
								{/*						</div>*/}
								{/*						<button className="btn btn-light form_titleSubButton radius-5">*/}
								{/*							제안한 주급 900,000 원*/}
								{/*						</button>*/}
								{/*					</div>*/}
								{/*				</div>*/}
								{/*			</Link>*/}
								{/*		</div>*/}
								{/*	</div>*/}
								{/*</div>*/}
								{/*[D] 제안 안 받을때*/}
								<div className="card">
								    <div className="card-body">받은 제안이 없습니다.</div>
								</div>
							</Tab.Pane>

							<Tab.Pane eventKey={'SENT'} className="py-3">
								{/*<div className="card">*/}
								{/*	<div className="card-body">*/}
								{/*		<div className="col-12 col-md-12">*/}
								{/*			<Link*/}
								{/*				to={'/mypages/proposals/detail'}*/}
								{/*				className="card cmb-30 pro_matching_list_001_card">*/}
								{/*				<div className="d-flex">*/}
								{/*					<div className="onlyPc">*/}
								{/*						<div className="cardImage_caddie">*/}
								{/*							<img*/}
								{/*								src={`/images/noImg.png`}*/}
								{/*								alt="profileImage"*/}
								{/*							/>*/}
								{/*						</div>*/}
								{/*					</div>*/}

								{/*					<div className="card-body">*/}
								{/*						<div className="d-flex justify-content-between">*/}
								{/*							<div>*/}
								{/*								<p className="font-L00 fontSize-12 color-greyish-two mb-1">*/}
								{/*									투어 캐디*/}
								{/*								</p>*/}
								{/*								<p className="font-SB00 fontSize-18 color-greyish-brown mb-2">*/}
								{/*									테스트*/}
								{/*								</p>*/}
								{/*							</div>*/}
								{/*							<div className="pe-none">*/}
								{/*								/!*<img src={`/images/pro-main-001-like-01.png`} alt="thumbup" className="button_thumup">*!/*/}
								{/*							</div>*/}
								{/*						</div>*/}
								{/*						<div className="d-flex justify-content-between">*/}
								{/*							<div>*/}
								{/*								<p className="font-L00 fontSize-16 color-greyish-two">*/}
								{/*									제안일*/}
								{/*									<span className="color-greyish-brown ms-2 me-3">*/}
								{/*										2023.10.07*/}
								{/*									</span>*/}
								{/*								</p>*/}
								{/*								<p className="font-L00 fontSize-16 color-greyish-two">*/}
								{/*									계약기간*/}
								{/*									<span className="color-greyish-brown ms-2 me-3">*/}
								{/*										11.02 ~ 11.05*/}
								{/*									</span>*/}
								{/*									계약 대회*/}
								{/*									<span className="color-greyish-brown ms-2">*/}
								{/*										골프존 - 도레이 오픈*/}
								{/*									</span>*/}
								{/*								</p>*/}
								{/*							</div>*/}
								{/*							/!*<div className="abbox">*!/*/}
								{/*							/!*    <p className="font-M00 fontSize-16 color-greyish-two">회신을 기다리는 중입니다.</p>*!/*/}
								{/*							/!*</div>*!/*/}
								{/*						</div>*/}
								{/*						<button className="btn btn-light form_titleSubButton radius-5">*/}
								{/*							제안한 주급 / 900,000 원*/}
								{/*						</button>*/}
								{/*					</div>*/}
								{/*				</div>*/}
								{/*			</Link>*/}
								{/*		</div>*/}
								{/*	</div>*/}
								{/*</div>*/}
								{/*[D] 제안 안 받을때*/}
								<div className="card">
								    <div className="card-body">보낸 제안이 없습니다.</div>
								</div>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>
		</div>
	)
}
