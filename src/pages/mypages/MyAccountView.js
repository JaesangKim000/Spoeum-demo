import React from 'react'
import { useForm } from 'react-hook-form'
import { DEFAULT_USER_SESSION_COOKIE_NAME, getCookie, REG_PASSWORD, setCookie } from '../../utils'

export const MyAccountView = ({ API_ENDPOINT, ...props }) => {
	const { register, handleSubmit } = useForm({ mode: 'onBlur' })

	const user = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

	const onSubmit = async (data) => {
		console.log(data)

		const input = { ...data }

		// TODO
		await fetch(`${API_ENDPOINT}/users/my-page/${user.id}/bank-account`, {
			method: 'PATCH',
			headers: {
				contentType: 'application/json',
			},
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				if (result.success) {
				}
			})
			.catch((errors) => {})
	}

	return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30" style={{ fontSize: '3rem' }}>
						결제 관리
					</div>

					<div className="card cmb-30">
						<div className="card-body">
							<p className="color-greyish-brown fontSize-25 font-L00 cmb-10">
								계좌 정보
							</p>
							<p className="color-greyish-brown fontSize-22 font-L00 cmb-10">
								계좌 정보는 계약 대상에게 정보 전달용으로만 사용되며, 스포이음은
								이를 따로 활용하지 않습니다.
							</p>

							<div className="row align-items-end">
								<div className="col-auto cmb-10">
									<select
										id="bankSelect"
										defaultValue={'0'}
										aria-label="Default select example"
										className="form-select rounded-pill"
										style={{ width: '7rem' }}
										{...register('bankName', {
											required: true,
											validate: (bankName) => bankName !== '0',
										})}>
										<option value="0">은행 선택</option>
										<option value="35">경남은행</option>

										<option value="29">광주은행</option>

										<option value="7">국민은행</option>

										<option value="5">기업은행</option>

										<option value="15">농협중앙회</option>

										<option value="17">농협회원조합</option>

										<option value="25">대구은행</option>

										<option value="47">도이치은행</option>

										<option value="27">부산은행</option>

										<option value="3">산업은행</option>

										<option value="41">상호저축은행</option>

										<option value="37">새마을금고</option>

										<option value="11">수협중앙회</option>

										<option value="36">신한금융투자</option>

										<option value="60">신한은행</option>

										<option value="39">신협중앙회</option>

										<option value="9">외환은행</option>

										<option value="19">우리은행</option>

										<option value="56">우체국</option>

										<option value="33">전북은행</option>

										<option value="31">제주은행</option>

										<option value="68">카카오뱅크</option>

										<option value="67">케이뱅크</option>

										<option value="59">하나은행</option>

										<option value="23">한국씨티은행</option>

										<option value="45">HSBC은행</option>

										<option value="21">SC제일은행</option>
									</select>
								</div>

								<div className="col-auto cmb-10">
									<input
										type="text"
										className="underbarInput"
										id="reg_bank_onername"
										placeholder="예금주 입력"
										{...register('name', {
											required: true,
										})}
									/>
								</div>

								<div className="col-12 col-md-5 cmb-10">
									<input
										type="text"
										className="underbarInput"
										style={{ width: '80%' }}
										id="reg_bank_num"
										placeholder="계좌번호 -없이 숫자만 입력해 주세요"
										{...register('accountNumber', {
											required: true,
										})}
									/>
								</div>

								<div
									className="col-12 col-md-auto btn btn-dark border border-greyish-brown font-R00 fontSize-20 color-white pl-2 pr-2"
									onclick="setBank();">
									확인
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
