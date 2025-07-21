import React, { useState, useEffect } from 'react'
import axios from 'axios'

export const SuggestManagementDetailView = () => {
	const [suggestManagementDetail, setSuggestManagementDetail] = useState(null)

	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	useEffect(() => {
		const fetchSuggestManagementDetail = async () => {
			const offerId = sessionStorage.getItem('suggestManagementTargetOfferId')
			const response = await axios.get(`${API_ENDPOINT}/contract/offer/${offerId}`)
			setSuggestManagementDetail(response.data)
		}
		fetchSuggestManagementDetail()
	}, [])

	useEffect(() => {
		console.log('suggestManagementDetail:', suggestManagementDetail)
	}, [suggestManagementDetail])

	return (
		<div>
			<h1>SuggestManagementDetailView</h1>
		</div>
	)
}
