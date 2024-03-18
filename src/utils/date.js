export const getToday = () => formattedDate(new Date())
export const getCurrentYear = () => {
	return new Date().getFullYear()
}

export const formattedDate = (date) => {
	const parseYear = date.getFullYear(),
		parseMonth = date.getMonth() + 1,
		parseDay = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()

	return parseYear + '-' + parseMonth + '-' + parseDay
}

export const rangeYears = () => {
	const currentYear = getCurrentYear()
	const result = []

	for (let i = currentYear + 1; i > currentYear - 52; --i) {
		result.push(i)
	}

	return result
}
