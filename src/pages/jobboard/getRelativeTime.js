export const getRelativeTime = (isoDateString) => {
	const now = new Date()
	const createdAt = new Date(isoDateString)
	const diff = now - createdAt // 밀리초 차이

	const seconds = Math.floor(diff / 1000)
	const minutes = Math.floor(diff / (1000 * 60))
	const hours = Math.floor(diff / (1000 * 60 * 60))
	const days = Math.floor(diff / (1000 * 60 * 60 * 24))

	const nowYear = now.getFullYear()
	const createdYear = createdAt.getFullYear()

	const nowMonth = now.getMonth() + 1 // 0-based
	const createdMonth = createdAt.getMonth() + 1

	const nowDate = now.getDate()
	const createdDate = createdAt.getDate()

	if (createdYear < nowYear) return `${nowYear - createdYear}년 전`
	if (createdMonth < nowMonth) return `${nowMonth - createdMonth}개월 전`
	if (createdDate < nowDate) return `${nowDate - createdDate}일 전`
	if (hours > 0) return `${hours}시간 전`
	if (minutes > 0) return `${minutes}분 전`
	return `${seconds}초 전`
}
