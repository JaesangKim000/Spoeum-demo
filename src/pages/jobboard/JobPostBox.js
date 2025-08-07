import React from 'react'
import styles from './JobPostBox.module.scss'
import { getRelativeTime, getDayDiff } from './getRelativeTime'
import { useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../utils'

export const JobPostBox = ({ jobPost }) => {
	const navigate = useNavigate()
	const [auth] = useAuthStatus()
	const SalaryType = jobPost.termContract ? 'term' : 'weekly'
	const DayDiff = getDayDiff(jobPost.contract_started_at, jobPost.contract_ended_at)
	return (
		<div
			className={styles.jobPostBox}
			onClick={() => {
				if (auth.isAuthentication) {
					sessionStorage.setItem('dataForDetail', JSON.stringify(jobPost))
					navigate('/notice')
				} else {
					navigate('/login')
				}
			}}>
			<div className={styles.mainJobPost}>
				{jobPost.contract_type === 'long_term' ? '[장기계약] / ' : ''}{' '}
				{jobPost.post_subject} / {jobPost.post_content} /{' '}
				{jobPost.Job_post_tour?.[0]?.tour?.name} / {`${DayDiff - 1}박${DayDiff}일`}
			</div>
			<div className={styles.jobPostOption}>
				<div>{jobPost.contract_type === 'long_term' ? '장기계약' : '기간계약'}</div>
				<div>{SalaryType === 'weekly' ? '주급' : '일시불'}</div>
				<div>
					{' '}
					{SalaryType === 'weekly'
						? jobPost.domesticContract.weeklySalaryCutThrough
						: jobPost.termContract.salaryAmountForPeriod}
					원
					{SalaryType === 'weekly'
						? ' / ' + jobPost.domesticContract.weeklySalaryCutFail + '원'
						: ''}
				</div>
			</div>
			<div className={styles.timeCreated}>{getRelativeTime(jobPost.created_at)}</div>
		</div>
	)
}
