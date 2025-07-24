import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'
// import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import { CaddieDisplay } from '../../components/CaddieDisplay/CaddieDisplay'
import axios from 'axios'
import { useState } from 'react'

const MockCaddie = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [caddieData, setCaddieData] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const fetchCaddieData = async () => {
			try {
				setLoading(true)
				const response = await axios.get(`${API_ENDPOINT}/users/tourcaddie`)
				console.log('response:', response.data)
				console.log('response.data type:', typeof response.data)
				console.log('response.data length:', response.data?.length)
				console.log('response.data isArray:', Array.isArray(response.data))
				setCaddieData(response.data)
			} catch (error) {
				console.error('Error fetching caddie data:', error)
				setCaddieData([])
			} finally {
				setLoading(false)
			}
		}
		fetchCaddieData()
	}, [])

	// useEffect를 사용해서 caddieData 변경을 추적
	useEffect(() => {
		console.log('caddieData updated:', caddieData)
		console.log('caddieData type:', typeof caddieData)
		console.log('caddieData length:', caddieData?.length)
		console.log('caddieData isArray:', Array.isArray(caddieData))
	}, [caddieData])

	if (loading) {
		return <div className={styles.mockCaddieContainer}>로딩 중...</div>
	}

	console.log('렌더링 시 caddieData:', caddieData)
	console.log('렌더링 시 caddieData length:', caddieData?.length)

	return (
		<div className={styles.mockCaddieContainer}>
			{caddieData?.map((caddie, index) => {
				console.log(`caddie ${index}:`, caddie)
				console.log(`caddie ${index} preferredContract:`, caddie?.preferredContract)
				console.log(`caddie ${index} name:`, caddie?.name)
				console.log(`caddie ${index} whichCaddie:`, caddie?.whichCaddie)

				// CaddieDisplay 렌더링 시도
				try {
					return (
						<div key={index}>
							{caddie?.user_preferred_contract[0] != null && (
								<>
									<p>{caddie?.currentContractEndedAt?.slice(0, 10)} 계약 종료</p>
									<CaddieDisplay caddie={caddie} />
								</>
							)}
						</div>
					)
				} catch (error) {
					console.error(`CaddieDisplay 렌더링 에러 (index ${index}):`, error)
					return (
						<div key={index}>
							<p>에러 발생: {error.message}</p>
						</div>
					)
				}
			})}
		</div>
	)
}

export default MockCaddie
