import axios from 'axios'

export async function fetchTours() {
	try {
		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
		//유저 id를 인자로 넘겨서 get한 tourid 변수에 저장 인자 넘길때 쿼리스트링 api 엔드포인트 process.env
		const response = await axios.get(`${API_ENDPOINT}/users/tours`)

		// API 응답: { userSelectedTour: [ { "tour-id": "123-456" }, ... ] }
		const list = response.data?.data.map((item) => item.id)
		// 배열안에 들은게 없다면 빈 배열 반환
		console.log('tourIdList: ', list)
		if (!Array.isArray(list)) return []

		return list
	} catch (err) {
		console.error('fetchTours 에러:', err)
		return []
	}
}
