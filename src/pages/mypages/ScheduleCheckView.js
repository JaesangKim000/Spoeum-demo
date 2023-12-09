import React, { useState } from 'react'
import { Calendar } from '../../components'
import Modal from 'react-bootstrap/Modal'
import { Link } from 'react-router-dom'
import moment from "moment"
import {useAuthStatus} from "../../utils"

export const ScheduleCheckView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const [challengeCancelModalVisible, setChallengeCancelModalVisible] = useState(false)

	const cancelContract = () => {}

	const handleChallengeCancelModalOpen = () => setChallengeCancelModalVisible(true)
	const handleChallengeCancelModalClose = () => setChallengeCancelModalVisible(false)

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="row cmb-20">
							<div className="col-auto col-md-6">
								<div className="col-auto fontSize-30 cmb-10">
									{auth.user.name} 님의 일정관리
								</div>
								<div className="col-auto fontSize-20 color-greyish-two cmb-10">
									{moment().format('YYYY-MM-DD')}
								</div>
							</div>
						</div>
						<div className="container indexScheduleBox">
							<div className="row indexScheduleCardRow">
								<div className="col-12 col-md-6">
									<div className="cmb-30 h-100">
										<div className="card card-boxShadow h-100">
											<div className="card-body">
												<Calendar id="scheduleCalendar" events={[]} />
											</div>
										</div>
									</div>

									{/*<div className="card ">*/}
									{/*    <div className="card-body">*/}
									{/*        <p className="color-greyish-two fontSize-25 font-L00">최근 나의 성적 | <span className="color-spruce text-nowrap">8차 카이도시리즈 카이도 투어챔피언십 with 솔모로 CC </span></p>*/}
									{/*    </div>*/}
									{/*</div>*/}
								</div>

								{/*대회 일정 박스 일정 눌렀을땐 감춰짐*/}
								{/*<div className="col-12 col-md-6"></div>*/}

								<div className="col-12 col-md-6" id="contractInfo">
									{/*[D] 계약한 일정이 없을 경우*/}
									<div className="card">
										<div className="card-body">
											<p className="fontSize-20 color-greyish-brown cmd-30">
												계약된 대회가 없습니다.
											</p>
										</div>
									</div>
									{/*[D] 계약한 일정이 있을 경우*/}
									{/*<div className="card">*/}
									{/*	<div className="card-body">*/}
									{/*		<div className="card cmb-30">*/}
									{/*			<div className="d-flex">*/}
									{/*				<div className="cardImage_caddie">*/}
									{/*					<img*/}
									{/*						src={`/images/noImg02.png`}*/}
									{/*						alt="profileImage"*/}
									{/*					/>*/}
									{/*				</div>*/}
									{/*				<div className="card-body">*/}
									{/*					<div className="d-flex justify-content-between">*/}
									{/*						<div>*/}
									{/*							<p className="font-R00 fontSize-13 color-greyish-two mb-1"></p>*/}
									{/*							<p className="font-SB00 fontSize-17 color-black mb-2">*/}
									{/*								이챔프*/}
									{/*							</p>*/}
									{/*						</div>*/}
									{/*					</div>*/}
									{/*					<p className="font-L00 fontSize-15 color-greyish-two">*/}
									{/*						경력*/}
									{/*						<span className="color-greyish-brown ms-2 me-3">*/}
									{/*							1년*/}
									{/*						</span>*/}
									{/*					</p>*/}
									{/*					<p className="font-L00 fontSize-15 color-greyish-two">*/}
									{/*						구단*/}
									{/*						<span className="color-greyish-brown ms-2">*/}
									{/*							스포이음*/}
									{/*						</span>*/}
									{/*					</p>*/}
									{/*					<a*/}
									{/*						href="tel:"*/}
									{/*						className="btn btn-spruce form_titleSubButton radius-5">*/}
									{/*						<img*/}
									{/*							src={`/images/calendar_002_call_icn.png`}*/}
									{/*							alt="call-icon"*/}
									{/*						/>*/}
									{/*						통화*/}
									{/*					</a>*/}
									{/*				</div>*/}
									{/*			</div>*/}
									{/*		</div>*/}

									{/*		<p className="fontSize-20 color-greyish-brown cmd-30">*/}
									{/*			계약 정보*/}
									{/*		</p>*/}

									{/*		<div className="w-100 border-bottom cmb-30"></div>*/}

									{/*		<div className="d-flex align-items-start cmb-15">*/}
									{/*			<p className="fontSize-16 neoL00_16_greyish-two">*/}
									{/*				계약임금*/}
									{/*			</p>*/}
									{/*			<p className="neoL00_16_greyish-brown ms-4">*/}
									{/*				(경기당) 900,000 원 (세후) / (세후금액) 900,000*/}
									{/*				원*/}
									{/*			</p>*/}
									{/*		</div>*/}
									{/*		<div className="d-flex align-items-start cmb-15">*/}
									{/*			<p className="fontSize-16 neoL00_16_greyish-two">*/}
									{/*				임금지급기간*/}
									{/*			</p>*/}
									{/*			<p className="neoL00_16_greyish-brown ms-4">*/}
									{/*				2023.11.01 까지*/}
									{/*			</p>*/}
									{/*		</div>*/}

									{/*		<div className="d-flex align-items-start cmb-15">*/}
									{/*			<p className="fontSize-16 neoL00_16_greyish-two">*/}
									{/*				인센티브*/}
									{/*			</p>*/}
									{/*			<p className="neoL00_16_greyish-brown ms-4">*/}
									{/*				우승: 0%, TOP2~5: 0%, TOP6~10: 0%, CUT통과: 0%*/}
									{/*			</p>*/}
									{/*		</div>*/}

									{/*		<div className="d-flex align-items-start cmb-30">*/}
									{/*			<p className="neoL00_16_greyish-two text-nowrap">*/}
									{/*				계약기간*/}
									{/*			</p>*/}
									{/*			<p className="neoM00_16_greyish-brown ms-4">*/}
									{/*				2023.10.26 ~ 2023.10.29*/}
									{/*			</p>*/}
									{/*		</div>*/}
									{/*		<div className="d-flex align-items-start cmb-30">*/}
									{/*			<p className="neoL00_16_greyish-two text-nowrap">*/}
									{/*				대회장소*/}
									{/*			</p>*/}
									{/*			<p className="neoM00_16_greyish-brown ms-4">*/}
									{/*				부산광역시 기장군 일광면 차양길 26 ( 아시아드 )*/}
									{/*			</p>*/}
									{/*		</div>*/}
									{/*		<div className="d-flex align-items-start cmb-30">*/}
									{/*			<p className="neoL00_16_greyish-two text-nowrap">*/}
									{/*				계약대회*/}
									{/*			</p>*/}
									{/*			<p className="neoM00_16_greyish-brown ms-4">*/}
									{/*				백송홀딩스-아시아드CC 부산오픈*/}
									{/*			</p>*/}
									{/*		</div>*/}
									{/*		<div className="d-flex align-items-start cmb-30">*/}
									{/*			<p className="neoL00_16_greyish-two text-nowrap">*/}
									{/*				기타*/}
									{/*			</p>*/}
									{/*			<p className="neoM00_16_greyish-brown ms-4">*/}
									{/*				제주대회 출전 시 300,000원*/}
									{/*				<br />*/}
									{/*				/!*해외대회 출전 시   지급<br>*!/*/}
									{/*				스폰서 모자 미착용*/}
									{/*			</p>*/}
									{/*		</div>*/}

									{/*		<p className="fontSize-20 color-greyish-brown cmd-30">*/}
									{/*			경기 결과*/}
									{/*		</p>*/}

									{/*		<div className="w-100 border-bottom cmb-30"></div>*/}
									{/*		<div className="d-flex align-items-start cmb-15">*/}
									{/*			<p className="fontSize-16 neoL00_16_greyish-two">*/}
									{/*				대회 결과 발표 전 입니다*/}
									{/*			</p>*/}
									{/*		</div>*/}

									{/*		<div*/}
									{/*			className="d-flex justify-content-center cmb-20"*/}
									{/*			id="cancleBox"*/}
									{/*			style={{ display: 'block' }}>*/}
									{/*			<button*/}
									{/*				className="btn btn-dark border border-greyish-brown font-R00 fontSize-20 color-white w-100 pb-2 pt-2"*/}
									{/*				onClick={handleChallengeCancelModalOpen}>*/}
									{/*				계약 취소하기*/}
									{/*			</button>*/}
									{/*		</div>*/}
									{/*	</div>*/}
									{/*</div>*/}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<ModalChallengeCancel
				modalVisible={challengeCancelModalVisible}
				cancelContract={cancelContract}
				onClose={handleChallengeCancelModalClose}
			/>
		</div>
	)
}

