// src/pages/jobpostdetailview/jobpostdetailview.js
import React, { useEffect, useState } from 'react'
import styles from './jobpostdetailview.module.scss'
import { useNavigate } from 'react-router-dom'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { getRelativeTime } from '../../utils/getRelativeTime'

export const JobPostDetailView = () => {
	const navigate = useNavigate()
	const [region, setRegion] = useState('domestic')
	const [starred, setStarred] = useState(false)
	const [jobPost, setJobPost] = useState(null)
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
	const ContractType = jobPost?.contract_type ? 'long_term' : ''
	const SalaryType = jobPost?.termContract ? 'term' : 'weekly'
	console.log(jobPost)
	if (!jobPost) return

	return (
		<div className={styles.container}>
			<button className={styles.backButton} onClick={() => navigate(-1)}>
				<ArrowLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
				<span className={styles.backText}>뒤로</span>
			</button>
			{/* 작성자 대표 이미지 + 이름 */}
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
						// 클릭 후: 채워진 별 (메인 그린)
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
						// 클릭 전: outline 별 (회색)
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
			{/* authorHeader 아래 구분선 */}
			<div className={styles.headerDivider} />

			<div className={styles.titleBox}>
				{ContractType === 'long_term' && '[장기계약] '}
				{jobPost.post_subject}
			</div>

			<div className={styles.tagWrapper}>
				<div className={`${styles.tagBox} ${styles.primary}`}>
					{ContractType === 'long_term' ? '장기계약' : '기간계약'}
				</div>
				<div className={`${styles.tagBox} ${styles.secondary}`}>
					{SalaryType === 'weekly' ? '주급' : '일시불'}
				</div>
				<div className={`${styles.tagBox} ${styles.price}`}>
					{' '}
					{SalaryType === 'weekly'
						? Number(jobPost.domesticContract.weeklySalaryCutThrough).toLocaleString()
						: Number(jobPost.termContract.salaryAmountForPeriod).toLocaleString()}
					원
					{SalaryType === 'weekly'
						? ' / ' +
							Number(jobPost.domesticContract.weeklySalaryCutFail).toLocaleString() +
							'원'
						: ''}
				</div>
			</div>
			<div className={styles.infoWrapper}>
				<div className={styles.infoBox}>
					{/* 왼쪽 상단 컬러 박스 */}
					<div className={styles.statusBadge}>컷통과</div>
					{/* 왼쪽 하단 숫자 */}
					<div className={styles.amount}>
						{Number(jobPost.domesticContract.weeklySalaryCutThrough).toLocaleString()}
					</div>
					{/* 오른쪽 하단 단위 */}
					<div className={styles.unit}>원</div>
				</div>
				<div className={styles.infoBox}>
					<div className={styles.statusBadgeRight}>컷탈락</div>
					<div className={styles.amount}>
						{Number(jobPost.domesticContract.weeklySalaryCutFail).toLocaleString()}
					</div>
					<div className={styles.unit}>원</div>
				</div>
			</div>
			{/* 두 박스 아래 구분선 */}
			<div className={styles.divider} />
			{/* 버튼 그룹 */}
			<div className={styles.buttonWrapper}>
				<button className={styles.primaryButton}>바로 제안하기</button>
				<button className={styles.secondaryButton}>조건 재협상하기</button>
			</div>
			{/* 공고소개 섹션 타이틀 박스 */}
			<div className={styles.sectionTitleBox}>공고소개</div>
			<div className={styles.textContent}>{jobPost.post_content}</div>
			{/* 기본 계약정보 섹션 타이틀 박스 */}
			<div className={styles.sectionTitleBox}>기본 계약정보</div>
			{/* 계약 정보 리스트 */}
			<div className={styles.contractInfo}>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>투어종류</div>
					<div className={styles.infoValue}>KPGA</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>계약유형</div>
					<div className={styles.infoValue}>
						{ContractType === 'long_term' ? '장기계약' : '기간계약'}
					</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>계약기간</div>
					<div className={styles.infoValue}>
						{jobPost.contract_started_at.slice(0, 10) +
							' ~ ' +
							jobPost.contract_ended_at.slice(0, 10)}
					</div>
				</div>
			</div>
			{/* 대회 목록 행 */}
			<div className={styles.infoRow}>
				<div className={styles.infoLabel}>대회 목록</div>
				<div className={styles.infoValueList}>
					<div className={styles.customList}>
						<p>
							(1) 더 시그니처 챔피언십인데 엄청 긴 이름의 대회일때
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>

						<p>
							(2) 포레스트 브릿지 오픈
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>

						<p>
							(3) 다이아몬드 스카이 클래식
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>

						<p>
							(4) 골든 레이크 인비테이셔널
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>

						<p>
							(5) 더 프리미어스 챔피언스 서밋 오브 코리아
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>

						<p>
							(6) 아시아-태평양 골프 챌린지 앤 이니시에이티브
							<br />
							<span className={styles.itemDate}>25-06-30 ~ 25-07-03</span>
						</p>
					</div>
				</div>
			</div>
			<div className={styles.infoRow}>
				<div className={styles.infoLabel}>해외 대회 포함 여부</div>
				<div className={styles.infoValue}>
					{jobPost.overseasContract ? '해외대회 포함' : '해외대회 미포함'}
				</div>
			</div>
			{/* 상세 계약정보 */}
			<div className={styles.sectionTitleBox}>상세 계약정보</div>
			{/* 국내/해외 선택 버튼 */}
			<div className={styles.regionWrapper}>
				<button
					className={`${styles.regionButton} ${
						region === 'domestic' ? styles.active : styles.inactive
					}`}
					onClick={() => setRegion('domestic')}>
					국내
				</button>
				<button
					className={`${styles.regionButton} ${
						region === 'international' ? styles.active : styles.inactive
					}`}
					onClick={() => setRegion('international')}>
					해외
				</button>
			</div>
			<div className={styles.contractInfo}>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>세금포함 여부</div>
					<div className={styles.infoValue}>세전</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>임금 지급 주기</div>
					<div className={styles.infoValue}>주급</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>컷통과</div>
					<div className={styles.infoValue}>123,123,123,123 원</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>컷탈락</div>
					<div className={styles.infoValue}>123,123,123,123 원</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>인센티브 방식</div>
					<div className={styles.infoValue}>세전</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>인센티브 방식</div>
					<div className={styles.infoValue}>세전</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>인센티브 금액</div>
					<div className={`${styles.infoValue} ${styles.incentiveText}`}>
						우승 : 5%
						<br />
						2 ~ 5 : 3%
						<br />
						6 ~ 10 : 2%
						<br />
						10 ~ cut : 1%
					</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>제주 대회 출전시 지원금</div>
					<div className={styles.infoValue}>123,123,123,123 원</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>스폰서 모자 착용 여부</div>
					<div className={styles.infoValue}>미착용</div>
				</div>
			</div>
			{/* 작성자 정보 */}
			<div className={styles.sectionTitleBox}>작성자 정보</div>
			{/* 작성자 상세 텍스트 */}
			<div className={styles.authorInfo}>김스포 / KLPGA / 스포이음 소속 / 신한금융그룹</div>
		</div>
	)
}
