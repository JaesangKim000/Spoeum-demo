import { useState } from 'react'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'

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
			onHide={onClose}
			size="sm"
			centered>
			{/* <Modal.Body>텍스트가 들어오는 부분 테스트</Modal.Body> */}
			<Modal.Body>{content}</Modal.Body>
			<Modal.Footer className="py-1">
				<Button variant="warning" size="sm" onClick={onClose}>
					확인
				</Button>
			</Modal.Footer>
		</Modal>
	)
}
