import axios from 'axios'

export const certificationNice = async (returnUrl) => {
	const { form } = document
	const option = `width=500, height=550, top=100, left=100, fullscreen=no, menubar=no, status=no, toolbar=no, titlebar=yes, location=no, scrollbar=no`
	const parsedReturnUrl = encodeURIComponent(returnUrl) // 본인인증 결과를 전달받을 api url

	console.log('returnUrl' + returnUrl)

	// token api가 요청 데이터를 암호화한 후 표준창 호출에 필요한 데이터를 응답해준다.
	try {
		const response = await axios.get(
			`${process.env.REACT_APP_API_ENDPOINT}/users/niceapi/token/${parsedReturnUrl}`,
		)
		const result = response.data

		if (result.success === false) throw result

		if (form && result) {
			console.log('서버로부터 토큰 받기 성공!')
			const { tokenVersionId, encData, integrityValue } = result
			console.log('result:', result)
			window.open('', 'nicePopup', option)

			form.target = 'nicePopup'
			console.log('form before assignments:', form)
			form.enc_data.value = encData
			console.log('form before assignments:', form)
			form.token_version_id.value = tokenVersionId
			console.log('form before assignments:', form)
			form.integrity_value.value = integrityValue
			console.log('form before assignments:', form)
			console.log('form:', form)
			form.submit()
			console.log('극초기 encData:', encData)
			console.log('극초기 tokenVersionId:', tokenVersionId)
			return { encData, tokenVersionId }
		}
	} catch (error) {
		console.error('본인인증 요청 중 오류 발생:', error)
	}
}
