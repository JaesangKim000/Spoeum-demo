import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'
// import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'
import axios from 'axios'
import { useState } from 'react'

const MockCaddie = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [caddieData, setCaddieData] = useState({ tourCaddies: [] })
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchCaddieData = async () => {
			try {
				setLoading(true)
				const response = await axios.get(`${API_ENDPOINT}/users/tourcaddie`)
				console.log('response:', response.data)
				setCaddieData(response.data || { tourCaddies: [] })
			} catch (error) {
				console.error('Error fetching caddie data:', error)
				setCaddieData({ tourCaddies: [] })
			} finally {
				setLoading(false)
			}
		}
		fetchCaddieData()
		console.log('caddieData:', caddieData)
	}, [])

	if (loading) {
		return <div className={styles.mockCaddieContainer}>로딩 중...</div>
	}

	return (
		<div className={styles.mockCaddieContainer}>
			{caddieData?.map((caddie, index) => {
				return (
					<div key={index}>
						<p>{caddie?.currentContractEndedAt?.slice(0, 10)} 계약 종료</p>
						<CaddieDisplay caddie={caddie} />
					</div>
				)
			})}
		</div>
	)
}

export default MockCaddie
