import React from 'react'
import styles from './OfferDefaultPage.module.scss'

import { OfferContractSelect } from './OfferContractSelect'
const SuggestDefaultPage = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	return (
		<div className={styles.suggestDefaultPageContainer}>
			<div className={styles.title}>제안하기</div>
			<div className={styles.progressBar}></div>
			<OfferContractSelect
				API_ENDPOINT={API_ENDPOINT}
				nextPath={'/offer/OfferSecondPage'}
				nextPath_no_checked_tour={'/offer/OfferSecondPage'}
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
