import React, { useState, useEffect, useContext, createContext } from 'react'
import { DEFAULT_USER_SESSION_COOKIE_NAME, getCookie, setCookie } from './cookies'
import { isEmpty } from './form'

const AuthStateContext = createContext(undefined)

export const AuthProvider = ({ children }) => {
	const [authState, setAuthState] = useState({
		state: 'loading',
	})

	const onChange = (user) => {
		if (!isEmpty(user)) {
			setCookie(DEFAULT_USER_SESSION_COOKIE_NAME, JSON.stringify(user))
			setAuthState({ state: 'loaded', isAuthentication: true, user })
		} else {
			setAuthState({ state: 'loaded', isAuthentication: false })
		}
	}
	const setError = (error) => {
		setAuthState({ state: 'error', error })
	}

	useEffect(() => {
		const user = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

		const parsedData = JSON.parse(user)
		onChange(parsedData)
	}, [])

	return (
		<AuthStateContext.Provider value={[authState, onChange]}>
			{children}
		</AuthStateContext.Provider>
	)
}

export const useAuthStatus = () => {
	const [authStatus, onChange] = useContext(AuthStateContext)

	if (!authStatus) throw new Error('AuthProvider not found')

	return [authStatus, onChange]
}
