import cookie from 'js-cookie'

const DEFAULT_USER_SESSION_COOKIE_NAME = 'user'

const setCookie = (key, value, expires = 1) => {
	if (process.browser) {
		cookie.set(key, value, {
			expires,
			path: '/',
		})
	}
}

const removeCookie = (key) => {
	if (process.browser) {
		cookie.remove(key, {
			expires: 1,
		})
	}
}

const getCookie = (key, req = {}) => {
	return process.browser ? getCookieFromBrowser(key) : getCookieFromServer(key, req)
}

const getCookieFromBrowser = (key) => {
	return cookie.get(key)
}

const getCookieFromServer = async (key, req) => {
	if (!req.headers || !req.headers.cookie) {
		return undefined
	}
	const rawCookie = await req.headers.cookie
		.split(';')
		.find((c) => c.trim().startsWith(`${key}=`))
	if (!rawCookie) {
		return undefined
	}
	return rawCookie.split('=')[1]
}

export { DEFAULT_USER_SESSION_COOKIE_NAME, getCookie, setCookie, removeCookie }
