import React, { useState, useEffect, useRef } from 'react'
import styles from './SkewCarousel.module.scss'
import reviewData from './reviewValue.json'

const CARD_WIDTHS = [320, 313, 288, 313, 320] // left1, left2, center, right2, right1
const GAP = 16
const MARGIN = 32

const SkewCarousel = () => {
	const [isMobileCarousel, setIsMobileCarousel] = useState(false)
	const [currentIdx, setCurrentIdx] = useState(2)
	const [dragOffset, setDragOffset] = useState(0)
	const [isDragging, setIsDragging] = useState(false)
	const touchStartX = useRef(null)
	const mouseStartX = useRef(null)
	const cardRef = useRef(null)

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

	// 카드 한 장의 width(px) 측정 (ref 사용)
	const getCardWidth = () => {
		if (cardRef.current) {
			return cardRef.current.offsetWidth
		}
		return 360 // fallback
	}

	// 드래그(스와이프) 이벤트 핸들러
	const handleTouchStart = (e) => {
		setIsDragging(true)
		touchStartX.current = e.touches[0].clientX
	}
	const handleTouchMove = (e) => {
		if (!isDragging) return
		setDragOffset(e.touches[0].clientX - touchStartX.current)
	}
	const handleTouchEnd = () => {
		setIsDragging(false)
		const cardWidth = getCardWidth()
		if (dragOffset > 40 && currentIdx > 0) {
			setCurrentIdx(currentIdx - 1)
		} else if (dragOffset < -40 && currentIdx < reviewData.length - 1) {
			setCurrentIdx(currentIdx + 1)
		}
		setDragOffset(0)
	}

	// 마우스 드래그 이벤트 핸들러 (PC)
	const handleMouseDown = (e) => {
		setIsDragging(true)
		mouseStartX.current = e.clientX
	}
	const handleMouseMove = (e) => {
		if (!isDragging || mouseStartX.current === null) return
		setDragOffset(e.clientX - mouseStartX.current)
	}
	const handleMouseUp = () => {
		setIsDragging(false)
		const cardWidth = getCardWidth()
		if (dragOffset > 40 && currentIdx > 0) {
			setCurrentIdx(currentIdx - 1)
		} else if (dragOffset < -40 && currentIdx < reviewData.length - 1) {
			setCurrentIdx(currentIdx + 1)
		}
		setDragOffset(0)
		mouseStartX.current = null
	}
	const handleMouseLeave = () => {
		if (isDragging) handleMouseUp()
	}

	// 버튼 이동 (infinite 해제)
	const canGoPrev = currentIdx > 0
	const canGoNext = currentIdx < reviewData.length - 1
	const moveLeft = () => {
		if (canGoPrev) setCurrentIdx(currentIdx - 1)
	}
	const moveRight = () => {
		if (canGoNext) setCurrentIdx(currentIdx + 1)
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

	// 중앙 집중형 카드 렌더링
	const renderMobileCards = () => {
		const cardWidth = getCardWidth()
		const prev = currentIdx > 0 ? reviewData[currentIdx - 1] : null
		const curr = reviewData[currentIdx]
		const next = currentIdx < reviewData.length - 1 ? reviewData[currentIdx + 1] : null
		const dragRatio = Math.min(1, Math.abs(dragOffset) / cardWidth)

		return (
			<div
				className={styles.mobileCardTrack}
				style={{
					position: 'relative',
					width: '100%',
					height: '100%',
					overflow: 'visible',
				}}>
				{/* 이전 카드 (왼쪽) */}
				{prev && (dragOffset > 0 || dragOffset === 0) && (
					<div
						className={styles.mobileCard}
						style={{
							position: 'absolute',
							top: 0,
							right: 'calc(50% + 60%)',
							zIndex: dragOffset > 0 ? 2 : 1,
							transform:
								dragOffset > 0 && isDragging
									? `translateX(${-cardWidth + dragOffset}px) scale(${0.92 + 0.08 * dragRatio})`
									: 'translateX(-60%) scale(0.92)',
							opacity: dragOffset > 0 && isDragging ? 0.6 + 0.4 * dragRatio : 0.6,
							boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
							transition: isDragging ? 'none' : 'transform 0.3s, opacity 0.3s',
						}}>
						<span className={styles.mobileReviewHeader}>{prev.header}</span>
						<div className={styles.mobileReviewBody}>{prev.body}</div>
						<div className={styles.mobileReviewBottom}>
							<span>{prev.name}</span>
							<span>{prev.where}</span>
						</div>
					</div>
				)}
				{/* 현재 카드 (가운데) */}
				<div
					className={styles.mobileCard}
					ref={cardRef}
					style={{
						position: 'absolute',
						top: 0,
						left: '50%',
						zIndex: 2,
						transform: `translateX(-50%${dragOffset ? ` + ${dragOffset}px` : ''}) scale(${1 - 0.08 * dragRatio})`,
						opacity: 1,
						boxShadow: isDragging
							? '0 8px 32px rgba(0,0,0,0.18)'
							: '0 4px 16px rgba(0,0,0,0.10)',
						transition: isDragging ? 'none' : 'transform 0.3s, box-shadow 0.3s',
					}}>
					<span className={styles.mobileReviewHeader}>{curr.header}</span>
					<div className={styles.mobileReviewBody}>{curr.body}</div>
					<div className={styles.mobileReviewBottom}>
						<span>{curr.name}</span>
						<span>{curr.where}</span>
					</div>
				</div>
				{/* 다음 카드 (오른쪽) */}
				{next && (dragOffset < 0 || dragOffset === 0) && (
					<div
						className={styles.mobileCard}
						style={{
							position: 'absolute',
							top: 0,
							left: 'calc(50% + 60%)',
							zIndex: dragOffset < 0 ? 2 : 1,
							transform:
								dragOffset < 0 && isDragging
									? `translateX(${cardWidth + dragOffset}px) scale(${0.92 + 0.08 * dragRatio})`
									: 'translateX(60%) scale(0.92)',
							opacity: dragOffset < 0 && isDragging ? 0.6 + 0.4 * dragRatio : 0.6,
							boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
							transition: isDragging ? 'none' : 'transform 0.3s, opacity 0.3s',
						}}>
						<span className={styles.mobileReviewHeader}>{next.header}</span>
						<div className={styles.mobileReviewBody}>{next.body}</div>
						<div className={styles.mobileReviewBottom}>
							<span>{next.name}</span>
							<span>{next.where}</span>
						</div>
					</div>
				)}
			</div>
		)
	}

	return (
		<div className={styles.skewCarouselWrapper}>
			{isMobileCarousel ? (
				<>
					<div
						className={styles.skewCarouselContainer}
						onTouchStart={handleTouchStart}
						onTouchMove={handleTouchMove}
						onTouchEnd={handleTouchEnd}
						onMouseDown={handleMouseDown}
						onMouseMove={handleMouseMove}
						onMouseUp={handleMouseUp}
						onMouseLeave={handleMouseLeave}
						style={{ userSelect: 'none', touchAction: 'pan-y' }}>
						<div
							className={styles.mobileCardWrapper}
							style={{ position: 'relative', width: '100%', height: '100%' }}>
							{/* <button
								onClick={moveLeft}
								disabled={!canGoPrev}
								className={styles.arrowBtn + ' ' + styles.mobileArrowLeft}>
								&lt;
							</button> */}
							{renderMobileCards()}
							{/* <button
								onClick={moveRight}
								disabled={!canGoNext}
								className={styles.arrowBtn + ' ' + styles.mobileArrowRight}>
								&gt;
							</button> */}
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
