import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import styles from './MultiCarousel.module.scss'
import React from 'react'
import { useState, useEffect, useRef, useCallback } from 'react'
import { StarIcon } from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/24/solid'

const MultiCarousel = () => {
	const [profileCardWidth, setProfileCardWidth] = useState(0)
	const firstProfileCardRef = useRef(null)

	// useEffect(() => {
	// 	const measureWidth = () => {
	// 		if (firstProfileCardRef.current) {
	// 			// getBoundingClientRect()로 요소의 정확한 크기(border, padding 포함)를 가져옵니다.
	// 			const width = firstProfileCardRef.current.getBoundingClientRect().width

	// 			setProfileCardWidth(width)
	// 		}
	// 	}

	// 	// 초기 로드 시 너비 측정
	// 	measureWidth()
	// 	console.log(profileCardWidth)
	// 	// ResizeObserver를 사용하여 성능 최적화된 리사이즈 감지
	// 	// (브라우저 지원 여부 확인 필요, 구 버전 IE 등은 지원X)
	// 	const resizeObserver = new ResizeObserver((entries) => {
	// 		// entries[0].contentRect.width는 감지된 요소의 content-box 너비입니다.
	// 		// getBoundingClientRect().width는 border-box 너비이므로 더 적합합니다.
	// 		measureWidth()
	// 		console.log(profileCardWidth)
	// 	})

	// 	if (firstProfileCardRef.current) {
	// 		resizeObserver.observe(firstProfileCardRef.current)
	// 	}

	// 	// 컴포넌트 언마운트 시 옵저버 해제
	// 	return () => {
	// 		if (firstProfileCardRef.current) {
	// 			resizeObserver.unobserve(firstProfileCardRef.current)
	// 		}
	// 	}
	// }, [profileCardWidth]) // 빈 배열: 마운트 시 한 번, 언마운트 시 클린업

	const measureProfileCardWidth = useCallback(() => {
		if (firstProfileCardRef.current) {
			const width = firstProfileCardRef.current.getBoundingClientRect().width
			// 콘솔에 현재 측정되는 너비를 항상 찍어봅니다.
			console.log('측정된 profileCardWidth:', width)

			// 너비가 유효한 값(0이 아니고 이전 값과 다를 때)일 때만 업데이트
			if (width > 0 && width !== profileCardWidth) {
				setProfileCardWidth(width)
			}
		} else {
			console.log('firstProfileCardRef.current가 아직 유효하지 않음')
		}
	}, [profileCardWidth]) // profileCardWidth가 변할 때 함수 재정의

	useEffect(() => {
		// --- 딜레이 0ms 적용 (최대한 빨리 실행) ---
		// 컴포넌트 마운트 후 즉시 너비 측정 시도
		const initialMeasureTimer = setTimeout(() => {
			measureProfileCardWidth()
		}, 0) // 딜레이를 0ms로 설정

		// ResizeObserver를 사용하여 성능 최적화된 리사이즈 감지
		const resizeObserver = new ResizeObserver((entries) => {
			// entries[0].contentRect.width는 감지된 요소의 content-box 너비입니다.
			measureProfileCardWidth() // 첫 번째 아이템 크기 변하면 재측정
		})

		if (firstProfileCardRef.current) {
			resizeObserver.observe(firstProfileCardRef.current)
		}

		// 컴포넌트 언마운트 시 옵저버 및 타이머 해제
		return () => {
			clearTimeout(initialMeasureTimer) // 초기 타이머 해제
			if (firstProfileCardRef.current) {
				resizeObserver.unobserve(firstProfileCardRef.current)
			}
		}
	}, []) // 의존성 배열은 빈 배열 유지

	const responsive = {
		desktop: {
			breakpoint: { max: 3000, min: 1024 },
			items: 5,
			slidesToSlide: 1, // optional, default to 1.
			partialVisibilityGutter: 16,
		},
		tablet: {
			breakpoint: { max: 1024, min: 464 },
			items: 5,
			slidesToSlide: 1, // optional, default to 1.
			partialVisibilityGutter: 16,
		},
		mobile: {
			breakpoint: { max: 464, min: 0 },
			items: 5,
			slidesToSlide: 1, // optional, default to 1.
			partialVisibilityGutter: 16,
		},
	}

	return (
		<div
			className={styles.carouselWrapper}
			style={{ '--profile-card-width': `${profileCardWidth}px` }}>
			<div className={styles.centerEmphasize}></div>
			<div className={styles.centerButton}>제안하기</div>

			<Carousel
				className={styles.carouselContainer}
				partialVisbile={false}
				centerMode={false}
				swipeable={false}
				draggable={false}
				showDots={false}
				infinite={true}
				autoPlay={true}
				arrows={false}
				responsive={responsive}
				autoPlaySpeed={1000}
				keyBoardControl={true}
				// customTransition="all .5"
				transitionDuration={3000}
				containerClass="carousel-container"
				removeArrowOnDeviceType={['tablet', 'mobile']}
				// itemClass="carousel-item-padding-40-px"
			>
				<div className={styles.profileCard} ref={firstProfileCardRef}>
					<div className={styles.topLayer}>
						<div className={styles.topLayerBox}>
							가능대회목록
							<StarIcon className={styles.star} />
						</div>
					</div>
					<div className={styles.bottomLayer}>
						<div className={styles.mainProfileBox}>
							<img src="/images/profileImage1.png" className={styles.cardImage} />
							<div className={styles.wordProfile}>
								<div className={styles.wordProfileTopLayer}>
									투어/박캐디/3년/그린...
									<div className={styles.profileDetail}>프로필 상세</div>
								</div>
								<div className={styles.wordProfileMiddleLayer}>
									2024 코리아 챌린지 투어 / TOP15
								</div>
								<div className={styles.wordProfileBottomLayer}>
									<div>주급</div>
									<div>2,000,000원</div>
								</div>
							</div>
						</div>
						<ChevronDownIcon className={styles.chevronDownIcon} />
					</div>
				</div>
				<div className={styles.profileCard}>
					<div className={styles.topLayer}>
						<div className={styles.topLayerBox}>
							가능대회목록
							<StarIcon className={styles.star} />
						</div>
					</div>
					<div className={styles.bottomLayer}>
						<div className={styles.mainProfileBox}>
							<img src="/images/profileImage2.png" className={styles.cardImage} />
							<div className={styles.wordProfile}>
								<div className={styles.wordProfileTopLayer}>
									프로/심프로/9년/이글...
									<div className={styles.profileDetail}>프로필 상세</div>
								</div>
								<div className={styles.wordProfileMiddleLayer}>
									2023 마스터스 아시아 예선 / CUT 통과
								</div>
								<div className={styles.wordProfileBottomLayer}>
									<div>주급</div>
									<div>1,700,000원</div>
								</div>
							</div>
						</div>
						<ChevronDownIcon className={styles.chevronDownIcon} />
					</div>
				</div>
				<div className={styles.profileCard}>
					<div className={styles.topLayer}>
						<div className={styles.topLayerBox}>
							가능대회목록
							<StarIcon className={styles.star} />
						</div>
					</div>
					<div className={styles.bottomLayer}>
						<div className={styles.mainProfileBox}>
							<img src="/images/profileImage3.png" className={styles.cardImage} />
							<div className={styles.wordProfile}>
								<div className={styles.wordProfileTopLayer}>
									캐디/박캐디/5년/갤럭...
									<div className={styles.profileDetail}>프로필 상세</div>
								</div>
								<div className={styles.wordProfileMiddleLayer}>
									2023 제 1회 스카이 레이크 오픈 / TOP 10
								</div>
								<div className={styles.wordProfileBottomLayer}>
									<div>주급</div>
									<div>1,800,000원</div>
								</div>
							</div>
						</div>
						<ChevronDownIcon className={styles.chevronDownIcon} />
					</div>
				</div>
				<div className={styles.profileCard}>
					<div className={styles.topLayer}>
						<div className={styles.topLayerBox}>
							가능대회목록
							<StarIcon className={styles.star} />
						</div>
					</div>
					<div className={styles.bottomLayer}>
						<div className={styles.mainProfileBox}>
							<img src="/images/profileImage4.png" className={styles.cardImage} />
							<div className={styles.wordProfile}>
								<div className={styles.wordProfileTopLayer}>
									프로/김프로/3년/무소속
									<div className={styles.profileDetail}>프로필 상세</div>
								</div>
								<div className={styles.wordProfileMiddleLayer}>
									2024 한국 내셔널 챔피언십 / 전략적 코스...
								</div>
								<div className={styles.wordProfileBottomLayer}>
									<div>주급</div>
									<div>1,500,000원</div>
								</div>
							</div>
						</div>
						<ChevronDownIcon className={styles.chevronDownIcon} />
					</div>
				</div>
				<div className={styles.profileCard}>
					<div className={styles.topLayer}>
						<div className={styles.topLayerBox}>
							가능대회목록
							<StarIcon className={styles.star} />
						</div>
					</div>
					<div className={styles.bottomLayer}>
						<div className={styles.mainProfileBox}>
							<img src="/images/profileImage5.png" className={styles.cardImage} />
							<div className={styles.wordProfile}>
								<div className={styles.wordProfileTopLayer}>
									투어/이캐디/3년/나이...
									<div className={styles.profileDetail}>프로필 상세</div>
								</div>
								<div className={styles.wordProfileMiddleLayer}>
									LPGA 투어 시드전 / 전략적 코스 매니지먼트
								</div>
								<div className={styles.wordProfileBottomLayer}>
									<div>주급</div>
									<div>2,500,000원</div>
								</div>
							</div>
						</div>
						<ChevronDownIcon className={styles.chevronDownIcon} />
					</div>
				</div>
			</Carousel>
		</div>
	)
}

export default MultiCarousel
