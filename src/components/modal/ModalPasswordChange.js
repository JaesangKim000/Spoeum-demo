import React from 'react'
import Modal from 'react-bootstrap/Modal'

export const ModalPasswordChange = ({ modalVisible, onClose, ...props }) => {
	return (
		<Modal
			id="changepwModal"
			show={modalVisible}
			backdrop="static"
			tabIndex={-1}
			centered
			aria-labelledby="changepwModalLabel"
			aria-hidden="true">
			<Modal.Header>
				<p className="modal-title w-100 text-center font-bold" id="staticBackdropLabel">
					비밀번호 변경
				</p>
				<button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
			</Modal.Header>
			<Modal.Body>
				<p className="form_title cmb-10">기존 비밀번호</p>
				<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
					<div className="w-100 me-2">
						<div className="d-flex align-items-center inputText pe-0">
							<input
								type="text"
								name="prePw"
								className="form-control underbarInput"
								id="prePw"
								placeholder="기존 비밀번호를 입력해 주세요."
								required=""
							/>
						</div>
					</div>
				</div>

				<p className="form_title cmb-10">새 비밀번호</p>
				<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
					<div className="w-100 me-2">
						<div className="d-flex align-items-center inputText pe-0">
							<input
								type="text"
								name="newPw1"
								className="form-control underbarInput"
								id="newPw1"
								placeholder="새 비밀번호를 입력해 주세요."
								required=""
							/>
						</div>
					</div>
				</div>

				<p className="form_title cmb-10">새 비밀번호 확인</p>
				<div className="d-flex justify-content-between align-items-end cmb-30 w-100">
					<div className="w-100 me-2">
						<div className="d-flex align-items-center inputText pe-0">
							<input
								type="text"
								name="newPw2"
								className="form-control underbarInput"
								id="newPw2"
								placeholder="새 비밀번호를 한번 더 입력해 주세요."
								required=""
							/>
						</div>
					</div>
				</div>

				<button className="btn btn-dark nextPageButton" onClick="changePw()">
					저장하기
				</button>
			</Modal.Body>
		</Modal>
	)
}
