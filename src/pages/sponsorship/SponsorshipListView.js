import React, { useEffect, useState } from 'react'
import Tab from 'react-bootstrap/Tab'
import Nav from 'react-bootstrap/Nav'
import Modal from 'react-bootstrap/Modal'
import { Link } from 'react-router-dom'
import moment from 'moment/moment'

export const SponsorshipListView = ({ ...props }) => {
	const [tabKey, setTabKey] = useState('LIST')
	const [searchKeyword, setSearchKeyword] = useState('')

	const handleSponsorshipTabSelect = (key) => {
		setTabKey(key)
	}

	const onChangeSearchKeyword = (event) => {
		setSearchKeyword(event.target.value)
	}

	const searchSponsorship = async (event) => {}

	return (
		<div className="wrap traning_page">
			<div className="content_area">
				<div className="container tpContainer">
					<p className="topTitleText">스폰서쉽</p>
					<p className="topSubTitleText">
						스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주시면 반영하도록
						하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주 시면
						반영하도록 하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을
						알려주시면 반영하도록 하겠습니다.
					</p>

					<Tab.Container defaultActiveKey={tabKey} onSelect={handleSponsorshipTabSelect}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'SERVICE'} className="cumbw-100 tab-camel">
									서비스 소개
								</Nav.Link>
							</Nav.Item>

							<Nav.Item className="w-50" role="presentation">
								<Nav.Link eventKey={'LIST'} className="cumbw-100 tab-camel">
									문의 내용
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'SERVICE'} className="py-3"></Tab.Pane>

							<Tab.Pane eventKey={'LIST'} className="py-3">
								<div className="row align-items-center cmb-30">
									<div className="col-1">
										<button className="btn btn-lg btn-secondary btnDownload">
											문의 접수
										</button>
									</div>

									<div className="col-6">
										<div className="card py-0">
											<div className="card-body" style={{ padding: '1rem' }}>
												<div className="row align-items-center">
													<div className="col">
														<input
															type="text"
															name=""
															id="pm001_input_searchcaddie"
															className="border-0 p-0 w-100"
															placeholder="검색어를 입력해 주세요."
															onChange={onChangeSearchKeyword}
														/>
													</div>
													<div
														className="col-auto"
														onClick={searchSponsorship}>
														<i
															className="fas fa-search color-white-three"
															aria-hidden="true"></i>
													</div>
												</div>
											</div>
										</div>
									</div>
								</div>

								<div className="row align-items-center cmb-30">
									<table
										className="table table-hover text-center"
										id="zero-config">
										<thead>
											<tr>
												<th>No.</th>
												<th>작성자</th>
												<th>연락처</th>
												<th>답변 여부</th>
												<th>문의 내용</th>
												<th>작성일</th>
											</tr>
										</thead>
										<tbody id="pointTableBody">
											{sponsorship?.map((item) => (
												<tr>
													<th></th>
													<th></th>
													<th></th>
													<th></th>
													<th></th>
													<th>
														{moment(item?.created_at).format(
															'YYYY-MM-DD HH:mm:ss',
														)}
													</th>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>
		</div>
	)
}
