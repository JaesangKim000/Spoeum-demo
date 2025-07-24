import React from 'react'
import axios from 'axios'

export async function fetchCaddieList({ keyword, isOnlyTourCaddie }) {
	//키워드 전달이 제대로 안되고 있음
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	try {
		const url = isOnlyTourCaddie
			? `${API_ENDPOINT}/users/caddie`
			: `${API_ENDPOINT}/users/tourcaddie`
		const response = await axios.get(url)
		const filteredCaddies = response.data.filter((caddie) =>
			caddie.user?.name.includes(keyword),
		)
		return filteredCaddies
	} catch (err) {
		console.error('error: ', err)
		return []
	}
}
