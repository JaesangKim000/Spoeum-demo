// src/pages/CaddyAcademy/CaddyAcademy.js
import React, { useRef, useEffect, useState } from 'react'
import styles from './CaddyAcademy.module.scss'

const MyIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
		className={styles.featureIcon}>
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M3 2.25a.75.75 0 0 1 .75.75v.54l1.838-.46a9.75 9.75 0 0 1 
         6.725.738l.108.054A8.25 8.25 0 0 0 18 4.524l3.11-.732a.75.75 0 
         0 1 .917.81 47.784 47.784 0 0 0 .005 10.337.75.75 0 0 1-.574.812l
         -3.114.733a9.75 9.75 0 0 1-6.594-.77l-.108-.054a8.25 8.25 0 0 0
         -5.69-.625l-2.202.55V21a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 3 2.25Z"
		/>
	</svg>
)

const CaddyAcademy = () => {
	// 박스 텍스트 데이터
	const boxData = [
		{ title: '골프 용어와 골프 룰 알기', subtitle: '골프 용어와 골프 룰 알기' },
		{ title: 'CS 하는법, 그리고 멘탈 교육', subtitle: '골프 용어와 골프 룰 알기' },
		{ title: '골프 코스 현장 실습 훈련', subtitle: '골프 용어와 골프 룰 알기' },
		{ title: '골프장 설계 이론 학습', subtitle: '골프 용어와 골프 룰 알기' },
		{ title: 'What’s TrackMan?', subtitle: '골프 용어와 골프 룰 알기' },
		{ title: '기상(날씨)에 대한 훈련', subtitle: '골프 용어와 골프 룰 알기' },
	]

	// refs & state
	const containerRef = useRef(null)
	const pathRef = useRef(null)
	const boxRefs = useRef([])
	const [pathLength, setPathLength] = useState(0)
	const [dotPositions, setDotPositions] = useState([])
	const [showDots, setShowDots] = useState([true, false, false])

	useEffect(() => {
		const container = containerRef.current
		const path = pathRef.current
		if (!container || !path) return

		// 1) dot 위치 계산 (1, 3, 6번째 박스)
		const contRect = container.getBoundingClientRect()
		const GAP = 30
		// DOMRect 가져오기
		const firstRect = boxRefs.current[0].getBoundingClientRect()
		const thirdRect = boxRefs.current[2].getBoundingClientRect()
		const lastRect = boxRefs.current[5].getBoundingClientRect()

		// X 위치 (각 박스 왼쪽에서 GAP만큼 왼쪽으로)
		const left1 = firstRect.left - contRect.left - GAP
		const left2 = thirdRect.left - contRect.left - GAP
		const left3 = lastRect.left - contRect.left - GAP

		// Y 위치
		const top1 = firstRect.top - contRect.top // 첫 박스의 top
		const top3 = lastRect.top + lastRect.height - contRect.top - 10 // 마지막 박스의 bottom
		const top2 = (top1 + top3) / 2 // 그 사이 중간

		const positions = [
			{ left: left1, top: top1 },
			{ left: left2, top: top2 },
			{ left: left3, top: top3 },
		]
		setDotPositions(positions)

		const [p0, p1, p2] = positions
		const d01 = Math.hypot(p1.left - p0.left, p1.top - p0.top)
		const d12 = Math.hypot(p2.left - p1.left, p2.top - p1.top)
		const total = d01 + d12
		const thresholds = [0, d01 / total, 1]

		// 2) SVG path d 설정
		const points = positions.map((p) => ({
			x: p.left,
			y: p.top,
		}))
		const d = points.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x},${pt.y}`).join(' ')
		path.setAttribute('d', d)

		// 3) dash 설정
		const length = path.getTotalLength()
		setPathLength(length)
		path.style.strokeDasharray = length
		path.style.strokeDashoffset = length

		// 4) scroll 이벤트로 중앙 기준 애니메이션
		const handleScroll = () => {
			const rect = container.getBoundingClientRect()

			const anchorY = window.innerHeight * 0.5
			const progress = Math.min(Math.max((anchorY - rect.top) / rect.height, 0), 1)
			path.style.strokeDashoffset = length * (1 - progress)
			setShowDots(thresholds.map((t) => progress >= t))
		}

		window.addEventListener('scroll', handleScroll)
		handleScroll() // 첫 렌더 시에도 한 번 실행
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<div className={styles.CaddyAcademy}>
			<section className={styles.hero}>
				<h1>
					<span>연봉 1억이 현실이 되는</span>
					<span>투어캐디, 지금 시작해보세요.</span>
				</h1>
				<p>KPGA 및 KLPGA 투어전문 캐디를 양성하는 국내 유일의 아카데미입니다.</p>
				<p>실전 경험이 없어도 괜찮아요. 스포이음과 함께 전문 투어 캐디로 거듭나세요!</p>
				<div className={styles['hero-buttons']}>
					<a
						href="https://www.youtube.com"
						target="_blank"
						rel="noopener noreferrer"
						className={`${styles.btn} ${styles.primary}`}>
						수강 신청하기
					</a>
					<a
						href="https://www.google.com"
						target="_blank"
						rel="noopener noreferrer"
						className={`${styles.btn} ${styles.secondary}`}>
						모집 요강 확인하기
					</a>
				</div>
				<div className={styles.heroImage}>
					<img src="/images/caddymoney.png" alt="Caddy Money" />
				</div>
			</section>

			<section
				className={styles.content}
				style={{
					position: 'relative',
					width: '100vw',
					marginLeft: 'calc(50% - 50vw)',
					marginRight: 'calc(50% - 50vw)',
					overflow: 'visible',
					minHeight: '100vh',
				}}>
				<div
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						width: '100%',
						height: '100%',
						backgroundImage: "url('/images/noise.png')",
						backgroundRepeat: 'repeat',
						backgroundSize: 'cover',
						opacity: 0.2,
						zIndex: 0,
					}}
				/>

				<div ref={containerRef} style={{ position: 'relative', zIndex: 1 }}>
					<h2 className={styles.section2Heading}>
						<span>어디서부터 시작해야할지 막막했다면?</span>
						<span>기초부터 탄탄한 투어캐디 되기!</span>
					</h2>
				</div>

				<div className={styles.features} ref={containerRef}>
					{boxData.map((box, idx) => (
						<div
							key={idx}
							className={styles.featureBox}
							ref={(el) => (boxRefs.current[idx] = el)}>
							<MyIcon />
							<div className={styles.textBlock}>
								<span className={styles.boxTitle}>{box.title}</span>
								<span className={styles.boxSubtitle}>{box.subtitle}</span>
							</div>
						</div>
					))}

					{/* 3개의 dot */}
					{dotPositions.map(
						(pos, i) =>
							showDots[i] && (
								<div
									key={i}
									className={styles.dot}
									style={{ left: pos.left, top: pos.top }}
								/>
							),
					)}

					{/* 연결 선 SVG */}
					<svg className={styles.connectorSvg}>
						<path
							ref={pathRef}
							stroke="#085E4B69"
							strokeWidth={1}
							fill="none"
							transform="translate(6, 0)"
						/>
					</svg>
				</div>
			</section>

			<section
				className={styles.content}
				style={{
					position: 'relative',
					width: '100vw',
					marginLeft: 'calc(50% - 50vw)',
					marginRight: 'calc(50% - 50vw)',
					overflow: 'visible',
					minHeight: '100vh',
				}}>
				{/* noise overlay */}
				<div
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						width: '100%',
						height: '100%',
						backgroundImage: "url('/images/noise.png')",
						backgroundRepeat: 'repeat',
						backgroundSize: 'cover',
						opacity: 0.2,
						zIndex: 0,
					}}
				/>
				<div style={{ position: 'relative', zIndex: 1 }}>
					<img
						src="/images/location.png"
						alt="위치 이미지"
						className={styles.locationImage}
					/>
					<h2 className={styles.section2Heading}>
						<span>투어캐디의 A부터 Z까지,</span>
						<span>20년차 베테랑이 전수하는 현장 실전 가이드!</span>
					</h2>
					<div className={styles.professionalBlock}>
						<img
							src="/images/professional.png"
							alt="Professional"
							className={styles.professionalImage}
						/>
						<div className={styles.professionalInfo}>
							<div className={styles.professionalHeader}>
								<p className={styles.professionalTitle}>김강사</p>
								<p className={styles.professionalJob}>20년차 투어캐디</p>
							</div>
							<ul className={styles.professionalList}>
								<li>[기관/회사명] 수석 캐디 역임</li>
								<li>[기간] 프로 골프 투어 (KLPGA/KPGA 등) 전담 캐디 활동</li>
								<li>[대회명] 우승 캐디</li>
								<li>[기관/회사명] 캐디 교육 프로그램 개발 및 운영</li>
								<li>[기관/회사명] 골프 관련 방송/컨텐츠 자문 및 출연</li>
							</ul>
						</div>
					</div>
				</div>
			</section>
			<section className={styles.content}>{/* 4번째 블록 */}</section>
			<section className={styles.content}>{/* 5번째 블록 */}</section>
		</div>
	)
}

export default CaddyAcademy
