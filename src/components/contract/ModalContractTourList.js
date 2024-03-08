import React, { useState } from 'react'
import Modal from 'react-bootstrap/Modal'
import moment from 'moment'

export const ModalContractTourList = ({ modalVisible, tours, onClose, ...props }) => {
	return (
		<Modal
			id="tourListModal"
			backdrop="static"
			centered={true}
			tabIndex="-1"
			aria-labelledby="tourListModal"
			aria-hidden="true"
			className="modal-dialog-centered"
			show={modalVisible}
			onHide={onClose}>
			<Modal.Header className="border-0">
				<p
					id="staticBackdropLabel"
					className="modal-title w-100 fontSize-25 color-greyish-brown font-M00 text-center">
					대회 목록
				</p>

				<button type="button" className="btn-close" onClick={onClose} />
			</Modal.Header>

			<Modal.Body className="text-center">
				{tours?.length?.map((item) => (
					<div className={`row cmb-10 challengecheckedBox kind_${item?.type}`}>
						<div className="col">
							<label htmlFor="ccheck_154">
								<div className="indexScheduleBoard">
									<div className="d-flex">
										<div className="indexScheduleBoardDateLeftBar"></div>
										<p className="indexScheduleBoardDate">
											{moment(item?.start_at).format('YYYY-MM-DD')} ~
											{moment(item?.end_at).format('YYYY-MM-DD')}
										</p>
									</div>
									<p className="indexScheduleBoardTitle">{item?.name}</p>
									<p className="indexScheduleSubtitle">총상금 {item?.purse} 원</p>
								</div>
							</label>
						</div>
					</div>
				))}

				<button
					type="button"
					className="btn btn-dark pb-2 pt-2 w-100 registerNextButton"
					onClick={onClose}>
					확인
				</button>
			</Modal.Body>
		</Modal>
	)
}
