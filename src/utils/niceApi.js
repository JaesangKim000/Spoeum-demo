const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT

export const certificationNice = async (returnUrl) => {
	const { form } = document

	const parsedReturnUrl = encodeURIComponent(returnUrl) // 본인인증 결과를 전달받을 api url

	// token api가 요청 데이터를 암호화한 후 표준창 호출에 필요한 데이터를 응답해준다.
	await fetch(`https://www.spoeum.com:3095/api/users/niceapi/token/${parsedReturnUrl}`)
		.then(async (response) => {
			const result = await response.json()

			if (result.success === false) throw result

			if (form && result) {
				const { tokenVersionId, encData, integrityValue, key, iv } = result

				form.enc_data.value = encData
				form.token_version_id.value = tokenVersionId
				form.integrity_value.value = integrityValue
				form.submit()
			}
		})
		.catch((errors) => console.log(errors))
}


const decodeEncData = ({encData, key, iv}) => {

}