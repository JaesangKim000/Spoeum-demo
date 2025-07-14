import axios from 'axios'
//유저 아이디를 인자로 받고 tour-id를 반환하는 함수
export async function fetchSelectedTourIds(userId) {
	try {
		const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
		//유저 id를 인자로 넘겨서 get한 tourid 변수에 저장 인자 넘길때 쿼리스트링 api 엔드포인트 process.env
		const response = await axios.get(`${API_ENDPOINT}/users/selectedTour`, {
			params: { id: userId },
		})
		//여기서 map을 호출하려는 대상이 undefined라는 것임
		// API 응답: { userSelectedTour: [ { "tour-id": "123-456" }, ... ] }
		const list = response.data.tournamentIds.map((item) => String(item))
		// 배열안에 들은게 없다면 빈 배열 반환
		console.log(list)
		if (!Array.isArray(list)) return []

		return list
	} catch (err) {
		console.error('fetchSelectedTourIds 에러:', err)
		return []
	}
}
