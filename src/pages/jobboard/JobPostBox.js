import React from 'react'
import styles from './JobPostBox.module.scss'
import { getRelativeTime } from './getRelativeTime'

export const JobPostBox = ({ jobPost }) => {
	return (
		<div className={styles.jobPostBox}>
			<div className={styles.mainJobPost}>
				{jobPost.contract_type === 'long_term' ? '[장기계약] / ' : ''}{' '}
				{jobPost.post_subject} / {jobPost.Job_post_tour?.[0]?.tour?.name}
			</div>
			<div className={styles.jobPostOption}>
				<div>{jobPost.contract_type === 'long_term' ? '장기계약' : '기간계약'}</div>
				<div>주급</div>
				<div>123,200,000원 / 12,700,000원</div>
			</div>
			<div className={styles.timeCreated}>{getRelativeTime(jobPost.created_at)}</div>
		</div>
	)
}