const ModalChallengeCancel = ({ modalVisible, cancelContract, onClose, ...props }) => {
	return (
		<Modal
			id="challengeCancelModal"
			backdrop="static"
			size="lg"
			centered={true}
			tabIndex="-1"
			aria-labelledby="refusalModalLabel"
			aria-hidden="true"
			className="modal-dialog-centered"
			show={modalVisible}
			onHide={onClose}>
			<Modal.Header className="border-0">
				<p
					id="staticBackdropLabel"
					className="modal-title w-100 fontSize-25 color-greyish-brown font-M00 text-center cmb-30">
					정말 계약을 취소하시겠습니까?
				</p>
				<button type="button" className="btn-close" onClick={onClose} />
			</Modal.Header>

			<Modal.Body className="text-center">
				<p className="fontSize-20 color-greyish-brown font-L00">
					계약을 취소할 경우, 약관의 취소/환불 정책에 의거하여
				</p>
				<p className="fontSize-20 color-greyish-brown font-L00">
					일정 수준의 위약금이 발생할 수 있으며 상대방은 계약이 제외된
				</p>
				<p className="fontSize-20 color-greyish-brown font-L00">
					기간 동안 계약자 외의 활동을 할 수 있습니다.
				</p>
				<p className="fontSize-20 color-greyish-brown font-L00">
					원활한 진행을 위해 취소 전 계약 상대방과
				</p>
				<p className="fontSize-20 color-greyish-brown font-L00">
					충분한 논의를 권장하며, 계약 파기 및 환불에 대한 부분은
				</p>
				<p className="fontSize-20 color-greyish-brown font-L00 cmb-30">
					<Link to="/terms">
						<span className="fontSize-20 color-greyish-brown font-M00">
							<u>계약파기 및 환불 관련 안내</u>
						</span>
					</Link>
					를 참고 바랍니다.
				</p>
				<button
					type="button"
					id="canclebtn"
					className="btn btn-danger pb-2 pt-2 w-100 cmb-20"
					onClick={cancelContract}>
					예, 계약을 취소 합니다.
				</button>
				<button
					type="button"
					className="btn btn-dark pb-2 pt-2 w-100 registerNextButton"
					onClick={onClose}>
					아니오, 취소하지 않습니다
				</button>
			</Modal.Body>
		</Modal>
	)
}
