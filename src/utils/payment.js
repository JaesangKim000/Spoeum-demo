import aes from 'crypto-js/aes'
import sha256 from 'crypto-js/sha256'
import moment from 'moment/moment'

const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const PAYMENT_URL = process.env.REACT_APP_PAYMENT_URL
const PAYMENT_ENCRYPTION_KEY = process.env.REACT_APP_PAYMENT_ENCRYPTION_KEY
const PAYMENT_HASH_KEY = process.env.REACT_APP_PAYMENT_HASH_KEY

const BASIC_OPTION = {
	env: PAYMENT_URL,
	mchtId: 'nxca_jt_il',
	method: 'card',
	mchtName: '스포이음',
	mchtEName: 'SPOEUM',
	notiUrl: `${API_ENDPOINT}/pg-credit`,
	nextUrl: '/mypages/points/complete',
	cancUrl: '/mypages/points',
	ui: {
		type: 'popup',
		width: '430',
		height: '660',
	},
}

const encryptAES = (value) => {
	const encrypted = aes.encrypt(value, PAYMENT_ENCRYPTION_KEY)

	return encrypted.toString()
}

const getPktHash = ({ method, mchtTrdNo, trdDt, trdTm, rdAmt }) => {
	// 신용카드 요청 전문 해쉬
	// 상점아이디(mchtId) + 결제수단(method) + 상점주문번호(mchtTrdNo) + 요청일자(trdDt) + 요청시간(trdTm) + 거래금액(rdAmt, 평문) + 해쉬키

	const data = 'nxca_jt_il' + method + mchtTrdNo + trdDt + trdTm + rdAmt + PAYMENT_HASH_KEY

	return sha256(data).toString()
}

export const getCardOption = (paymentId, user, product) => {
	const trdDt = moment().format('YYYYMMDD')
	const trdTm = moment().format('HHmmss')
	const hash = getPktHash({ method: 'card', mchtTrdNo: paymentId, trdDt, trdTm, rdAmt: product })

	return {
		...BASIC_OPTION,
		trdDt,
		trdTm,
		mchtTrdNo: paymentId,
		pmtPrdtNm: product + ' 포인트',
		trdAmt: encryptAES(product),
		mchtCustNm: encryptAES(user.name),
		email: encryptAES(user.email),
		pktHash: hash,
	}
}
