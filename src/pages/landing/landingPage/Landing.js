import React from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import styles from './Landing.module.scss'
import MultiCarousel from './MultiCarousel'
import { PuzzlePieceIcon } from '@heroicons/react/24/solid'
import { ShareIcon } from '@heroicons/react/24/solid'
import { ClockIcon } from '@heroicons/react/24/solid'
import { ArrowsPointingOutIcon } from '@heroicons/react/24/solid'
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/solid'
import { useRef, useState, useEffect } from 'react'
import SkewCarousel from './SkewCarousel'

const Landing = () => {
	const darkContainerTitleRef = useRef(null)
	const darkContainerRef = useRef(null)
	const [isDarkContainerTitleIsVisible, setIsDarkContainerTitleIsVisible] = useState(false)

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setIsDarkContainerTitleIsVisible(true) // ✨ 뷰포트에 들어오면 is-visible을 true로 설정
						observer.unobserve(entry.target) // 한 번만 실행되도록 관찰 중단
					}
				})
			},
			{
				threshold: 0.5, // 텍스트의 50%가 보일 때 트리거 (조절 가능)
			},
		)

		if (darkContainerRef.current) {
			observer.observe(darkContainerRef.current) // ✨ div를 관찰 대상에 추가
		}

		return () => {
			// 컴포넌트 언마운트 시 정리
			if (darkContainerRef.current) {
				observer.unobserve(darkContainerRef.current)
			}
		}
	}, []) // 한 번만 실행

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
						<div className={styles.mainAnnouncement}>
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
						<div className={styles.mainAnnouncement}>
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
						<div className={styles.mainAnnouncement}>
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
						<div className={styles.mainAnnouncement}>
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
			<div className={styles.darkContainer} ref={darkContainerRef}>
				<div
					className={`${styles.darkContainerTitle} ${isDarkContainerTitleIsVisible ? styles['isVisible'] : ''}`}
					ref={darkContainerTitleRef}>
					이제, 필드 위 최적의 파트너를 만날 시간
				</div>
				<div
					className={`${styles.darkMainContent} ${isDarkContainerTitleIsVisible ? styles['isVisible'] : ''}`}>
					<div className={styles.darkMainContentTop}>
						<div className={styles.borderRightGradient}>
							<PuzzlePieceIcon className={styles.darkContentIcon} />
							<span className={styles.whiteBoldText}>딱 맞는 대회 매칭</span>
							<span className={styles.whiteText}>
								원하는 대회와 경력에 맞춰 최적의 프로/
							</span>
							<span className={styles.whiteText}>캐디를 쉽고 빠르게 찾아드려요.</span>
						</div>
						<div className={styles.borderRightGradient}>
							<ShareIcon className={styles.darkContentIcon} />
							<span className={styles.whiteBoldText}>번거로움 없는 연결</span>
							<span className={styles.whiteText}>
								불필요한 과정 없이 공고-제안 기능으로
							</span>
							<span className={styles.whiteText}>계약을 스마트하게 처리하세요.</span>
						</div>
						<div>
							<ClockIcon className={styles.darkContentIcon} />
							<span className={styles.whiteBoldText}>시간 절약 & 효율 극대화</span>
							<span className={styles.whiteText}>
								현장의 비효울을 없애고, 단 몇분 안
							</span>
							<span className={styles.whiteText}>에 필요한 파트너를 매칭하세요.</span>
						</div>
					</div>
					<div className={styles.darkMainContentBottom}>
						<div className={styles.borderRightGradient}>
							<ArrowsPointingOutIcon className={styles.darkContentIcon} />
							<span className={styles.whiteBoldText}>폭 넓은 기회 확장</span>
							<span className={styles.whiteText}>
								더 많은 대회 참가 및 협력의 기회를
							</span>
							<span className={styles.whiteText}>발견하고 만들어가세요.</span>
						</div>
						<div>
							<ChatBubbleOvalLeftEllipsisIcon className={styles.darkContentIcon} />
							<span className={styles.whiteBoldText}>투명한 소통 환경</span>
							<span className={styles.whiteText}>명확한 공고와 제안으로</span>
							<span className={styles.whiteText}>
								신뢰 기반의 협력 관계를 구축합니다.
							</span>
						</div>
					</div>
				</div>
			</div>
			<div className={styles.reviewWrapper}>
				<img src="/images/chatImage.png" className={styles.chatImage} />
				<div className={styles.reviewDetail}>
					<span>스포이음으로 매칭에 성공한</span>
					<span>프로와 캐디의 후기를 확인하세요!</span>
				</div>
				<SkewCarousel />
			</div>
			<div className={styles.offerWrapper}>
				<img src="/images/mapImage.png" className={styles.offerImage} />
				<div className={styles.offerMain}>
					<span>최적의 파트너와 함께, 필드 위</span>
					<span>새로운 역사를 만들 준비 되셨나요?</span>
				</div>
				<button className={styles.offerButton}>
					지금 바로 매칭하러 가기
					<ChevronRightIcon className={styles.ChevronRightIcon} />
				</button>
			</div>
		</div>
	)
}

export default Landing
