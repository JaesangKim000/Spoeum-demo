import React, { useState } from 'react'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import { Link, useNavigate } from 'react-router-dom'
import { ProposalCard } from '../../../components/proposal'

export const ProposalListView = ({ ...props }) => {
	const navigate = useNavigate()

	const [proposals, setProposals] = useState([])

	const [tabKey, setTabKey] = useState('RECEIVED')

	const fetchProposals = async (proposalType) => {}

	const onClickContract = () => {
		navigate('/mypages/proposals/detail')
	}

	const handleOfferTabSelect = async (key) => {
		await fetchProposals(key)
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
								{proposals?.length > 0 ? (
									proposals?.map((proposal) => (
										<ProposalCard proposal={proposal} />
									))
								) : (
									<div className="card">
										<div className="card-body">받은 제안이 없습니다.</div>
									</div>
								)}
							</Tab.Pane>

							<Tab.Pane eventKey={'SENT'} className="py-3">
								{proposals?.length > 0 ? (
									proposals?.map((proposal) => (
										<ProposalCard proposal={proposal} />
									))
								) : (
									<div className="card">
										<div className="card-body">보낸 제안이 없습니다.</div>
									</div>
								)}
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>
		</div>
	)
}
