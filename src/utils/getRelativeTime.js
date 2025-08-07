export const getRelativeTime = (isoDateString) => {
	const now = new Date()
	const past = new Date(isoDateString)

	const diff = now - past // milliseconds
	const seconds = Math.floor(diff / 1000)
	const minutes = Math.floor(diff / 60)
	const hours = Math.floor(diff / (1000 * 60 * 60))
	const days = Math.floor(diff / (1000 * 60 * 60 * 24))

	if (seconds < 60) return `${seconds}초 전`
	if (minutes < 60) return `${Math.floor(seconds / 60)}분 전`
	if (hours < 24) return `${Math.floor(seconds / 3600)}시간 전`
	if (days < 30) return `${days}일 전`

	// 월 단위 이상은 날짜를 기준으로 계산
	const yearDiff = now.getFullYear() - past.getFullYear()
	const monthDiff = now.getMonth() - past.getMonth() + yearDiff * 12

	if (monthDiff < 12) return `${monthDiff}개월 전`
	return `${Math.floor(monthDiff / 12)}년 전`
}

export const getDayDiff = (isoDateStart, isoDateEnd) => {
	const start = new Date(isoDateStart)
	const end = new Date(isoDateEnd)

	const diffMs = end - start // 밀리초 차이
	const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

	return diffDays
}
