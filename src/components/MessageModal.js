import { useState } from 'react'
import Modal from 'react-bootstrap/Modal'

export const MessageModal = ({ modalVisible, content, onClose, ...props }) => {
	return (
		<Modal
			id="messageModal"
			className="messageModal"
			backdrop="static"
			tabIndex="-1"
			aria-labelledby="messageModalLabel"
			aria-hidden="true"
			show={modalVisible}
			onHide={onClose}>
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-body">{content}</div>
					<div className="modal-footer py-1">
						<button type="button" className="btn btn-warning btn-sm" onClick={onClose}>
							확인
						</button>
					</div>
				</div>
			</div>
		</Modal>
	)
}
