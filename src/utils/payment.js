import CryptoJS from 'crypto-js'

import moment from 'moment/moment'

const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT

const PAYMENT_URL = process.env.REACT_APP_PAYMENT_URL
const PAYMENT_AES256_KEY = process.env.REACT_APP_PAYMENT_AES256_KEY
const PAYMENT_HASH_KEY = process.env.REACT_APP_PAYMENT_HASH_KEY

const BASIC_OPTION = {
	env: PAYMENT_URL,
	mchtId: 'nxca_jt_il',
	method: 'card',
	mchtName: '스포이음',
	mchtEName: 'SPOEUM',
	notiUrl: `${API_ENDPOINT}/pg-credit`,
	nextUrl: `${CDN_ENDPOINT}/mypages/points/complete`,
	cancUrl: `${CDN_ENDPOINT}/mypages/points`,
	ui: {
		type: 'popup',
		width: '430',
		height: '660',
	},
}

const encryptAES = (value) => {
	// const encrypted = CryptoJS.AES.encrypt(value, PAYMENT_ENCRYPTION_KEY, {
	// 	mode: CryptoJS.mode.ECB,
	// 	padding: CryptoJS.pad.Pkcs7,
	// })

	const encrypted = CryptoJS.AES.encrypt(value, CryptoJS.enc.Utf8.parse(PAYMENT_AES256_KEY), {
		mode: CryptoJS.mode.ECB,
		padding: CryptoJS.pad.Pkcs7,
	})

	return encrypted.ciphertext.toString(CryptoJS.enc.Base64)
}

const getPktHash = ({ method, mchtTrdNo, trdDt, trdTm, trdAmt }) => {
	// 신용카드 요청 전문 해쉬
	// 상점아이디(mchtId) + 결제수단(method) + 상점주문번호(mchtTrdNo) + 요청일자(trdDt) + 요청시간(trdTm) + 거래금액(trdAmt, 평문) + 해쉬키

	console.log('method: ', method)
	console.log('mchtTrdNo: ', mchtTrdNo)
	console.log('trdDt: ', trdDt)
	console.log('trdTm: ', trdTm)
	console.log('trdAmt: ', trdAmt)
	console.log('PAYMENT_HASH_KEY: ', PAYMENT_HASH_KEY)

	const data = 'nxca_jt_il' + method + mchtTrdNo + trdDt + trdTm + trdAmt + PAYMENT_HASH_KEY

	return CryptoJS.SHA256(data).toString()
}

export const getCardOption = (paymentId, user, product) => {
	const trdDt = moment().format('YYYYMMDD')
	const trdTm = moment().format('HHmmss')
	const hash = getPktHash({ method: 'card', mchtTrdNo: paymentId, trdDt, trdTm, trdAmt: product })

	return {
		...BASIC_OPTION,
		trdDt,
		trdTm,
		mchtTrdNo: paymentId,
		pmtPrdtNm: product + ' 포인트',
		trdAmt: encryptAES(product),
		mchtCustNm: encryptAES(user.name),
		email: encryptAES(user.email),
		pktHash: 'faadab2421b0a83b66206463e317a68a932b7692529e61f5c0c6443ab27426a6',
	}
}
