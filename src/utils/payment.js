import CryptoJS from 'crypto-js'

const PAYMENT_ENCRYPTION_KEY = process.env.REACT_APP_PAYMENT_ENCRYPTION_KEY
const PAYMENT_HASH_KEY = process.env.REACT_APP_PAYMENT_HASH_KEY

export const encryptAES = (value) => CryptoJS.AES.encrypt(value, PAYMENT_ENCRYPTION_KEY)

export const getPktHash = ({ mchtId, method, mchtTrdNo, trdDt, trdTm, rdAmt }) => {
	// 신용카드 요청 전문 해쉬
	// 상점아이디(mchtId) + 결제수단(method) + 상점주문번호(mchtTrdNo) + 요청일자(trdDt) + 요청시간(trdTm) + 거래금액(rdAmt, 평문) + 해쉬키

	const data = mchtId + method + mchtTrdNo + trdDt + trdTm + rdAmt + PAYMENT_HASH_KEY

	return CryptoJS.SHA256(data).toString()
}
