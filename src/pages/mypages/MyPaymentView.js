import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { changeStyleColor, DEFAULT_USER_SESSION_COOKIE_NAME, getCookie } from '../../utils'
import { type } from '@testing-library/user-event/dist/type'

export const MyPaymentView = ({ API_ENDPOINT, ...props }) => {
	const { register, watch, setValue, resetField, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	const [payments, setPayments] = useState([])

	const user = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

	useEffect(() => {
		fetchPayments()
	}, [])

	const fetchPayments = async () => {
		const userId = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME).id

		// await fetch(`${API_ENDPOINT}/users/my-page/${user?.id}/point`)
		// 	.then(async (response) => {
		// 		const result = await response.json()
		//
		// 		setPayments(result)
		// 	})
		// 	.catch((errors) => console.log(errors))
	}

	const searchPayment = (data) => {
		console.log(data)
	}

	const downloadExcel = () => {
		// TODO: excel 추출
	}

	// TODO: response 내역 확인 후 테이블 렌더링
	// Point DTO{
	// 	id: string
	// 	type: $Enums.PointChangeType
	// 	created_at: Date
	// 	point: number
	// 	status: boolean
	// 	contract_id: string
	// 	user_id: string | null
	// }

	const pointTypes = [
		{ label: '', value: 'recharging' },
		{ label: '공고수수료', value: 'redeem' },
		{ label: '포인트구매', value: 'admin_add' },
		{ label: '포인트소모', value: 'admin_subtract' },
	]

	const getMatchLabel = (type) => {
		const index = pointTypes.indexOf((item) => item.value === type)

		return index > -1 ? pointTypes[index].label : '-'
	}

	return (
		<div className="wrap pro_form form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30 pro_my_title_text">결제/포인트 이용 내역</div>

					<div className="row cmb-30 align-items-end">
						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem', textAlignLast: 'center' }}
								aria-label="Default select example"
								id="filter1"
								{...register('type')}>
								<option value="0">전체</option>
								<option value="1">공고수수료</option>
								<option value="2">포인트구매</option>
								<option value="3">포인트소모</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<button
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								name="point"
								id="pointcheck"
								onClick={handleSubmit(searchPayment)}>
								기간설정
							</button>
						</div>
						<div className="col-auto cmb-10" style={{ paddingBottom: '0.3rem' }}>
							<input
								id="start"
								type="date"
								className="underbarInput"
								min="2021-01-01"
								{...register('startAt')}
							/>
							<span>~</span>
							<input
								id="end"
								type="date"
								className="underbarInput"
								min="2021-01-01"
								{...register('endAt')}
							/>
						</div>

						<div className="col-auto cmb-10">
							<button
								id="exceldownload"
								name="exceldownload"
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								onClick={downloadExcel}>
								엑셀 다운로드
							</button>
						</div>
					</div>

					<div style={{ width: '100%', float: 'right', display: 'block' }}></div>
					<div className="row align-items-center cmb-30">
						<table className="table table-hover text-center" id="zero-config">
							<thead>
								<tr>
									<th>유형</th>
									<th>날짜</th>
									<th>계약내용</th>
									<th>사유</th>
									<th>계약상대</th>
									<th>금액</th>
								</tr>
							</thead>
							<tbody id="pointTableBody">
								{payments?.map((item) => (
									<tr>
										<th>{getMatchLabel(item?.type)}</th>
										<th>{item?.created_at}</th>
										<th>{`${item?.contract?.name}님과 ...`}</th>
										<th>{`${item?.point}포인트 사용`}</th>
										<th>{item?.contract?.name}</th>
										<th>{item?.point}</th>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	)
}
