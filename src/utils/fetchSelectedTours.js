import axios from 'axios'
import { fetchSelectedTourIds } from './fetchSelectedTourIds'

// 유저 아이디와 투어 카테고리를 받아 해당 투어들 중 선택된 투어만 가져오는 함수
export async function fetchSelectedTours(userId) {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	try {
		// 1. 선택된 투어 ID 목록 가져오기
		const selectedTourIds = await fetchSelectedTourIds(userId) // ['123-456', ...]
		if (selectedTourIds.length === 0) return []
		// 2. 전체 투어 리스트 가져오기
		const response = await axios.get(`${API_ENDPOINT}/users/tours`, {
			params: {
				region: 'DOMESTIC',
				tourCategory: null,
			},
		})
		console.log(response)

		if (!response.data || !Array.isArray(response.data.data)) return []

		// 3. map + includes 활용 필터링 이제 참가자가 참여하는 투어 객체만 남은 것이다
		const filteredTours = response.data.data.filter((tour) => selectedTourIds.includes(tour.id))
		console.log('filteredTours: ', filteredTours)
		return filteredTours // 조건에 맞는 tour 객체들의 배열
	} catch (err) {
		console.error('fetchSelectedTours 에러:', err)
		return []
	}
}
