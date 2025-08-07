// src/pages/jobpostdetailview/jobpostdetailview.js
import React, { useState } from 'react'
import styles from './jobpostdetailview.module.scss'
import { useNavigate } from 'react-router-dom'

export const JobPostDetailView = () => {
	const navigate = useNavigate()
	const [region, setRegion] = useState('domestic')
	const [starred, setStarred] = useState(false)
	return (
		<div className={styles.container}>
			<button className={styles.backButton} onClick={() => navigate(-1)}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
					className={styles.backIcon}>
					<path
						fillRule="evenodd"
						clipRule="evenodd"
						d="M11.03 3.97a.75.75 0 0 1 0 1.06l-6.22 6.22H21a.75.75 0 0 1 0 1.5H4.81l6.22 6.22a.75.75 0 1 1-1.06 1.06l-7.5-7.5a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 0 1 1.06 0Z"
					/>
				</svg>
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
				<span className={styles.authorName}>김스포 선수</span>
				<div className={styles.metaRight}>
					<span className={styles.timeAgo}>16시간 전</span>
					{starred ? (
						// 클릭 후: 채워진 별 (메인 그린)
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							fill="#085E4B"
							className={styles.starIcon}
							onClick={() => setStarred(false)}>
							<path
								fillRule="evenodd"
								d="M10.788 3.21c.448-1.077 1.976-1.077 
           2.424 0l2.082 5.006 5.404.434c1.164.093 
           1.636 1.545.749 2.305l-4.117 3.527 
           1.257 5.273c.271 1.136-.964 2.033-1.96 
           1.425L12 18.354 7.373 21.18c-.996.608-2.231
           -.29-1.96-1.425l1.257-5.273-4.117-3.527c
           -.887-.76-.415-2.212.749-2.305l5.404-.434 
           2.082-5.005Z"
								clipRule="evenodd"
							/>
						</svg>
					) : (
						// 클릭 전: outline 별 (회색)
						<svg
							xmlns="http://www.w3.org/2000/svg"
							fill="none"
							viewBox="0 0 24 24"
							stroke="#A0A0A0"
							strokeWidth={1.5}
							className={styles.starIcon}
							onClick={() => setStarred(true)}>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								d="M11.48 3.499a.562.562 0 0 1 1.04 
           0l2.125 5.111a.563.563 0 0 0 
           .475.345l5.518.442c.499.04.701.663.321.988l
           -4.204 3.602a.563.563 0 0 0-.182.557l1.285 
           5.385a.562.562 0 0 1-.84.61l-4.725-2.885a
           .562.562 0 0 0-.586 0L6.982 20.54a.562.562 
           0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0
           -.182-.557l-4.204-3.602a.562.562 0 0 1 
           .321-.988l5.518-.442a.563.563 0 0 0 
           .475-.345L11.48 3.5Z"
							/>
						</svg>
					)}
				</div>
			</div>
			{/* authorHeader 아래 구분선 */}
			<div className={styles.headerDivider} />

			<div className={styles.titleBox}>
				[장기계약] 백송홀딩스 부산오픈 3경기 이상 동행인데 제목이 길어졌을 경우를 대비한 2줄
				화면 보여줌
			</div>

			<div className={styles.tagWrapper}>
				<div className={`${styles.tagBox} ${styles.primary}`}>장기계약</div>
				<div className={`${styles.tagBox} ${styles.secondary}`}>주급</div>
				<div className={`${styles.tagBox} ${styles.price}`}>
					123,123,123원 /. 23,123,123원
				</div>
			</div>
			<div className={styles.infoWrapper}>
				<div className={styles.infoBox}>
					{/* 왼쪽 상단 컬러 박스 */}
					<div className={styles.statusBadge}>컷통과</div>
					{/* 왼쪽 하단 숫자 */}
					<div className={styles.amount}>123,123,123</div>
					{/* 오른쪽 하단 단위 */}
					<div className={styles.unit}>원</div>
				</div>
				<div className={styles.infoBox}>
					<div className={styles.statusBadgeRight}>컷탈락</div>
					<div className={styles.amount}>123,123,123</div>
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
			<div className={styles.textContent}>
				<p>
					안녕하세요, KPGA 투어프로 [프로 이름]입니다. 다가오는 5월, 아름다운 춘천에서
					개최되는&nbsp; KPGA 춘천오픈에서 저와 함께 빛나는 순간을 만들어갈 열정적인 단기
					캐디를 모십니다.
				</p>
				<br />
				<p>
					이번 대회는 [정확한 대회 기간, 예: 5월 15일부터 18일까지]&nbsp; [대회 골프장
					이름, 예: 라비에벨 올드코스]에서 진행됩니다. 프로 투어의 생생한 현장에서&nbsp;
					저의 플레이를 가장 가까이에서 도우며, 함께 좋은 성과를 만들어갈 분을 찾고
					있습니다.
				</p>
				<br />

				<p>[주요 업무]</p>
				<ul>
					<li>경기 중 클럽 관리, 거리 측정 등 프로 선수의 원활한 플레이 지원</li>
					<li>코스 상황 및 전략에 대한 의견 공유 및 선수와의 긴밀한 소통</li>
					<li>경기 규정 준수 및 에티켓 유지</li>
				</ul>

				<p>[이런 분을 환영해요!]</p>
				<ul>
					<li>골프 경기에 대한 기본적인 이해와 관심이 있는 분</li>
					<li>책임감이 강하고 성실한 태도를 가지신 분</li>
					<li>긍정적인 에너지로 선수와 시너지를 낼 수 있는 분</li>
					<li>
						(선택 사항: 캐디 경력자 우대하지만, 열정 있는 초보자도 지원 가능합니다!)
					</li>
				</ul>

				<p>[이런 분을 환영해요!]</p>
				<p>
					저와 함께 필드 위에서 최고의 순간을 만들어갈 캐디님의 많은 관심과 지원 바랍니다.
					궁금한 점은 언제든지 편하게 문의해주세요!
				</p>
			</div>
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
					<div className={styles.infoValue}>장기계약</div>
				</div>
				<div className={styles.infoRow}>
					<div className={styles.infoLabel}>계약기간</div>
					<div className={styles.infoValue}>2025-06-30 ~ 2025-09-30</div>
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
				<div className={styles.infoValue}>해외대회 미포함</div>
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
