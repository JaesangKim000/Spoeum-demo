import React, { useState } from 'react'
import { UserSelectionContainer } from '../../components/contract/UserSelectionContainer'
import { AdvancedNavigationGuard } from '../../components/AdvancedNavigationGuard'

export const JobPostFirstPageView = ({ API_ENDPOINT, ...props }) => {
	return (
		<AdvancedNavigationGuard warningMessage="이 페이지를 떠나시면 중요한 작업 내용이 손실될 수 있습니다. 정말 떠나시겠습니까?">
			<div className="Job-Post-First-Page-Container">
				<div className="title">공고 작성</div>
				<div className="progress-bar"></div>
				<UserSelectionContainer
					API_ENDPOINT={API_ENDPOINT}
					nextPath={'/test/JobPostSecondPageView'}
					nextPath_no_checked_tour={'/'}
				/>
			</div>
		</AdvancedNavigationGuard>
	)
}
