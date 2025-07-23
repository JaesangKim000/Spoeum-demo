const getAuthFromLocal = () => {
	const rawAuth = localStorage.getItem('auth')
	const auth = rawAuth ? JSON.parse(rawAuth) : null
	if (auth === null) {
		console.log('auth파싱 실패')
	}
}

export default getAuthFromLocal
