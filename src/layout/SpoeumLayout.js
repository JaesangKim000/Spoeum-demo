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
			<div style={{ display: 'flex', flexDirection: 'row' }}>
				{auth.isAuthentication === true && <MainSidebar />}
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						flex: 1,
					}}>
					<div className="content" style={{ width: '100%', flex: 1 }}>
						<div class="aside-content" style={{ flex: 1, alignItems: 'center' }}>
							{children}
						</div>
					</div>
					<MainFooter />
				</div>
			</div>
		</React.Fragment>
	)
}
