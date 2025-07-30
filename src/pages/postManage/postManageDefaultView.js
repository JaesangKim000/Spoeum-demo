import React from 'react'
import styles from './postManageDefaultView.module.scss'
import { useState } from 'react'

const PostManageDefaultView = () => {
	const [tab, setTab] = useState('진행중')
	return (
		<div className={styles.postManageDefaultView}>
			<span className={styles.postManageTitle}>공고 관리</span>
			<div className={styles.tabContainer}>
				<div
					className={`${styles.tabItem} ${tab === '진행중' ? styles.activeTab : ''}`}
					onClick={() => setTab('진행중')}>
					진행중
				</div>
				<div
					className={`${styles.tabItem} ${tab === '마감' ? styles.activeTab : ''}`}
					onClick={() => setTab('마감')}>
					마감
				</div>
			</div>
			<div className={styles.postManageList}></div>
		</div>
	)
}

export default PostManageDefaultView
