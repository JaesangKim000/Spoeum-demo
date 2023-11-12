export const getToday = () => formattedDate(new Date())

export const formattedDate = (date) => {
	const parseYear = date.getFullYear(),
		parseMonth = date.getMonth() + 1,
		parseDay = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()

	return parseYear + '-' + parseMonth + '-' + parseDay
}
