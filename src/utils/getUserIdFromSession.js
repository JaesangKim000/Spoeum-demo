import React from 'react'

const getUserIdFromSession = () => {
	try {
		//이렇게 꺼내 쓰려면 세션 스토리지에 auth라는걸 저장했어야 한다.
		const auth = sessionStorage.getItem('auth')
		if (!auth) return null
		const parsed = JSON.parse(auth)
		return parsed.userId || null
	} catch (e) {
		console.error('세션 파싱 실패: ', e)
		return null
	}
}

export default getUserIdFromSession
