import React, { useState, useEffect, useContext, createContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { DEFAULT_USER_SESSION_COOKIE_NAME, getCookie, setCookie, removeCookie } from './cookies'
import { isEmpty } from './form'

const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const AuthStateContext = createContext(undefined)

export const AuthProvider = ({ children }) => {
	const navigate = useNavigate()
	const [authState, setAuthState] = useState({
		state: 'loading',
	})

	useEffect(() => {
		const user = getCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

		onChange(user)
	}, [])

	const onChange = (user) => {
		if (!isEmpty(user)) {
			setCookie(DEFAULT_USER_SESSION_COOKIE_NAME, user)
			setAuthState({ state: 'loaded', isAuthentication: true, user: JSON.parse(user) })
		} else {
			setAuthState({ state: 'loaded', isAuthentication: false })
		}
	}
	const setError = (error) => {
		setAuthState({ state: 'error', error })
	}
	const handleLogout = (user) => {
		// 1) 세션 스토리지에 저장된 유저 정보 제거

		sessionStorage.removeItem('user') // 키가 다르면 그 키로 바꿔주세요
		// 또는 전체 초기화: sessionStorage.clear()

		// 2) 쿠키에 남아 있는 세션 토큰 제거
		removeCookie(DEFAULT_USER_SESSION_COOKIE_NAME)

		// 3) 내부 auth 컨텍스트 상태도 “로그아웃”으로 변경
		onChange(null)

		// 4) 로그인 화면으로 리다이렉트
		navigate('/landing')
	}
	return (
		<AuthStateContext.Provider value={[authState, onChange, handleLogout]}>
			{children}
		</AuthStateContext.Provider>
	)
}

export const useAuthStatus = () => {
	const [authStatus, onChange, handleLogout] = useContext(AuthStateContext)

	if (!authStatus) throw new Error('AuthProvider not found')

	return [authStatus, onChange, handleLogout]
}

export const SignIn = async (input) => {
	return await fetch(`${API_ENDPOINT}/auth/signin`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(input),
	})
		.then(async (response) => {
			const result = await response.json()

			if (result.success === false) throw result

			return result?.user
		})
		.catch((errors) => {
			console.log(errors)
		})
}
