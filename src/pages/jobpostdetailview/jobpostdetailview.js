// src/pages/jobpostdetailview/jobpostdetailview.js
import React, { useEffect, useState } from 'react'
import styles from './jobpostdetailview.module.scss'
import { useNavigate } from 'react-router-dom'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline' // 즐겨찾기(빈)
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid' // 즐겨찾기(채움)
import { ArrowLeftIcon } from '@heroicons/react/24/solid' // 뒤로가기
import { getRelativeTime } from '../../utils/getRelativeTime' // 작성 시간 변환
import axios from 'axios'

export const JobPostDetailView = () => {
	const navigate = useNavigate()
	const [region, setRegion] = useState('domestic') // 국내/해외 탭
	const [starred, setStarred] = useState(false) // 즐겨찾기 상태
	const [jobPost, setJobPost] = useState(null) // 공고 데이터
	const [authorUser, setAuthorUser] = useState(null) // 사용자 상세 정보
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT // API 주소
	const userId = jobPost?.user_id // 상세 공고의 작성자 ID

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

	// 계약 정보 변수
	const termContract = jobPost?.termContract
	const isTerm =
		['year_first_half', 'year_second_half'].includes(jobPost?.contract_type) || !!termContract

	const domesticContract = jobPost?.domesticContract
	const overseasContract = jobPost?.overseasContract

	const hasDomestic = !!domesticContract
	const hasOverseas = !!overseasContract

	// 표시할 계약 정보 선택
	const selectedContract = (() => {
		if (isTerm && termContract) return termContract
		if (hasDomestic && !hasOverseas) return domesticContract
		if (!hasDomestic && hasOverseas) return overseasContract
		return region === 'domestic' ? domesticContract : overseasContract
	})()

	// 공통 표시 함수
	const getPayPeriodLabel = (cycle) => {
		if (cycle === 'weekly') return '주급'
		if (cycle === 'perGame') return '일시불'
		return '미정'
	}

	const formatPayroll = (contract) => ({
		cutPass: Number(contract?.weeklySalaryCutThrough || 0),
		cutFail: Number(contract?.weeklySalaryCutFail || 0),
		formatted: `${Number(contract?.weeklySalaryCutThrough || 0).toLocaleString()} / ${Number(contract?.weeklySalaryCutFail || 0).toLocaleString()} 원`,
	})

	const formatDate = (iso) => {
		if (!iso) return '-'
		const date = new Date(iso)
		const year = String(date.getFullYear()).slice(2)
		const month = String(date.getMonth() + 1).padStart(2, '0')
		const day = String(date.getDate()).padStart(2, '0')
		return `${year}-${month}-${day}`
	}

	// 인센티브 문구 변환
	const getIncentiveParagraphs = (incentives) => {
		if (!incentives || incentives.length === 0) return []
		return incentives
			.sort((a, b) => a.startRank - b.startRank)
			.map(({ startRank, endRank, percentage }, i) => {
				let label = ''
				if (startRank === 1 && endRank === 1) label = '우승'
				else if (endRank === 0) label = `${startRank} ~ cut`
				else if (startRank === endRank) label = `${startRank}`
				else label = `${startRank} ~ ${endRank}`
				return (
					<p key={i}>
						{label} : {percentage}%
					</p>
				)
			})
	}

	// 가공 데이터
	const domesticPayPeriod = getPayPeriodLabel(domesticContract?.payrollCycles)
	const overseasPayPeriod = getPayPeriodLabel(overseasContract?.payrollCycles)
	const selectedPayPeriod = getPayPeriodLabel(selectedContract?.payrollCycles)

	const domesticPayroll = formatPayroll(domesticContract)
	const overseasPayroll = formatPayroll(overseasContract)
	const selectedPayroll = formatPayroll(selectedContract)

	const { cutPass, cutFail } = selectedPayroll

	const salaryTaxLabel = selectedContract?.isSalaryTaxIncluded ? '세후' : '세전'
	const incentiveTaxLabel = selectedContract?.prizeType === 'displayed' ? '세전' : '세후'

	// 세션에서 데이터 불러오기
	useEffect(() => {
		const jobPostString = sessionStorage.getItem('dataForDetail')
		if (jobPostString) {
			try {
				const data = JSON.parse(jobPostString)
				setJobPost(data)
			} catch (e) {
				console.error('JSON 파싱 에러:', e)
			}
		}
	}, [])
	console.log('채용공고:', jobPost)

	// 모든 플레이어 맵 받아와서 authorUser 설정
	useEffect(() => {
		if (!userId) return

		const fetchPlayers = async () => {
			try {
				const { data } = await axios.get(`${API_ENDPOINT}/users/player`)
				// 배열에서 id가 userId인 객체 찾기
				const user = data.find((u) => u.id === userId)
				setAuthorUser(user || null)
			} catch (e) {
				console.error('플레이어 정보 로딩 실패:', e)
				setAuthorUser(null)
			}
		}
		fetchPlayers()
	}, [jobPost?.user_id])
	console.log('작성자:', authorUser)

	// 지역 탭 초기 설정
	useEffect(() => {
		if (hasDomestic && !hasOverseas) setRegion('domestic')
		else if (!hasDomestic && hasOverseas) setRegion('international')
	}, [hasDomestic, hasOverseas])

	if (!jobPost) return

	return (
		<div className={styles.container}>
			{/* 뒤로가기 버튼 */}
			<button className={styles.backButton} onClick={() => navigate(-1)}>
				<ArrowLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
				<span className={styles.backText}>뒤로</span>
			</button>

			{/* 작성자 정보 */}
			<div className={styles.authorHeader}>
				<div className={styles.avatarCircle}>
					<img
						src="/images/Onboard-default-image.png"
						alt="선수 프로필"
						className={styles.authorAvatar}
					/>
				</div>
				<span className={styles.authorName}>{jobPost.user.name} 선수</span>
				<div className={styles.metaRight}>
					<span className={styles.timeAgo}>{getRelativeTime(jobPost.created_at)}</span>
					{starred ? (
						<StarIconSolid
							style={{
								width: '18px',
								height: '18px',
								color: '#085e4b',
								cursor: 'pointer',
							}}
							onClick={() => setStarred(false)}
						/>
					) : (
						<StarIconOutline
							style={{
								width: '18px',
								height: '18px',
								color: '#A0A0A0',
								cursor: 'pointer',
							}}
							onClick={() => setStarred(true)}
						/>
					)}
				</div>
			</div>

			<div className={styles.headerDivider} />

			{/* 제목 */}
			<div className={styles.titleBox}>
				{jobPost.contract_type === 'long_term' &&
					`[${getContractTypeDisplay(jobPost.contract_type)}] `}
				{jobPost.post_subject}
			</div>

			{/* 태그 */}
			<div className={styles.tagWrapper}>
				<div className={`${styles.tagBox} ${styles.primary}`}>
					{getContractTypeDisplay(jobPost.contract_type)}
				</div>
				<div className={`${styles.tagBox} ${styles.secondary}`}>
					{isTerm
						? getPayPeriodLabel(termContract?.payrollCycles)
						: domesticContract
							? domesticPayPeriod
							: overseasPayPeriod}
				</div>
				<div className={`${styles.tagBox} ${styles.price}`}>
					{isTerm
						? `${Number(termContract?.salaryAmountForPeriod || 0).toLocaleString()} 원`
						: domesticContract
							? domesticPayroll.formatted
							: overseasPayroll.formatted}
				</div>
			</div>

			{/* 금액 박스 */}
			<div className={styles.infoWrapper}>
				{isTerm ? (
					<div className={styles.infoBoxTerm}>
						<div className={styles.statusBadgeTerm}>기간급여액</div>
						<div className={styles.amountTerm}>
							{Number(termContract?.salaryAmountForPeriod || 0).toLocaleString()} 원
						</div>
					</div>
				) : (
					<>
						<div className={styles.infoBox}>
							<div className={styles.statusBadge}>컷통과</div>
							<div className={styles.amount}>{cutPass.toLocaleString()}</div>
							<div className={styles.unit}>원</div>
						</div>
						<div className={styles.infoBox}>
							<div className={styles.statusBadgeRight}>컷탈락</div>
							<div className={styles.amount}>{cutFail.toLocaleString()}</div>
							<div className={styles.unit}>원</div>
						</div>
					</>
				)}
			</div>

			<div className={styles.divider} />

			{/* 버튼 */}
			<div className={styles.buttonWrapper}>
				<button className={styles.primaryButton}>바로 제안하기</button>
				<button
					className={styles.secondaryButton}
					onClick={() => {
						sessionStorage.setItem('dataForReNegotiation', JSON.stringify(jobPost))
						navigate('/test/ReNegotiationView')
					}}>
					조건 재협상하기
				</button>
			</div>

			{/* 공고 소개 */}
			<div className={styles.sectionTitleBox}>공고소개</div>
			<div className={styles.textContent}>{jobPost.post_content}</div>

			{/* 기본 계약 정보 */}
			<div className={styles.sectionTitleBox}>기본 계약정보</div>
			<div className={styles.contractInfo}>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>투어종류</div>
					<div className={styles.infoValue}>{jobPost.Job_post_tour?.[0].tour.type}</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>계약유형</div>
					<div className={styles.infoValue}>
						{getContractTypeDisplay(jobPost.contract_type)}
					</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>계약기간</div>
					<div className={styles.infoValue}>
						{jobPost.contract_started_at.slice(0, 10)} ~{' '}
						{jobPost.contract_ended_at.slice(0, 10)}
					</div>
				</div>
			</div>

			{/* 대회 목록 */}
			<div className={styles.infoRow}>
				<div className={styles.infoLabel}>대회 목록</div>
				<div className={styles.infoValueList}>
					<div className={styles.customList}>
						{jobPost.Job_post_tour?.map((item, index) => {
							const tour = item.tour
							const name = tour?.name ?? '이름 없음'
							const start = formatDate(tour?.started_at)
							const end = formatDate(tour?.ended_at)
							return (
								<p key={tour?.id ?? index}>
									({index + 1}) {name}
									<br />
									<span className={styles.itemDate}>
										{start} ~ {end}
									</span>
								</p>
							)
						})}
					</div>
				</div>
			</div>

			<div className={styles.infoRow}>
				<div className={styles.infoLabel}>해외 대회 포함 여부</div>
				<div className={styles.infoValue}>
					{jobPost.region === 'DOMESTIC' ? '해외대회 미포함' : '해외대회 포함'}
				</div>
			</div>

			{/* 상세 계약정보 */}
			<div className={styles.sectionTitleBox}>상세 계약정보</div>
			<div className={styles.regionWrapper}>
				{hasDomestic && hasOverseas ? (
					<>
						<button
							className={`${styles.regionButton} ${region === 'domestic' ? styles.active : styles.inactive}`}
							onClick={() => setRegion('domestic')}>
							국내
						</button>
						<button
							className={`${styles.regionButton} ${region === 'international' ? styles.active : styles.inactive}`}
							onClick={() => setRegion('international')}>
							해외
						</button>
					</>
				) : hasDomestic ? (
					<button className={`${styles.regionButton} ${styles.active}`}>국내</button>
				) : hasOverseas ? (
					<button className={`${styles.regionButton} ${styles.active}`}>해외</button>
				) : null}
			</div>

			<div className={styles.contractInfo}>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>세금포함 여부</div>
					<div className={styles.infoValue}>{salaryTaxLabel}</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>임금 지급 주기</div>
					<div className={styles.infoValue}>{selectedPayPeriod}</div>
				</div>
				{isTerm ? (
					<div className={styles.infoRow}>
						<div className={styles.infoLabel}>지급 금액</div>
						<div className={styles.infoValue}>
							{Number(termContract?.salaryAmountForPeriod || 0).toLocaleString()} 원
						</div>
					</div>
				) : (
					<>
						<div className={styles.infoRow}>
							<div className={styles.infoLabel}>컷통과</div>
							<div className={styles.infoValue}>
								{selectedPayroll.cutPass.toLocaleString()} 원
							</div>
						</div>
						<div className={styles.infoRow}>
							<div className={styles.infoLabel}>컷탈락</div>
							<div className={styles.infoValue}>
								{selectedPayroll.cutFail.toLocaleString()} 원
							</div>
						</div>
					</>
				)}
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>인센티브 방식</div>
					<div className={styles.infoValue}>{incentiveTaxLabel}</div>
				</div>
				<div className={styles.infoRow}>
					<div className={`${styles.infoValue} ${styles.incentiveText}`}>
						{getIncentiveParagraphs(selectedContract?.incentives)}
					</div>
				</div>
				{region === 'domestic' && domesticContract && (
					<div className={styles.infoRow}>
						<div className={styles.infoLabel}>제주 대회 출전시 지원금</div>
						<div className={styles.infoValue}>
							{domesticContract.jejuTournamentParticipation
								? `${Number(domesticContract.expenseReimbursementJeju || 0).toLocaleString()} 원`
								: '미지원'}
						</div>
					</div>
				)}
				{region === 'international' && overseasContract && (
					<div className={styles.infoRow}>
						<div className={styles.infoLabel}>해외 대회 지원</div>
						<div className={styles.infoValue}>
							{`${Number(overseasContract.expenseReimbursement || 0)}%`}
						</div>
					</div>
				)}
				{selectedContract && (
					<div className={styles.infoRow}>
						<div className={styles.infoLabel}>스폰서 모자 착용 여부</div>
						<div className={styles.infoValue}>
							{selectedContract.wearSponsoredHat ? '착용' : '미착용'}
						</div>
					</div>
				)}
			</div>

			{/* 작성자 정보 */}
			<div className={styles.sectionTitleBox}>작성자 정보</div>
			<div className={styles.authorInfo}>
				{authorUser?.name}
				{authorUser?.user_tour_pro?.tour_type && ` / ${authorUser.user_tour_pro.tour_type}`}
				{authorUser?.user_tour_pro?.agency_name &&
					` / ${authorUser.user_tour_pro.agency_name}`}
				{authorUser?.user_tour_pro?.main_sponsor &&
					` / ${authorUser.user_tour_pro.main_sponsor}`}
			</div>
		</div>
	)
}
