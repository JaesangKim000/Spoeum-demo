import React from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import styles from './Landing.module.scss'
import MultiCarousel from './MultiCarousel'
import { PuzzlePieceIcon } from '@heroicons/react/24/solid'
import { ShareIcon } from '@heroicons/react/24/solid'
import { ClockIcon } from '@heroicons/react/24/solid'
import { ArrowsPointingOutIcon } from '@heroicons/react/24/solid'
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid'

const Landing = () => {
	return (
		<div className={styles.mainFrame}>
			<div className={styles.upScreenFirstContainer}>
				<div className={styles.mainWordBox}>
					<div className={styles.bigWord}>
						능력있는 캐디에게, 실력있는 프로에게 <br />
						먼저 제안을 보내보세요.
					</div>
					<div className={styles.smallWord}>
						경기의 완성은 믿을 수 있는 동행에서 시작됩니다. <br />
						프로와 캐디,그 만남이 곧 결과를 바꿉니다. 쉽고 간편하게 원하는 인재를
						구해보세요!
					</div>
				</div>
			</div>
			<MultiCarousel />
			<div className={styles.announcementContainer}>
				<div className={styles.announcmentHeader}>
					<div className={styles.title}>
						<img src={'/images/moneyImage.png'} className={styles.moneyImage}></img>
						단기간 고수익을 보장하는 프리미엄 공고
					</div>
					<div className={styles.next}>
						<div className={styles.nextToggle}>
							<ChevronLeftIcon className={styles.chevron} />
							<span className={styles.highLight}>1</span>
							<span className={styles.normal}>/3</span>
							<ChevronRightIcon className={styles.chevron} />
						</div>
					</div>
					<div className={styles.announcementBox}>
						<div className={styles.mainAnnouncment}>
							{
								'[장기계약] 오래 함께하실분 / 백송홀딩스-아시아드CC 부산오픈 / 8월말 / 3박4일...'
							}
						</div>
						<div className={styles.announcementOption}>
							<div>장기계약</div>
							<div>주급</div>
							<div>123,200,000원 / 12,700,000원</div>
						</div>
						<div className={styles.timeCreated}>16시간 전</div>
					</div>
					<div className={styles.announcementBox}>
						<div className={styles.mainAnnouncment}>
							{
								'오래 함께할 분 / 백송홀딩스-아시아드CC 부산오픈 / 8월말 / 3박4일 일정'
							}
						</div>
						<div className={styles.announcementOption}>
							<div>기간계약</div>
							<div>일시불제</div>
							<div>123,123,123원</div>
						</div>
						<div className={styles.timeCreated}>1일 전</div>
					</div>
					<div className={styles.announcementBox}>
						<div className={styles.mainAnnouncment}>
							{
								'[장기계약] 오래 함께하실분 / 백송홀딩스-아시아드CC 부산오픈 / 8월말 / 3박4일...'
							}
						</div>
						<div className={styles.announcementOption}>
							<div>장기계약</div>
							<div>주급</div>
							<div>123,200,000원 / 12,700,000원</div>
						</div>
						<div className={styles.timeCreated}>16시간 전</div>
					</div>
					<div className={styles.announcementBox}>
						<div className={styles.mainAnnouncment}>
							{
								'오래 함께할 분 / 백송홀딩스-아시아드CC 부산오픈 / 8월말 / 3박4일 일정'
							}
						</div>
						<div className={styles.announcementOption}>
							<div>기간계약</div>
							<div>일시불제</div>
							<div>123,123,123원</div>
						</div>
						<div className={styles.timeCreated}>1일 전</div>
					</div>
				</div>
			</div>
			<div className={styles.darkContainer}>
				<div className={styles.darkContainerTitle}>
					이제, 필드 위 최적의 파트너를 만날 시간
				</div>
				<div className={styles.darkMainContent}>
					<div className={styles.darkMainContentTop}>
						<div>
							<PuzzlePieceIcon className={styles.darkContentIcon} />
							<div className={styles.boldWhiteText}>딱 맞는 대회 매칭</div>
						</div>
						<div>
							<ShareIcon className={styles.darkContentIcon} />
						</div>
						<div>
							<ClockIcon className={styles.darkContentIcon} />
						</div>
					</div>
					<div className={styles.darkMainContentBottom}>
						<div>
							<ArrowsPointingOutIcon className={styles.darkContentIcon} />
						</div>
						<div>
							<ChatBubbleOvalLeftEllipsisIcon className={styles.darkContentIcon} />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Landing
