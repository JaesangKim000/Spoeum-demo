export const userTypes = [
	{ label: '투어프로', value: 'tourPro' },
	{ label: '투어캐디', value: 'tourCaddie' },
	{ label: '하우스캐디', value: 'houseCaddie' },
	{ label: '에이전시', value: 'agency' },
]

export const getMatchTypeOptions = (types, currentType, options = { valueProp: 'value' }) =>
	types.find((type) => type[options.valueProp] === currentType)

export const parseStringToBool = (value) => {
	if (value && typeof value === 'string') {
		if (value.toLowerCase() === 'true') return true
		if (value.toLowerCase() === 'false') return false
	}
	return value
}
