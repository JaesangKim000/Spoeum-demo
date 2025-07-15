import React from 'react'
import styles from './SuggestDefaultPage.module.scss'

import { SuggestContractSelect } from './SuggestContractSelect'
const SuggestDefaultPage = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	return (
		<div className={styles.suggestDefaultPageContainer}>
			<div className={styles.title}>제안하기</div>
			<div className={styles.progressBar}></div>
			<SuggestContractSelect
				API_ENDPOINT={API_ENDPOINT}
				nextPath={'/suggest/SuggestSecondPage'}
				nextPath_no_checked_tour={'/suggest/SuggestSecondPage'}
			/>
		</div>
	)
}

// const SuggestDefaultPage = () => {
// 	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
// 	return (
// 		<div>
// 			<div>공고 작성</div>
// 			<div></div>
// 			<UserSelectionContainer
// 				API_ENDPOINT={API_ENDPOINT}
// 				nextPath={'/test/JobPostSecondPageView'}
// 				nextPath_no_checked_tour={'/'}
// 			/>
// 		</div>
// 	)
// }

export default SuggestDefaultPage
