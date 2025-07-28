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

		const targetOrigin = window.location.origin

		let finalResultForParent = {
			type: 'niceCertificationFinalResult', // 메시지 타입
			status: 'failed', // 초기 상태: 실패
			message: '본인인증 처리 실패: 알 수 없는 오류',
			userInfo: null, // 사용자 정보
		}

		// 필수 파라미터 누락 여부 검증
		if (!tokenVersionId || !encData || !integrityValue) {
			console.error('필수 본인인증 결과 파라미터가 URL에 누락되었습니다. 백엔드 요청 건너뜀.')
			finalResultForParent.message = '본인인증 결과 파라미터 누락. 다시 시도해주세요.'
			window.opener.postMessage(finalResultForParent, targetOrigin) // 누락 시 바로 메시지 보내기
			window.close() // 팝업 닫기
			return
		}
		const apiUrl = `${process.env.REACT_APP_API_ENDPOINT}/users/niceapi/decrypt`

		// const apiUrl = 'http://15.164.255.185:3001/api/users/niceapi/decrypt'

		console.log('백엔드 API 호출 준비:', { tokenVersionId, encData })

		try {
			const response = await axios.post(apiUrl, {
				encData: encData,
				tokenVersionId: tokenVersionId,
				// integrityValue: integrityValue,
			})

			console.log('백엔드 API 응답 수신:', response.data)

			if (response.data && response.data.name && response.data.phone) {
				finalResultForParent.status = 'success'
				finalResultForParent.message = '본인인증이 성공적으로 완료되었습니다.'
				// userInfo 객체를 직접 생성하여 이름과 전화번호를 담습니다.
				finalResultForParent.userInfo = {
					name: response.data.name,
					phoneNumber: response.data.phone,
				}
			} else {
				// 백엔드 응답은 받았지만 예상치 못한 구조인 경우
				finalResultForParent.message =
					response.data.message || '백엔드 본인인증 처리 실패: 응답 데이터 구조 불일치'
				console.error('백엔드에서 예상치 못한 응답 구조:', response.data)
			}
		} catch (error) {
			console.error('본인인증 최종 결과 처리 중 치명적인 오류:', error)
			if (error.response) {
				console.error('응답 데이터:', error.response.data)
				finalResultForParent.message = `백엔드 요청 실패: ${error.response.data.message || error.message}`
			} else if (error.request) {
				console.error('응답을 받지 못했습니다:', error.request)
				finalResultForParent.message = '네트워크 오류: 서버에 연결할 수 없습니다.'
			} else {
				console.error('요청 설정 오류:', error.message)
				finalResultForParent.message = `클라이언트 요청 설정 오류: ${error.message}`
			}
		} finally {
			if (window.opener) {
				window.opener.postMessage(finalResultForParent, targetOrigin)
			}
			window.close()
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
