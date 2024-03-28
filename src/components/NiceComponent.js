import React from 'react'
import { getEncryptionToken } from '../utils'

export const NiceComponent = ({ API_ENDPOINT, CDN_ENDPOINT, ...props }) => {
	// 표준창 호출에 필요 : token_version_id, enc_data, integrity_value

	const onClickCertify = async () => {
		const { form } = document
		const option = `width=500, height=550, top=100, left=100, fullscreen=no, menubar=no, status=no, toolbar=no, titlebar=yes, location=no, scrollbar=no`
		// const returnUrl = `${API_ENDPOINT}/api/nice` // 본인인증 결과를 전달받을 api url

		// token api가 요청 데이터를 암호화한 후 표준창 호출에 필요한 데이터를 응답해준다.
		const token = await fetch(`${API_ENDPOINT}/users/niceapi/token`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw result

				return result
			})
			.catch((errors) => console.log(errors))

		console.log(token)

		if (form && token) {
			const { tokenVersionId, encData, integrityValue } = token
			window.open(
				'https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb',
				'popupChk',
				option,
			)

			form.action = 'https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb'
			form.token_version_id.value = tokenVersionId
			form.enc_data.value = encData
			form.integrity_value.value = integrityValue
			form.target = 'popupChk'
			form.submit()
		}
	}

	const onOpenPopup = () => {
		window.open(
			'https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb',
			'popupChk',
			'width=500, height=550, top=100, left=100, fullscreen=no, menubar=no, status=no, toolbar=no, titlebar=yes, location=no, scrollbar=no',
		)
		document.form.action = 'https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb'
		document.form.target = 'popupChk'
		document.form.submit()
	}

	return (
		<div>
			<button onClick={onClickCertify} className="btn btn-sm btn-primary mt-5">
				본인인증
			</button>

			{/*nice 서버에 submit할 form*/}
			<form
				name="form"
				id="form"
				action="https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb">
				<input type="hidden" id="m" name="m" value="service" />
				<input type="hidden" id="token_version_id" name="token_version_id" value="" />
				<input type="hidden" id="enc_data" name="enc_data" />
				<input type="hidden" id="integrity_value" name="integrity_value" />
			</form>
		</div>
	)
}
