import React from 'react'
import { MainHeader } from './MainHeader'
import { MainSidebar } from './MainSidebar'
import { MainFooter } from './MainFooter'
import { useAuthStatus } from '../utils'
export const SpoeumLayout = ({ API_ENDPOINT, children, ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	return (
		<React.Fragment>
			<MainHeader API_ENDPOINT={API_ENDPOINT} />
			<div className="content">
				{auth.isAuthentication === false && <MainSidebar />}
				<div class="aside-content">
					{children}
					<MainFooter />
				</div>
			</div>
		</React.Fragment>
	)
}
