import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { MessageModal } from '../../components'
import { encryptAES, getCardOption, getPktHash, REG_EMAIL, SETTLE_PG } from '../../utils'
import moment from 'moment'

export const FixPaymentView = ({
	PAYMENT_URL,
	PAYMENT_SCRIPT,
	PAYMENT_AES256_KEY,
	PAYMENT_HASH_KEY,
	API_ENDPOINT,
	CDN_ENDPOINT,
	...props
}) => {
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

			const trdDt = moment().format('YYYYMMDD')
			const trdTm = moment().format('HHmmss')
			const current = trdDt + trdTm

			console.log(PAYMENT_HASH_KEY)

			const hash = getPktHash(
				{
					mchtId: 'spoeum',
					method: 'card',
					mchtTrdNo: current,
					trdDt,
					trdTm,
					trdAmt: '2200000',
				},
				PAYMENT_HASH_KEY,
			)

			const options = {
				env: PAYMENT_URL,
				mchtId: 'spoeum',
				method: 'card',
				mchtName: '스포이음',
				mchtEName: 'SPOEUM',
				trdDt,
				trdTm,
				mchtTrdNo: current,
				mchtCustNm: encryptAES(mchtCustNm, PAYMENT_AES256_KEY),
				email: encryptAES(email, PAYMENT_AES256_KEY),
				pmtPrdtNm: '투어캐디 아카데미',
				trdAmt: encryptAES('2200000', PAYMENT_AES256_KEY),
				notiUrl: `${API_ENDPOINT}/payment/academy/noti`,
				nextUrl: `${CDN_ENDPOINT}/payment/completed`,
				cancUrl: `${CDN_ENDPOINT}/payment/fail`,
				pktHash: hash,
				ui: {
					type: 'self',
				},
			}

			SETTLE_PG.pay(options, function (rsp) {
				console.log(rsp)
			})
		}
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
													className="form-control underbarInput mb-3"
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
													className="form-control underbarInput mb-3"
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
