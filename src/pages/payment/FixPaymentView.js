import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { MessageModal } from '../../components'
import { getCardOption, REG_EMAIL, SETTLE_PG } from '../../utils'

export const FixPaymentView = ({ PAYMENT_URL, PAYMENT_SCRIPT, API_ENDPOINT, ...props }) => {
	const { register, setValue, handleSubmit } = useForm({
		mode: 'onBlur',
	})

	const [checkedAgree, setCheckedAgree] = useState(false)
	const [messageModalVisible, setMessageModalVisible] = useState(false)
	const [messageModalContent, setMessageModalContent] = useState('')

	const onSubmit = async (data) => {
		if (!checkedAgree) {
			handleMessageModalOpen('구매 내용을 동의 하셔야합니다.')
		} else {
			const { mchtCustNm, email } = data

			const option = getCardOption('', '2200000')
		}

		// const option = {≤
		// 	env: 'https://tbnpg.settlebank.co.kr',
		// 	mchtId: 'nxca_jt_il',
		// 	method: 'card',
		// 	trdDt: '20211231',
		// 	trdTm: '100000',
		// 	mchtTrdNo: 'ORDER20211231100000',
		// 	mchtName: '헥토파이낸셜',
		// 	mchtEName: 'Hecto Financial',
		// 	pmtPrdtNm: '테스트상품',
		// 	trdAmt: 'AntV/eDpxIaKF0hJiePDKA==',
		// 	mchtCustNm: '홍길동',
		// 	custAcntSumry: '헥토파이낸셜',
		// 	notiUrl: 'https://example.com/notiUrl',
		// 	nextUrl: 'https://example.com/nextUrl',
		// 	cancUrl: 'https://example.com/cancUrl',
		// 	mchtParam: 'name=HongGilDong&age=25',
		// 	custIp: '127.0.0.1',
		// 	pktHash:
		// 		'f395b6725a9a18f2563ce34f8bc76698051d27c05e5ba815f463f00429061c0c',
		// 	ui: {
		// 		type: 'popup',
		// 		width: '430',
		// 		height: '660',
		// 	},
		// }
	}

	const onInvalid = (errors) => {
		console.log(errors)
		if (!!errors.email) {
			handleMessageModalOpen(errors.email.message)
		} else if (!!errors.mchtCustNm) {
			handleMessageModalOpen(errors.mchtCustNm.message)
		}
	}

	const onCheckAgree = (event) => {
		setCheckedAgree(event.target.checked)
	}

	const handleMessageModalClose = () => {
		setMessageModalContent('')
		setMessageModalVisible(false)
	}
	const handleMessageModalOpen = (message) => {
		setMessageModalContent(message)
		setMessageModalVisible(true)
	}

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="form_mw-662">
						<form
							encType="multipart/form-data"
							className="needs-validation"
							id="form_payment_academy"
							onSubmit={handleSubmit(onSubmit, onInvalid)}>
							<div className="container">
								<div className="fontSize-25 font-M00 color-greyish-brown cmb-30 text-center">
									<span>교육비 결제</span>
								</div>

								<div className="card">
									<div className="card-body">
										<p className="fontSize-18 font-M00 color-greyish-brown-two cmt-30 cmb-30">
											결제 금액 : 2,200,000원
										</p>
										<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

										<div>
											<label htmlFor="name" className="form-label">
												* 이름
											</label>
											<div className="d-flex">
												<input
													type="text"
													className="form-control underbarInput"
													id="mchtCustNm"
													{...register('mchtCustNm', {
														required: '이름을 입력해 주세요.',
													})}
												/>
											</div>
										</div>

										<div>
											<label htmlFor="name" className="form-label">
												* 이메일
											</label>
											<div className="d-flex">
												<input
													type="email"
													className="form-control underbarInput"
													id="email"
													{...register('email', {
														required: '이메일을 입력해 주세요.',
														pattern: {
															value: REG_EMAIL,
															message: '이메일을 정확히 입력하세요.',
														},
													})}
												/>
											</div>
										</div>

										<input
											type="checkbox"
											name="agree_tos"
											id="agree"
											checked={checkedAgree}
											onChange={onCheckAgree}
										/>
										<label
											className="fontSize-14 font-L00 ms-1 cmb-30"
											htmlFor="agree">
											구매 내용을 확인하고 동의 합니다.
										</label>

										<button
											className="btn btn-dark nextPageButton cmb-30"
											onClick={onSubmit}>
											결제하기
										</button>
									</div>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>

			<MessageModal
				modalVisible={messageModalVisible}
				content={messageModalContent}
				onClose={handleMessageModalClose}
			/>
		</div>
	)
}
