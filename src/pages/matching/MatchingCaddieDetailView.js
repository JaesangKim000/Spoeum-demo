import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Tab, Nav, Card } from 'react-bootstrap'
import { Calendar, BasicContractInfo } from '../../components'
import { useStateMachine } from 'little-state-machine'
import { updateFormInput, useAuthStatus } from '../../utils'

export const MatchingCaddieDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const navigate = useNavigate()
	const { userId } = useParams()
	const { actions, state } = useStateMachine({ updateFormInput })

	const [tabKey, setTabKey] = useState('CONTRACT')
	const [contractSchedules, setContractSchedules] = useState([])
	const [gradeList, setGradeList] = useState([])
	const today = new Date()

	const fetchContracts = async () => {
		await fetch(`${API_ENDPOINT}/contract/contract/${auth?.user?.id}`).then(
			async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error(result.message)
				}
			},
		)
	}

	const onClickProposal = () => {
		const payload = {
			contractInput: { ...state?.contractInput, userId: auth?.user?.id, targetUserId: userId },
		}

		actions.updateFormInput(payload)

		navigate('/proposal/create/type')
	}

	const onSelectTab = (key) => {
		switch (key) {
			case 'CONTRACT':
				break
			case 'SCHEDULE':
				// TODO: 계약된 대회정보 불러오기
				break
			case 'GRADE':
				break
			// TODO: 스포이음에서 계약된 경기 결과 내역
		}

		setTabKey(key)
	}

	return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<Card>
								<div className="d-flex">
									<div className="cardImage_caddie">
										<img src="../images/profile_test.jpeg" alt="profileIma" />
									</div>
									<Card.Body>
										<div className="d-flex justify-content-between">
											<div>
												<p className="font-R00 fontSize-13 color-greyish-two mb-1">
													투어캐디
												</p>
												<p className="font-SB00 fontSize-17 color-black mb-2">
													정재곤
												</p>
											</div>
											<div className="">
												<img
													src="../images/pro-main-001-like-01.png"
													alt="thumbup"
													className="button_thumup"
													id="thumb-130"
													onClick="toggleLike('130','tahgon@naver.com');"
												/>
											</div>
										</div>
										<p className="font-L00 fontSize-15 color-greyish-two">
											경력
											<span className="color-greyish-brown ms-2 me-3">
												3 년
											</span>
										</p>

										{/*투어/하우스 구분*/}
										<p className="font-L00 fontSize-15 color-greyish-two">
											구단
											<span className="color-greyish-brown ms-2">
												스포이음
											</span>
										</p>
										{/*<p class="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span class="color-greyish-brown">-%</span></p>*/}

										{/*주급/일급 표시 구분*/}
									</Card.Body>
								</div>
							</Card>
						</div>

						<div className="col-12 col-md-6 cmb-10">
							<div className="row h-100 align-items-end">
								<div className="col">
									<button
										className="btn pb-4 pt-4 btn-dark w-100"
										onClick={onClickProposal}>
										제안하기
									</button>
								</div>
							</div>
						</div>
					</div>

					<Tab.Container defaultActiveKey={tabKey} onSelect={onSelectTab}>
						<Nav className="nav-tabs nav-tabs-camel" id="myTab" role="tablist">
							<Nav.Item role="presentation" style={{ width: 'calc(100% /3)' }}>
								<Nav.Link eventKey={'CONTRACT'} className="cumbw-100 tab-camel">
									계약 정보
								</Nav.Link>
							</Nav.Item>

							<Nav.Item role="presentation" style={{ width: 'calc(100% /3)' }}>
								<Nav.Link eventKey={'SCHEDULE'} className="cumbw-100 tab-camel">
									캐디 스케줄
								</Nav.Link>
							</Nav.Item>

							<Nav.Item role="presentation" style={{ width: 'calc(100% /3)' }}>
								<Nav.Link eventKey={'GRADE'} className="cumbw-100 tab-camel">
									성적/경력
								</Nav.Link>
							</Nav.Item>
						</Nav>

						<Tab.Content className="tab-content" id="myTabContent">
							<Tab.Pane eventKey={'CONTRACT'} className="py-3">
								<p className="form_title cmb-30">계약정보</p>
								<BasicContractInfo />
							</Tab.Pane>
							<Tab.Pane eventKey={'SCHEDULE'} className="py-3">
								<p className="form_title cmb-30">계약 중인 스케줄 정보</p>
								{/*full calendar*/}
								<Card className="cmb-30">
									<Card.Body>
										<Calendar initialDate={today} events={contractSchedules} />
									</Card.Body>
								</Card>
							</Tab.Pane>
							<Tab.Pane eventKey={'GRADE'} className="py-3">
								<p className="form_title cmb-30">주요 이력</p>
								<Card className="cmb-30">
									<Card.Body>
										{gradeList?.length > 0
											? gradeList?.map((item) => (
													<GradeItem dataSource={item} />
											  ))
											: '경력이 없습니다'}
									</Card.Body>
								</Card>
							</Tab.Pane>
						</Tab.Content>
					</Tab.Container>
				</div>
			</div>
		</div>
	)
}

const GradeItem = ({ dataSource, ...props }) => {
	return (
		<div className="indexScheduleBoard">
			<p className="indexScheduleBoardTitle">LG SIGNATURE 플레이어스 챔피언십</p>
			<p className="indexScheduleSubtitle">
				2020-11-05 ~ 2020-11-08
				<span className="ms-2 me-2 d-none">전체성적:206</span>
				<span className="ms-2 me-2">순위:79</span>
			</p>
		</div>
	)
}
