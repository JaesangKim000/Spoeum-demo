import React, { useCallback, useEffect } from 'react'
import { useLocation, useNavigate, useRoutes, useSearchParams } from 'react-router-dom'
import { FETCH_HEADER_OPTIONS } from '../utils'
import Crypto from 'crypto-js'

export const CompleteNiceView = ({ API_ENDPOINT, CDN_ENDPOINT, ...props }) => {
	const navigate = useNavigate()
	const location = useLocation()
	let [searchParams, setSearchParams] = useSearchParams()
	const queryString = location.search

	console.log(queryString)

	const handleLoad = useCallback(async () => {
		// TODO : decode data
		const certificationInfo = JSON.parse(window.sessionStorage.getItem('certification'))
		const encData = searchParams.get('enc_data')

		console.log(certificationInfo, encData)

		// const niceCertification = await fetch(`${API_ENDPOINT}`, {
		// 	method: 'POST',
		// 	headers: FETCH_HEADER_OPTIONS,
		// 	body: JSON.stringify({ ...certificationInfo }),
		// })
		// 	.then(async (response) => {
		// 		const result = await response.json()
		//
		// 		if (result.success === false) throw result
		//
		// 		return result
		// 	})
		// 	.catch((errors) => console.log(errors))

		// window.opener.document.location = `${CDN_ENDPOINT}/register/main${queryString}`
		// window.close()
	}, [searchParams])

	useEffect(() => {
		if (!window.opener) navigate(-1) // 보통 페이지와 다를 것 없기 때문에 비정상적인 방법으로 진입 시 뒤로가기

		handleLoad() // 정상적인 루트로 진입한 경우 실행된다.
	}, [handleLoad, queryString])

	const decodeCertification = (encData) => {
		const certificationInfo = JSON.parse(window.sessionStorage.getItem('certification'))
		const key = Crypto.enc.Base64.parse(certificationInfo.key)
		const iv = Crypto.enc.Base64.parse(certificationInfo.iv)

		const base64EncData = Crypto.enc.Base64.parse(encData)
		const decodeData = Crypto.AES.decrypt(base64EncData, key, {
			iv: certificationInfo.iv,
			padding: Crypto.pad.Pkcs7,
			mode: Crypto.mode.CBC,
		})

		console.log(base64EncData,key, decodeData)
	}

	return <></>
}
