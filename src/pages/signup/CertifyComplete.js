import axios from 'axios'
import React, { useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'

const CertifyComplete = () => {
	console.log('들어옴')
	const location = useLocation()

	const processCertificationResult = useCallback(async () => {
		// 팝업 창이 부모 창에 의해 열렸는지 확인
		if (!window.opener) {
			console.warn('CertifyComplete: 팝업 창이 아닙니다. 비정상적인 접근.')
			window.close()
			return
		}

		const urlParams = new URLSearchParams(location.search)
		const tokenVersionId = urlParams.get('token_version_id')
		const encData = urlParams.get('enc_data')
		const integrityValue = urlParams.get('integrity_value')

		if (!tokenVersionId || !encData || !integrityValue) {
			console.error(
				'필수 본인인증 결과 파라미터가 URL에 누락되었습니다. 백엔드 요청을 건너뜜.',
			)
			window.opener.postMessage(
				{
					type: 'niceCertificationFinalResult',
					status: 'failed',
					message: '본인인증 결과 파라미터 누락. 다시 시도해주세요.',
					userInfo: null,
				},
				window.location.origin,
			)
			window.close()
			return
		}
		const apiUrl = 'http://15.164.255.185:3001/api/users/niceapi/decrypt'

		const queryParams = new URLSearchParams()
		queryParams.append('token_version_id', tokenVersionId)
		queryParams.append('enc_data', encData)
		queryParams.append('integrity_value', integrityValue)
		console.log('tokenid :', tokenVersionId)
		console.log('encData:', encData)
		console.log('iv: ', integrityValue)

		let status = 'failed'
		let message = '본인인증 처리 실패: 알 수 없는 오류'
		let userInfo = null

		try {
			console.log('tokenid :', tokenVersionId)
			console.log('encData:', encData)
			// console.log('iv: ', integrityValue)
			const response = await axios.post(apiUrl, {
				encData: encData,
				tokenVersionId: tokenVersionId,
				// iv: integrityValue,
			})
			console.log(`일로 보내는중:${apiUrl}?${queryParams.toString()}`)
			if (!response.ok) {
				let errorDetails = '알 수 없는 백엔드 응답 오류'
				try {
					const errorResponseData = await response.json()
					errorDetails = errorResponseData.message || JSON.stringify(errorResponseData)
				} catch (jsonParseError) {
					errorDetails = await response.text()
					console.error('API 에러 응답이 JSON이 아님:', errorDetails)
				}
				throw new Error(`백엔드 응답 오류! 상태: ${response.status}, 상세: ${errorDetails}`)
			}

			const responseText = await response.text()
			console.log('백엔드로부터 받은 원본 응답 텍스트 (하드코딩 예상):', responseText)

			let result = null
			try {
				// 백엔드가 비어있지 않고 유효한 JSON을 보낸다고 가정하고 파싱
				// (하드코딩된 값이 JSON 형식이 아닐 경우 여전히 오류 가능)
				if (responseText) {
					// 응답 텍스트가 비어있지 않은지 확인
					result = JSON.parse(responseText)
					console.log('백엔드로부터 받은 최종 인증 결과 (get/decipher):', result)
				} else {
					// 응답이 비어있을 경우
					throw new Error('백엔드 응답 본문이 비어있습니다. (하드코딩된 값 예상 실패)')
				}
			} catch (jsonParseError) {
				// JSON 파싱 실패 시 (텍스트가 JSON 형식이 아닐 때)
				throw new Error(
					`응답 JSON 파싱 오류: 백엔드가 유효한 JSON을 반환하지 않음. (${jsonParseError.message || '알 수 없는 오류'})`,
				)
			}

			if (result && result.success === true) {
				status = 'success'
				message = '본인인증 성공! (하드코딩된 정보)' //
				userInfo = {
					name: result.name || '가상 사용자',
					phoneNumber: result.phoneNumber || '000-0000-0000',
				}
			} else {
				status = 'failed'
				message = result
					? result.message || '본인인증 실패: 하드코딩된 결과'
					: '본인인증 실패: 응답 분석 불가'
			}
		} catch (error) {
			console.error('본인인증 최종 결과 처리 중 치명적인 오류:', error)
			status = 'failed'
			message = `본인인증 처리 중 오류 발생: ${error.message}`
		} finally {
			setTimeout(() => {
				const resultForParent = {
					type: 'niceCertificationFinalResult',
					status: status,
					message: message,
					userInfo: userInfo,
				}
				if (window.opener) {
					window.opener.postMessage(resultForParent, window.location.origin)
				}

				window.close()
			}, 100000)
		}
	}, [location.search])

	useEffect(() => {
		if (!window.opener) {
			console.warn('CertifyComplete: 팝업 창이 아닙니다. 비정상적인 접근 감지.')
			window.close()
			return
		}
		processCertificationResult()
	}, [processCertificationResult])

	return (
		<div>
			<p>본인인증 결과 확인 중...</p>
		</div>
	)
}

export default CertifyComplete
