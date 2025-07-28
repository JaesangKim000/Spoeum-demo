import React from 'react'
import styles from './layout.module.scss'
import { MainHeader } from './Header/MainHeader'
import { MainSidebar } from './MainSidebar'
import { MainFooter } from './MainFooter'
import { useAuthStatus } from '../utils'
export const SpoeumLayout = ({ children, ...props }) => {
	const [auth, onChangeAuth] = useAuthStatus()

	return (
		<React.Fragment>
			<div className={styles.pageFrame}>
				<MainHeader />
				<div className={styles.exceptHeader}>
					{auth.isAuthentication === true && <MainSidebar />}
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							flex: 1,
						}}>
						<div className={styles.content} style={{ width: '100%', flex: 1 }}>
							<div
								className={styles.asideContent}
								style={{ flex: 1, alignItems: 'center' }}>
								{children}
							</div>
						</div>
						<MainFooter />
					</div>
				</div>
			</div>
		</React.Fragment>
	)
}
