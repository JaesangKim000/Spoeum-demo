export default async function HandleEmailCheck({ name, getValues, setEmailCheckResult }) {
	const value = getValues(name)

	if (value === 'spoeumpro@gmail.com') {
		setEmailCheckResult('exists')
	} else {
		setEmailCheckResult('available')
	}
}
