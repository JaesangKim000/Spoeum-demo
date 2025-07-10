import React, { useState, useEffect, useRef } from 'react'
import styles from './SkewCarousel.module.scss'
import reviewData from './reviewValue.json'

const CARD_WIDTHS = [320, 313, 288, 313, 320] // left1, left2, center, right2, right1
const GAP = 16
const MARGIN = 32

const SkewCarousel = () => {
	const [isMobileCarousel, setIsMobileCarousel] = useState(false)
	const [currentIdx, setCurrentIdx] = useState(2)
	const touchStartX = useRef(null)
	const mouseStartX = useRef(null)
	const isDragging = useRef(false)

	// 5개 카드 전체 width 계산
	const getTotalWidth = () => {
		const cardWidths = CARD_WIDTHS.reduce((a, b) => a + b, 0)
		const totalGap = GAP * 4
		const totalMargin = MARGIN * 2
		return cardWidths + totalGap + totalMargin
	}

	useEffect(() => {
		const handleResize = () => {
			setIsMobileCarousel(window.innerWidth < getTotalWidth())
		}
		window.addEventListener('resize', handleResize)
		handleResize()
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	// 드래그(스와이프) 이벤트 핸들러
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0].clientX
	}
	const handleTouchEnd = (e) => {
		if (touchStartX.current === null) return
		const diff = e.changedTouches[0].clientX - touchStartX.current
		if (diff > 40 && currentIdx > 0) {
			setCurrentIdx(currentIdx - 1)
		} else if (diff < -40 && currentIdx < reviewData.length - 1) {
			setCurrentIdx(currentIdx + 1)
		}
		touchStartX.current = null
	}

	// 마우스 드래그 이벤트 핸들러 (PC)
	const handleMouseDown = (e) => {
		isDragging.current = true
		mouseStartX.current = e.clientX
	}
	const handleMouseMove = (e) => {
		if (!isDragging.current || mouseStartX.current === null) return
		const diff = e.clientX - mouseStartX.current
		if (Math.abs(diff) > 40) {
			if (diff > 0 && currentIdx > 0) setCurrentIdx(currentIdx - 1)
			else if (diff < 0 && currentIdx < reviewData.length - 1) setCurrentIdx(currentIdx + 1)
			isDragging.current = false
			mouseStartX.current = null
		}
	}
	const handleMouseUp = () => {
		isDragging.current = false
		mouseStartX.current = null
	}
	const handleMouseLeave = () => {
		isDragging.current = false
		mouseStartX.current = null
	}

	// 버튼 이동 (infinite)
	const moveLeft = () => {
		if (currentIdx > 0) setCurrentIdx(currentIdx - 1)
		else setCurrentIdx(reviewData.length - 1)
	}
	const moveRight = () => {
		if (currentIdx < reviewData.length - 1) setCurrentIdx(currentIdx + 1)
		else setCurrentIdx(0)
	}

	// 5개만 보여주므로, centerIdx 기준 좌2, 좌1, center, 우1, 우2
	const getDisplayItems = (centerIdx) => {
		const items = []
		for (let i = -2; i <= 2; i++) {
			const idx = centerIdx + i
			if (idx >= 0 && idx < reviewData.length) {
				items.push({ ...reviewData[idx], pos: i })
			}
		}
		return items
	}

	// 진행 바 계산 (모바일 캐러셀일 때만)
	const totalSlides = reviewData.length
	const progressPercent = Math.min((currentIdx / (totalSlides - 1)) * 100, 100)

	return (
		<div className={styles.skewCarouselWrapper}>
			{isMobileCarousel ? (
				<>
					<div
						className={styles.skewCarouselContainer}
						onTouchStart={handleTouchStart}
						onTouchEnd={handleTouchEnd}
						onMouseDown={handleMouseDown}
						onMouseMove={handleMouseMove}
						onMouseUp={handleMouseUp}
						onMouseLeave={handleMouseLeave}
						style={{ userSelect: 'none' }}>
						<div className={styles.mobileCardWrapper}>
							<button
								onClick={moveLeft}
								className={styles.arrowBtn + ' ' + styles.mobileArrowLeft}>
								&lt;
							</button>
							<div key={reviewData[currentIdx].id} className={styles.mobileCard}>
								<span className={styles.mobileReviewHeader}>
									{reviewData[currentIdx].header}
								</span>
								<div className={styles.mobileReviewBody}>
									{reviewData[currentIdx].body}
								</div>
								<div className={styles.mobileReviewBottom}>
									<span>{reviewData[currentIdx].name}</span>
									<span>{reviewData[currentIdx].where}</span>
								</div>
							</div>
							<button
								onClick={moveRight}
								className={styles.arrowBtn + ' ' + styles.mobileArrowRight}>
								&gt;
							</button>
						</div>
					</div>
					{/* 진행 바 */}
					<div className={styles.carouselProgress}>
						<div
							className={styles.carouselProgressBar}
							style={{ width: `${progressPercent}%` }}
						/>
					</div>
				</>
			) : (
				// 5개 카드 모두 보여줌 (정적)
				<div className={styles.skewCarouselContainer}>
					{getDisplayItems(2).map((item) => {
						const { id, header, body, name, where, pos } = item
						let cardClass = ''
						if (pos === -2) cardClass = styles.left1
						else if (pos === -1) cardClass = styles.left2
						else if (pos === 0) cardClass = styles.center
						else if (pos === 1) cardClass = styles.right2
						else if (pos === 2) cardClass = styles.right1
						return (
							<div key={id} className={cardClass}>
								<span className={styles.reviewHeader}>{header}</span>
								<div className={styles.reviewBody}>{body}</div>
								<div className={styles.reviewBottom}>
									<span>{name}</span>
									<span className={styles.reviewWhere}>{where}</span>
								</div>
							</div>
						)
					})}
				</div>
			)}
		</div>
	)
}

export default SkewCarousel
