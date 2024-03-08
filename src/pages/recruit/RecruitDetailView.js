import React, { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import { BasicContractInfo, ModalAcceptOffer, ModalSuggestionForm } from '../../components'
import {contractTypes, getMatchTypeOptions, useAuthStatus} from '../../utils'
import { ModalContractTourList } from '../../components/contract/ModalContractTourList'
import { useParams } from 'react-router-dom'
import moment from 'moment'

export const RecruitDetailView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	const { offerId } = useParams()

	const [offer, setOffer] = useState([])

	const [tourListVisible, setTourListVisible] = useState(false)
	const [acceptOfferVisible, setAcceptOfferVisible] = useState(false)
	const [suggestionModalVisible, setSuggestionModalVisible] = useState(false)

	useEffect(() => {
		fetchOffer()
	}, [])

	const fetchOffer = async () => {
		await fetch(`${API_ENDPOINT}/contract/offer/${offerId}`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setOffer(result)
			})
			.catch((errors) => setOffer([]))
	}

	const handleTourListModalModalOpen = () => setTourListVisible(true)
	const handleTourListModalModalClose = () => setTourListVisible(false)

	const handleSuggestionModalModalOpen = () => setSuggestionModalVisible(true)
	const handleSuggestionModalModalClose = () => setSuggestionModalVisible(false)

	const handleApplyModalModalOpen = () => setAcceptOfferVisible(true)
	const handleApplyModalModalClose = () => setAcceptOfferVisible(false)

	return (
		<div className="wrap notice_page form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="fontSize-30 font-SB00 cmb-10">{offer?.post_title}</div>
					<div className="fontSize-20 font-R00 color-greyish-two cmb-30">
						{moment(offer?.created_at).format('YYYY-MM-DD')} / {offer?.user?.name} (
						{offer?.user?.phone})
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
								<div className="col-12 col-md-auto">
									{getMatchTypeOptions(contractTypes, offer?.contract_type)}
								</div>
							</div>
							{['single', 'long_term'].includes(offer?.contract_type) && (
								<div className="row cmt-10">
									<div className="col-12 col-md-auto color-greyish-two">
										계약기간
									</div>
									<div className="col-12 col-md-auto">
										{moment(offer?.tour[0]?.start_at).format('YYYY-MM-DD')} ~{' '}
										{moment(offer?.tour?.at(-1)?.end_at).format('YYYY-MM-DD')}{' '}
										총 {offer?.tour?.length}경기
										<button
											className="btn btn-light form_titleSubButton text-nowrap"
											type="button"
											onClick={handleTourListModalModalOpen}>
											대회목록보기
										</button>
									</div>
								</div>
							)}
							<div className="row cmt-10">
								<div className="col-12 col-md-auto color-greyish-two">공고내용</div>
								<div
									className="col-12 col-md-auto"
									dangerouslySetInnerHTML={{
										__html: offer?.post_detail,
									}}></div>
							</div>
						</Card.Body>
					</Card>

					<p className="form_title cmb-30">계약정보 (투어캐디모집정보)</p>
					<BasicContractInfo contract={offer} incentives={[offer?.incentives]} />

					<div className="row">
						<div className="col-6">
							<button
								disabled={offer?.status !== 'PRE'}
								className="btn btn-success nextPageButton"
								onClick={handleApplyModalModalOpen}>
								현재 조건으로 지원하기
							</button>
						</div>
						{auth?.user?.user_type !== 'houseCaddie' && (
							<div className="col-6">
								<button
									disabled={offer?.status !== 'PRE'}
									className="btn btn-primary nextPageButton"
									onClick={handleSuggestionModalModalOpen}>
									다른 조건으로 지원하기
								</button>
							</div>
						)}
					</div>
				</div>
			</div>

			<ModalContractTourList
				modalVisible={tourListVisible}
				tours={offer?.tour}
				onClose={handleTourListModalModalClose}
			/>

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
