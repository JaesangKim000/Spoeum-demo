import axios from 'axios'

export async function certificateNice(returnUrl, popupName = 'nicePopup') {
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

		if (result) {
			console.log('서버로부터 토큰 받기 성공!')
			const { tokenVersionId, encData, integrityValue } = result
			console.log('result:', result)

			// dynamically build and submit form
			const dynamicForm = document.createElement('form')
			dynamicForm.method = 'post'
			dynamicForm.action = 'https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb'
			dynamicForm.target = popupName
			dynamicForm.style.display = 'none'

			// helper to create hidden inputs
			const createHiddenInput = (name, value) => {
				const input = document.createElement('input')
				input.type = 'hidden'
				input.name = name
				input.value = value
				return input
			}

			dynamicForm.appendChild(createHiddenInput('m', 'service'))
			dynamicForm.appendChild(createHiddenInput('token_version_id', tokenVersionId))
			dynamicForm.appendChild(createHiddenInput('enc_data', encData))
			dynamicForm.appendChild(createHiddenInput('integrity_value', integrityValue))
			dynamicForm.appendChild(createHiddenInput('ReturnURL', returnUrl))

			document.body.appendChild(dynamicForm)
			const popup = window.open('', popupName, option)
			dynamicForm.submit()
			document.body.removeChild(dynamicForm)
			return popup
		}
	} catch (error) {
		console.error('본인인증 요청 중 오류 발생:', error)
	}
}
