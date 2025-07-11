import React from 'react'
import { MainHeader } from './MainHeader'
import { MainSidebar } from './MainSidebar'
import { MainFooter } from './MainFooter'
import { useAuthStatus } from '../utils'
export const SpoeumLayout = ({ children, ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	return (
		<React.Fragment>
			<MainHeader />
			<div className="content">
				{auth.isAuthentication === true && <MainSidebar />}
				<div class="aside-content">
					{children}
					<MainFooter />
				</div>
			</div>
		</React.Fragment>
	)
}
