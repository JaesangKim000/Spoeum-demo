export const getToday = () => formattedDate(new Date())

export const formattedDate = (date) => {
	const parseYear = date.getFullYear(),
		parseMonth = date.getMonth() + 1,
		parseDay = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()

	return parseYear + '-' + parseMonth + '-' + parseDay
}

export const rangeYears = () => {
	const currentYear = new Date().getFullYear()
	const result = []

	for (let i = currentYear; i > currentYear - 51; --i) {
		result.push(i)
	}

	return result
}
