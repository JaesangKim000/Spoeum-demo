import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'

const MockCaddie = () => {
	useEffect(() => {
		// 미리 준비할 JSON 객체
		const mockData = {
			userInfo: {
				id: 1,
				name: '홍길동',
				email: 'hong@example.com',
				phone: '010-1234-5678',
				role: 'caddie',
			},
			preferences: {
				theme: 'light',
				language: 'ko',
				notifications: true,
			},
			settings: {
				autoSave: true,
				lastLogin: new Date().toISOString(),
				version: '1.0.0',
			},
			cache: {
				lastUpdated: new Date().toISOString(),
				data: {
					recentSearches: [],
					favorites: [],
					history: [],
				},
			},
		}

		// 로컬 스토리지에 저장
		try {
			localStorage.setItem('mockCaddieData', JSON.stringify(mockData))
			console.log('MockCaddie 데이터가 로컬 스토리지에 저장되었습니다:', mockData)
		} catch (error) {
			console.error('로컬 스토리지 저장 중 오류 발생:', error)
		}
	}, []) // 빈 의존성 배열로 컴포넌트 마운트 시 한 번만 실행

	return <div className={styles.mockCaddieContainer}>MockCaddie</div>
}

export default MockCaddie
