import { useState } from 'react'
import axios from 'axios'

export async function fetchCaddieList({
	keyword = '',
	onlyTourCaddie,
	isTourSelected = false,
	selectedTourIds = [],
}) {
	//키워드 전달이 제대로 안되고 있음
	console.log('keyword:', keyword)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	try {
		/*
		const response = await axios.get(`${API_ENDPOINT}/users/user/caddie/search/${keyword}`) authorized페이지가 만들어지면 그때 활성화
		 */
		const url = onlyTourCaddie
			? `${API_ENDPOINT}/users/caddie`
			: `${API_ENDPOINT}/users/tourcaddie`
		const { data: users } = await axios.get(url)
		console.log('users:', users)
		const filteredCaddies = await users.filter(
			(caddie) =>
				(keyword === '' || caddie?.name.includes(keyword)) &&
				(!onlyTourCaddie || caddie?.user_type.includes('tourCaddie')),
			// &&
			// (!isTourSelected ||
			// 	(selectedTourIds.length !== 0 &&
			// 		caddie?.selectedTournaments.some((tour) =>
			// 			selectedTourIds.includes(tour.tour_id),
			// 		))
			// 	),
		) // includes괄호안에 프로가 선택한 대회id들어간다
		console.log('filteredCaddies:', filteredCaddies)
		return filteredCaddies
		// 2) 각 user.id로 계약 정보 병렬 요청 & 병합
		/*
		const merged = await Promise.all(
			filteredCaddies.map(async (caddie) => {
				const { data: contractData } = await axios.get(
					`${API_ENDPOINT}/users/${caddie.id}/preferred-contract`,
				)
				return {
					...caddie,
					preferred_contract: contractData,
				}
			}),
		)
		console.log('merged:', merged)
		return merged
		*/
	} catch (err) {
		console.error('error: ', err)
		return []
	}
}
