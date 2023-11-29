import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStatus } from './auth'

export const RequireAuth = ({ children, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const location = useLocation()

	if (!auth.isAuthentication) {
		return <Navigate to="/login" state={{ from: location }} />
	}

	return children
}
