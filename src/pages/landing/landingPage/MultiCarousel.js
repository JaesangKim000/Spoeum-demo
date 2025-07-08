import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import styles from './MultiCarousel.module.scss'
import React from 'react'
import { useState, useEffect, useRef } from 'react'

const MultiCarousel = () => {
	const [profileCardWidth, setProfileCardWidth] = useState(0)
	const firstProfileCardRef = useRef(null)

	useEffect(() => {
		const measureWidth = () => {
			if (firstProfileCardRef.current) {
				// getBoundingClientRect()로 요소의 정확한 크기(border, padding 포함)를 가져옵니다.
				const width = firstProfileCardRef.current.getBoundingClientRect().width
				setProfileCardWidth(width)
			}
		}

		// 초기 로드 시 너비 측정
		measureWidth()

		// ResizeObserver를 사용하여 성능 최적화된 리사이즈 감지
		// (브라우저 지원 여부 확인 필요, 구 버전 IE 등은 지원X)
		const resizeObserver = new ResizeObserver((entries) => {
			// entries[0].contentRect.width는 감지된 요소의 content-box 너비입니다.
			// getBoundingClientRect().width는 border-box 너비이므로 더 적합합니다.
			measureWidth()
		})

		if (firstProfileCardRef.current) {
			resizeObserver.observe(firstProfileCardRef.current)
		}

		// 컴포넌트 언마운트 시 옵저버 해제
		return () => {
			if (firstProfileCardRef.current) {
				resizeObserver.unobserve(firstProfileCardRef.current)
			}
		}
	}, [profileCardWidth]) // 빈 배열: 마운트 시 한 번, 언마운트 시 클린업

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
					Item 1
				</div>
				<div className={styles.profileCard}>Item 2</div>
				<div className={styles.profileCard}>Item 3</div>
				<div className={styles.profileCard}>Item 4</div>
				<div className={styles.profileCard}>Item 5</div>
			</Carousel>
		</div>
	)
}

export default MultiCarousel
