import isEqual from 'lodash/isEqual'

const isActive = (current, activePath, exact = false) => {
	if (typeof activePath === 'string') {
		if (exact) {
			return current === activePath.substr(activePath.lastIndexOf('/') + 1)
		} else {
			return current.includes(activePath)
		}
	} else if (Array.isArray(activePath)) {
		return activePath.map((path) => isActive(current, path, exact)).indexOf(true) !== -1
	} else {
		throw new Error('invalid type of active path')
	}
}

const isQueryEqual = (currentQuery, nextQuery) => {
	return isEqual(currentQuery, nextQuery)
}

export { isActive, isQueryEqual }
