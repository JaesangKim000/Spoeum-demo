import React from 'react'
import { MainHeader } from './MainHeader'
import { MainSidebar } from './MainSidebar'
import { MainFooter } from './MainFooter'

export const SpoeumLayout = ({ API_ENDPOINT, children, ...props }) => {
	return (
		<React.Fragment>
			<MainHeader API_ENDPOINT={API_ENDPOINT} />
			<MainSidebar API_ENDPOINT={API_ENDPOINT} />
			{children}
			<MainFooter />
		</React.Fragment>
	)
}
