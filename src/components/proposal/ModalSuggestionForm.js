import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import Modal from 'react-bootstrap/Modal'
import {ModalBody} from "react-bootstrap";

export const ModalSuggestionForm = ({ modalVisible, onClose, ...props }) => {
	const { register, getValues, setError, reset, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	const onSubmit = async (data) => {}

    return <Modal>
        <Modal.Header>
            <p className="modal-title w-100 text-center font-bold" id="staticBackdropLabel">
                다른 조건 지원하기
            </p>
        </Modal.Header>
        <Modal.Body>
            <form onSubmit={handleSubmit(onSubmit)}>
            </form>
        </Modal.Body>
    </Modal>
}
