import React from 'react'
import styles from './JobPostBox.module.scss'
import { getRelativeTime } from '../../utils/getRelativeTime'
import { useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../utils'

export const JobPostBox = ({ jobPost }) => {
	const navigate = useNavigate()
	const [auth] = useAuthStatus()

	const getContractTypeDisplay = (type) => {
		switch (type) {
			case 'long_term':
				return '장기계약'
			case 'single':
				return '단기계약'
			case 'year_first_half':
			case 'year_second_half':
				return '기간계약'
			default:
				return '기타'
		}
	}

	const pickSelectedContract = () => {
		const domestic = jobPost?.domesticContract
		const overseas = jobPost?.overseasContract
		if (domestic && !overseas) return domestic
		if (!domestic && overseas) return overseas
		// 둘 다 있으면 우선 국내
		return domestic ?? overseas ?? null
	}

	const getPayPeriodLabel = (cycle) => {
		if (cycle === 'weekly') return '주급'
		if (cycle === 'perGame') return '일시불'
		return '미정'
	}

	const formatPayroll = (contract) => {
		const pass = Number(contract?.weeklySalaryCutThrough || 0)
		const fail = Number(contract?.weeklySalaryCutFail || 0)
		return {
			pass,
			fail,
			formattedBoth: `${pass.toLocaleString()} / ${fail.toLocaleString()}원`,
			formattedOne: `${pass.toLocaleString()}원`,
		}
	}

	const dayNightsText = (startISO, endISO) => {
		if (!startISO || !endISO) return ''
		const s = new Date(startISO)
		const e = new Date(endISO)
		const diffDays = Math.max(1, Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1) // 포함 계산
		const nights = Math.max(0, diffDays - 1)
		return `${nights}박${diffDays}일`
	}
	// --- 여기까지 로컬 유틸 ---

	const selected = pickSelectedContract()
	const payLabel = getPayPeriodLabel(selected?.payrollCycles)
	const payroll = formatPayroll(selected)

	const tourName = jobPost?.Job_post_tour?.[0]?.tour?.name ?? '대회 미지정'
	const dayNight = dayNightsText(jobPost.contract_started_at, jobPost.contract_ended_at)

	const onClickBox = () => {
		if (auth?.isAuthentication) {
			try {
				sessionStorage.setItem('dataForDetail', JSON.stringify(jobPost))
			} catch {}
			navigate('/jobpost/detail')
		} else {
			navigate('/login')
		}
	}

	return (
		<div className={styles.jobPostBox} onClick={onClickBox}>
			<div className={styles.mainJobPost}>
				{jobPost.contract_type === 'long_term' ? '[장기계약] / ' : ''}
				{jobPost.post_subject} / {jobPost.post_content} / {tourName} / {dayNight}
			</div>

			<div className={styles.jobPostOption}>
				<div>{getContractTypeDisplay(jobPost.contract_type)}</div>
				<div>{payLabel}</div>
				<div>{payLabel === '주급' ? payroll.formattedBoth : payroll.formattedOne}</div>
			</div>

			<div className={styles.timeCreated}>{getRelativeTime(jobPost.created_at)}</div>
		</div>
	)
}
