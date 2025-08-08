// src/components/jobpost/JobPostBox.jsx
import React from 'react'
import styles from './JobPostBox.module.scss'
import { getRelativeTime } from '../../utils/getRelativeTime' // 시간 변환 함수
import { useNavigate } from 'react-router-dom'
import { useAuthStatus } from '../../utils' // 로그인 상태 확인

export const JobPostBox = ({ jobPost }) => {
	const navigate = useNavigate()
	const [auth] = useAuthStatus()

	// 계약 타입 한글 변환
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

	// ---- 계약 정보 선택 ----
	const termContract = jobPost?.termContract // 기간계약 정보
	const isTerm =
		['year_first_half', 'year_second_half'].includes(jobPost?.contract_type) || !!termContract

	const domestic = jobPost?.domesticContract // 국내 계약
	const overseas = jobPost?.overseasContract // 해외 계약

	// 우선순위에 맞는 계약 선택
	const pickSelectedContract = () => {
		if (isTerm && termContract) return termContract // 기간계약 우선
		if (domestic && !overseas) return domestic
		if (!domestic && overseas) return overseas
		return domestic ?? overseas ?? null // 둘 다 있으면 국내 우선
	}

	// 지급 주기 표시
	const getPayPeriodLabel = (cycle) => {
		if (cycle === 'weekly') return '주급'
		if (cycle === 'perGame') return '일시불'
		return '미정'
	}

	// 국내/해외 계약 금액 포맷
	const formatPayroll = (contract) => {
		const pass = Number(contract?.weeklySalaryCutThrough || 0) // 컷 통과 시
		const fail = Number(contract?.weeklySalaryCutFail || 0) // 컷 탈락 시
		return {
			pass,
			fail,
			formattedBoth: `${pass.toLocaleString()} / ${fail.toLocaleString()} 원`,
			formattedOne: `${pass.toLocaleString()} 원`,
		}
	}

	// 계약 기간 일수 계산 (박/일)
	const dayNightsText = (startISO, endISO) => {
		if (!startISO || !endISO) return ''
		const s = new Date(startISO)
		const e = new Date(endISO)
		const diffDays = Math.max(1, Math.ceil((e - s) / (1000 * 60 * 60 * 24)) + 1)
		const nights = Math.max(0, diffDays - 1)
		return `${nights}박${diffDays}일`
	}

	// ---- 데이터 가공 ----
	const selected = pickSelectedContract()

	const payLabel = isTerm
		? getPayPeriodLabel(termContract?.payrollCycles)
		: getPayPeriodLabel(selected?.payrollCycles)

	const payroll = !isTerm ? formatPayroll(selected) : null
	const termAmount = isTerm
		? Number(termContract?.salaryAmountForPeriod || 0).toLocaleString() + ' 원'
		: null

	const tourName = jobPost?.Job_post_tour?.[0]?.tour?.name ?? '대회 미지정'
	const dayNight = dayNightsText(jobPost?.contract_started_at, jobPost?.contract_ended_at)

	// 공고 클릭 시 동작
	const onClickBox = () => {
		if (auth?.isAuthentication) {
			try {
				sessionStorage.setItem('dataForDetail', JSON.stringify(jobPost)) // 상세보기 데이터 저장
			} catch {}
			navigate('/jobpost/detail')
		} else {
			navigate('/login')
		}
	}

	// ---- 렌더링 ----
	return (
		<div className={styles.jobPostBox} onClick={onClickBox}>
			{/* 메인 정보 */}
			<div className={styles.mainJobPost}>
				{jobPost?.contract_type === 'long_term' ? '[장기계약] / ' : ''}
				{jobPost?.post_subject} / {jobPost?.post_content} / {tourName} / {dayNight}
			</div>

			{/* 옵션 정보 */}
			<div className={styles.jobPostOption}>
				<div>{getContractTypeDisplay(jobPost?.contract_type)}</div>
				<div>{payLabel}</div>
				<div>{isTerm ? termAmount : payroll?.formattedBoth}</div>
			</div>

			{/* 작성 시간 */}
			<div className={styles.timeCreated}>
				{jobPost?.created_at ? getRelativeTime(jobPost.created_at) : ''}
			</div>
		</div>
	)
}
