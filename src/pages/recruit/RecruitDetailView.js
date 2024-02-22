import React, { useState } from 'react'
import { Card } from 'react-bootstrap'
import { ModalAcceptOffer, ModalSuggestionForm } from '../../components'

export const RecruitDetailView = ({ API_ENDPOINT, ...props }) => {
	const [acceptOfferVisible, setAcceptOfferVisible] = useState(false)
	const [suggestionModalVisible, setSuggestionModalVisible] = useState(false)

	const handleSuggestionModalModalOpen = () => setSuggestionModalVisible(true)
	const handleSuggestionModalModalClose = () => setSuggestionModalVisible(false)

	const handleApplyModalModalOpen = () => setAcceptOfferVisible(true)
	const handleApplyModalModalClose = () => setAcceptOfferVisible(false)

	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="fontSize-30 font-SB00 cmb-10">re_test_01</div>
					<div className="fontSize-20 font-R00 color-greyish-two cmb-30">
						2023-10-08 / 김진성 (01050238680)
					</div>
					<p className="form_title cmt-10">기본정보</p>
					<Card className="cmb-30">
						<Card.Body>
							<div className="row">
								<div className="col-12 col-md-auto color-greyish-two">모집캐디</div>
								<div className="col-12 col-md-auto">투어캐디</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">계약유형</div>
								<div className="col-12 col-md-auto">단일계약</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">계약기간</div>
								<div className="col-12 col-md-auto">
									2023-11-02 ~ 2023-11-05 총1경기
									<button
										className="btn btn-light form_titleSubButton text-nowrap"
										type="button"
										data-bs-toggle="modal"
										data-bs-target="#challengeListModal">
										대회목록보기
									</button>
								</div>
							</div>
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">공고내용</div>
								<div className="col-12 col-md-auto"></div>
							</div>
						</Card.Body>
					</Card>

					<p className="form_title">계약정보 (투어캐디모집정보)</p>
					<Card className="cmb-30">
						<Card.Body>
							<div className="row">
								<div className="col-12 col-md-6 cm-border-right">
									<div className="row mbcmb-10 ">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											임금 세금포함 여부
											<span style={{ fontSize: '0.875rem' }}>
												원천징수3.3%
											</span>
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											세후
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											임금 지급 방식
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											3 경기당
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											컷통과
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											2021
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											컷탈락
										</div>
										<div className="col-12 col-md-6 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											2021
										</div>
									</div>
								</div>
								<div className="col-12 col-md-6">
									<div className="row mbcmb-10">
										<div className="col-12 col-md-10 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											인센티브 세금포함 여부
											<span style={{ fontSize: '0.875rem' }}>
												원천징수,협회별 특별회비(KLPGA: 6%, KPGA: 6.7%)
											</span>
										</div>
										<div className="col-12 col-md-2 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											세전
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											인센티브
										</div>
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											우승: 10%, TOP3~5: 7%, TOP6~10: 5%, CUT통과: 0%
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											업무 외 비용
										</div>
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											제주 대회 출전시: 200,000원
										</div>
									</div>

									<div className="row mbcmb-10">
										<div className="col-12 col-md-8 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 color-greyish-two">
											선수 스폰서 모자 착용 가능 여부
										</div>
										<div className="col-12 col-md-4 pt-lg-2 pt-sm-0 pb-lg-2 pb-sm-0 text-lg-end text-sm-left">
											착용
										</div>
									</div>
								</div>
							</div>
						</Card.Body>
					</Card>

					<div className="row">
						<div className="col-6">
							<button
								className="btn btn-success nextPageButton"
								onClick={handleApplyModalModalOpen}>
								현재 조건으로 지원하기
							</button>
						</div>
						<div className="col-6">
							<button
								className="btn btn-primary nextPageButton"
								onClick={handleSuggestionModalModalOpen}>
								다른 조건으로 지원하기
							</button>
						</div>
					</div>
				</div>
			</div>

			<ModalAcceptOffer
				modalVisible={acceptOfferVisible}
				onClose={handleApplyModalModalClose}
			/>

			<ModalSuggestionForm
				modalVisible={suggestionModalVisible}
				modalTitle="다른 조건 지원하기"
				onClose={handleSuggestionModalModalClose}
			/>
		</div>
	)
}
