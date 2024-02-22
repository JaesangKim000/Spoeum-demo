import React, {useEffect, useState} from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import Modal from 'react-bootstrap/Modal'
import { formattingPrice } from '../../utils'
import {Calendar} from "../Calendar";

export const ModalSuggestionForm = ({ modalVisible,modalTitle, onClose, ...props }) => {
	const [tours, setTours] = useState([])
	const [selectedTours, setSelectedTours] = useState([])
	const [selectedType, setSelectedType] = useState('')

	useEffect(() => {
		fetchTours()
	}, [])

	const onSubmit = async (data) => {}

	const fetchTours = async () =>
		await fetch(`${API_ENDPOINT}/admin/db-manage/tours`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error(result.message)
				}

				const color = (type) => {
					if (type === 'KPGA') return '#6495ed'
					else if (type === 'KLPGA') return '#ecdae3'
				}

				const tours = result.map((item) => {
					return {
						id: item.id,
						seq: item.id,
						title: item.name,
						start: item.startedAt,
						end: item.endedAt,
						color: color(item.type),
					}
				})
				setTours(tours)
			})
			.catch((errors) => console.log(errors))

	const onSelectedTour = () => {}

	const onClickType = (key) => (event) => {
		const filteredTours = tours.filter((challenge) => challenge.type === 'key')
		setTours(filteredTours)
	}

	return (
		<Modal
			id="anoterSuggestionModal"
			show={modalVisible}
            size='lg'
			backdrop="static"
			tabIndex={-1}
			centered
			aria-labelledby="anoterSuggestionModalLabel"
			aria-hidden="true"
			className="wrap form_page">
			<Modal.Header className="border-0">
				<p id="staticBackdropLabel" className="modal-title w-100 text-center font-bold">
					{modalTitle}
				</p>
				<button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
			</Modal.Header>
			<Modal.Body>
				<form className="needs-validation" noValidate onSubmit={handleSubmit(onSubmit)}>

					<div className="col-12 col-md-12 cmb-40">
						<div className="card card-boxShadow h-100">
							<div className="card-body">
								<div id="scheduleCalendar">
									<Calendar events={tours}/>
								</div>
							</div>
						</div>
					</div>

					<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

					<div className="row cmb-20">
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="challenge"
								id="challengeType1"
								autoComplete="off"
								checked={selectedType === 'KPGA'}
								onChange={onClickType('KPGA')}
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="challengeType1">
								KPGA
							</label>
						</div>
						<div className="col-auto cmb-10">
							<input
								type="radio"
								className="btn-check"
								name="challenge"
								id="challengeType2"
								autoComplete="off"
								checked={selectedType === 'KLPGA'}
								onChange={onClickType('KLPGA')}
							/>
							<label
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								htmlFor="challengeType2">
								KLPGA
							</label>
						</div>
					</div>
					<div className="card card-boxShadow indexScheduleBoardBox cmb-30 input-group-box">
						<div
							className="card-body input-group-target"
							id="scheduleList"
							data-checktype="only">
							{/*<div className="row cmb-10 challengecheckedBox kind_KPGA">*/}
							{/*	<div className="col-auto">*/}
							{/*		<div className="form-check">*/}
							{/*			<input*/}
							{/*				className="form-check-input challengechecked"*/}
							{/*				type="checkbox"*/}
							{/*				id="ccheck_154"*/}
							{/*				data-seq="154"*/}
							{/*				data-sdt="2023-10-12"*/}
							{/*				data-edt="2023-10-15"*/}
							{/*			/>*/}
							{/*		</div>*/}
							{/*	</div>*/}
							{/*	<div className="col">*/}
							{/*		<label htmlFor="ccheck_154">*/}
							{/*			<div className="indexScheduleBoard">*/}
							{/*				<div className="d-flex">*/}
							{/*					<div className="indexScheduleBoardDateLeftBar"></div>*/}
							{/*					<p className="indexScheduleBoardDate">*/}
							{/*						2023-10-12 ~ 2023-10-15*/}
							{/*					</p>*/}
							{/*				</div>*/}
							{/*				<p className="indexScheduleBoardTitle">*/}
							{/*					제네시스 챔피언십*/}
							{/*				</p>*/}
							{/*				<p className="indexScheduleSubtitle">*/}
							{/*					총상금 1,500,000,000 원*/}
							{/*				</p>*/}
							{/*			</div>*/}
							{/*		</label>*/}
							{/*	</div>*/}
							{/*</div>*/}

							{/*<div className="row cmb-10 challengecheckedBox kind_KPGA">*/}
							{/*	<div className="col-auto">*/}
							{/*		<div className="form-check">*/}
							{/*			<input*/}
							{/*				className="form-check-input challengechecked"*/}
							{/*				type="checkbox"*/}
							{/*				id="ccheck_155"*/}
							{/*				data-seq="155"*/}
							{/*				data-sdt="2023-10-19"*/}
							{/*				data-edt="2023-10-22"*/}
							{/*			/>*/}
							{/*		</div>*/}
							{/*	</div>*/}
							{/*	<div className="col">*/}
							{/*		<label htmlFor="ccheck_155">*/}
							{/*			<div className="indexScheduleBoard">*/}
							{/*				<div className="d-flex">*/}
							{/*					<div className="indexScheduleBoardDateLeftBar"></div>*/}
							{/*					<p className="indexScheduleBoardDate">*/}
							{/*						2023-10-19 ~ 2023-10-22*/}
							{/*					</p>*/}
							{/*				</div>*/}
							{/*				<p className="indexScheduleBoardTitle">*/}
							{/*					메뉴톡 KPGA 오픈*/}
							{/*				</p>*/}
							{/*				<p className="indexScheduleSubtitle">*/}
							{/*					총상금 500,000,000 원*/}
							{/*				</p>*/}
							{/*			</div>*/}
							{/*		</label>*/}
							{/*	</div>*/}
							{/*</div>*/}

							<div className="row cmb-10 challengecheckedBox kind_KPGA">
								<div className="col">
									<div className="indexScheduleBoard">
										<p className="indexScheduleBoardTitle">
											해당 기간에 대회가 없습니다.
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>


					<p className="form_title">기타사항</p>
					<div className="row cmb-30">
						<div className="col">
							<textarea
								id="suggestion_memo"
								className="w-100"
								rows="3"
								placeholder="기타 내용을 입력해 주세요."
								{...register('memo', {
									required: true,
								})}
							/>
						</div>
					</div>

					<button
						type="submit"
						id="suggestion_submitBtn"
						className="btn btn-dark nextPageButton">
						제안하기
					</button>
				</form>
			</Modal.Body>
		</Modal>
	)
}
