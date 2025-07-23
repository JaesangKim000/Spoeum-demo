export function navigateWithLocal(navigate, key, value, path) {
	localStorage.setItem(key, JSON.stringify(value))
	navigate(path)
}
