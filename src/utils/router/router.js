import { createContext, useContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'

import NextRouter from 'next/router'

const RouterContext = createContext()

const RouterProvider = ({ children, ...props }) => {
	const [router, setRouter] = useState(NextRouter)

	useEffect(() => {
		setRouter(props.router)
	}, [props.router])

	return <RouterContext.Provider value={router}>{children}</RouterContext.Provider>
}

const withRouterContext = (Component) => (props) => {
	const router = useContext(RouterContext)

	return <Component {...props} router={router} />
}

RouterProvider.propTypes = {
	children: PropTypes.node.isRequired,
	router: PropTypes.any.isRequired,
}

export { RouterContext, RouterProvider, withRouterContext }
