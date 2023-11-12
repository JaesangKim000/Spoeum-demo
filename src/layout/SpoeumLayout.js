import React from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

export const SpoeumLayout = ({ children, ...props }) => {
	return (
		<React.Fragment>
			<Header />
			{children}
			<Footer />
		</React.Fragment>
	)
}
