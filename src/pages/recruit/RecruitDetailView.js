import React, { useEffect, useState } from 'react'
import { Card } from 'react-bootstrap'
import { BasicContractInfo, ModalAcceptOffer, ModalSuggestionForm } from '../../components'
import { contractTypes, getMatchTypeOptions } from '../../utils'
import { ModalContractTourList } from '../../components/contract/ModalContractTourList'

export const RecruitDetailView = ({ API_ENDPOINT, ...props }) => {
	const [contractPost, setContractPost] = useState([])
	const [tourListVisible, setTourListVisible] = useState(false)
	const [acceptOfferVisible, setAcceptOfferVisible] = useState(false)
	const [suggestionModalVisible, setSuggestionModalVisible] = useState(false)

	useEffect(() => {
		fetchContractPost()
	}, [])

	const fetchContractPost = async () => {
		await fetch(`${API_ENDPOINT}/contract-post`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setContractPost(result)
			})
			.catch((errors) => setContractPost([]))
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
					<div className="fontSize-30 font-SB00 cmb-10">{contractPost?.post_title}</div>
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
								<div className="col-12 col-md-auto">
									{getMatchTypeOptions(
										contractTypes,
										contractPost?.contract_type,
									)}
								</div>
							</div>
							{['single', 'long_term'].includes(contractPost?.contract_type) && (
								<div className="row cmt-10">
									<div className="col-12 col-md-auto color-greyish-two">
										계약기간
									</div>
									<div className="col-12 col-md-auto">
										2023-11-02 ~ 2023-11-05 총 {contractPost?.tour?.length}경기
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
										__html: contractPost?.post_detail,
									}}></div>
							</div>
						</Card.Body>
					</Card>

					<p className="form_title cmb-30">계약정보 (투어캐디모집정보)</p>
					<BasicContractInfo contract={contractPost} incentives={[]} />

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

			<ModalContractTourList
				modalVisible={tourListVisible}
				tours={contractPost?.tour}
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
