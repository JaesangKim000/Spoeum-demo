// 1. 기관 토큰 요청 > 기관 토큰 발급
// 2. 기관 토큰을 사용하여 암호화 토큰 발급 요청 > 암호화 토큰 발금
// 3. 대칭키 생성
// 4. 요청 정보 암호화 > NICE 표준창 > 요청정보 복호화

// token api

// 4. 요청 정보 암호화

import axios from 'axios'
import qs from 'querystring'
import uuid4 from 'uuid4'

import NiceAuthHandler from './NiceAuthHandler'

const clientId = process.env.REACT_APP_NICE_CLIENT_ID
const clientSecret = process.env.REACT_APP_NICE_CLIENT_SECRET_KEY
const productId = process.env.REACT_APP_NICE_PRODUCT_ID

// 1. 기관 토큰 발급
const getAccessToken = async () => {
	const authorization = clientId + ':' + clientSecret.toString('base64')

	const dataBody = {
		scope: 'default',
		grant_type: 'client_credentials',
	}

	const response = await axios({
		method: 'POST',
		url: 'https://svc.niceapi.co.kr:22001/digital/niceid/oauth/oauth/token',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization: `Basic ${authorization}`,
		},
		data: qs.stringify(dataBody),
	})

	console.log(response)

	return response.data.dataBody.access_token
}

export const getEncryptionToken = async () => {
	try {
		const accessToken = await getAccessToken()

		const niceAuthHandler = new NiceAuthHandler(clientId, accessToken, productId)

		// 1. 암호화 토큰 요청
		const nowDate = new Date()
		// 요청일시(YYYYMMDDHH24MISS)
		const reqDtim = niceAuthHandler.formatDate(nowDate)
		// 요청시간(초)
		const currentTimestamp = Math.floor(nowDate.getTime() / 1000)
		// 요청고유번호(30자리)
		const reqNo = uuid4().substring(0, 30)

		// 2. 암호화 토큰 발금
		const { siteCode, tokenVal, tokenVersionId } = await niceAuthHandler.getEncryptionToken(
			reqDtim,
			currentTimestamp,
			reqNo,
		)

		// 3.  대칭키 생성
		const { key, iv, hmacKey } = niceAuthHandler.generateSymmetricKey(reqDtim, reqNo, tokenVal)

		// 대칭키 세션 저장
		window.session.setItem('nice_key', {
			key: key,
			iv: iv,
		})

		// 3-1. 요청 데이터 암호화
		const requestno = reqNo // 서비스 요청 고유 번호(*)
		const returnurl = process.env.NICE_RETURN_URL // 인증결과를 받을 url(*)
		const sitecode = siteCode // 암호화토큰요청 API 응답 site_code(*)
		const authtype = '' // 인증수단 고정(M:휴대폰인증,C:카드본인확인인증,X:인증서인증,U:공동인증서인증,F:금융인증서인증,S:PASS인증서인증)
		const mobileco = '' // 이통사 우선 선택
		const bussinessno = '' // 사업자번호(법인인증인증에 한함)
		const methodtype = 'get' // 결과 url 전달 시 http method 타입
		const popupyn = 'Y' //
		const receivedata = '' // 인증 후 전달받을 데이터 세팅

		const reqData = {
			requestno: requestno,
			returnurl: returnurl,
			sitecode: sitecode,
			authtype: authtype,
			methodtype: methodtype,
			popupyn: popupyn,
			receivedata: receivedata,
		}

		const encData = niceAuthHandler.encryptData(reqData, key, iv)

		// 3-2. Hmac 무결성 체크 값 생성
		const integrityValue = niceAuthHandler.hmac256(encData, hmacKey)

		return {
			tokenVersionId: tokenVersionId,
			encData: encData,
			integrityValue: integrityValue,
		}
	} catch (error) {
		console.log(error)
	}
}
