import React from 'react'
import styles from './CaddieDisplay.module.scss'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { ChevronUpIcon } from '@heroicons/react/24/solid'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import caddieData from './CaddieData.json'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

const CaddieDisplay = ({ caddie, alreadyOfferPage = false }) => {
	console.log('CaddieDisplay 컴포넌트 시작, caddie:', caddie)
	console.log('caddie type:', typeof caddie)
	console.log('caddie keys:', caddie ? Object.keys(caddie) : 'null/undefined')

	const [isOpen, setIsOpen] = useState(false)
	const [isFavorite, setIsFavorite] = useState(false)
	const [isDomesticSelected, setIsDomesticSelected] = useState(true)
	const containerRef = useRef(null)
	const navigate = useNavigate()

	useEffect(() => {
		console.log('componentcaddie:', caddie)
	}, [caddie])

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (containerRef.current && !containerRef.current.contains(event.target)) {
				setIsOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	const sortIncentive = (incentiveSettings) => {
		const sortedIncentive = incentiveSettings?.sort((a, b) => a.rank - b.rank)
		return sortedIncentive
	}

	const handleContainerClick = (event) => {
		// star 아이콘과 chevron 아이콘 클릭은 무시
		if (
			event.target.closest(`.${styles.starIcon}`) ||
			event.target.closest(`.${styles.chevronIcon}`) ||
			event.target.closest(`.${styles.domesticOverseasIcon}`) ||
			event.target.closest(`.${styles.offerButton}`)
		) {
			return
		}
		setIsOpen(!isOpen)
	}

	const formatNumber = (number) => {
		return number?.toLocaleString()
	}

	const handleOfferButtonClick = () => {
		console.log('제안하기')
		sessionStorage.setItem('selectedCaddieData', JSON.stringify(caddie))
		navigate('/offer/OfferDefaultPage')
	}

	const renderDomesticOverseas = () => {
		console.log('렌더링')
		if (
			caddie?.user_preferred_contract === null ||
			caddie?.user_preferred_contract === undefined
		) {
			console.log('망')
			return null
		}
		if (
			caddie.user_preferred_contract[0]?.domesticContract !== null ||
			caddie.user_preferred_contract[0]?.domesticContract !== undefined ||
			caddie.user_preferred_contract[0]?.overseasContract !== null ||
			caddie.user_preferred_contract[0]?.overseasContract !== undefined
		) {
			return (
				<>
					<div className={styles.domesticOverseas}>
						<div
							className={`${styles.domesticOverseasIcon} ${
								isDomesticSelected ? '' : styles.notSelected
							}`}
							onClick={() => setIsDomesticSelected(true)}>
							국내
						</div>
						<div
							className={`${styles.domesticOverseasIcon} ${
								isDomesticSelected ? styles.notSelected : ''
							}`}
							onClick={() => setIsDomesticSelected(false)}>
							해외
						</div>
					</div>
					<div className={styles.domesticOverseasContent}>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>세금포함여부</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_preferred_contract[0]?.domesticContract
												.isSalaryTaxIncluded
											? '세후'
											: '세전'
										: caddie.user_preferred_contract[0]?.overseasContract
													.isSalaryTaxIncluded
											? '세후'
											: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{isDomesticSelected
										? caddie.user_preferred_contract[0]?.domesticContract
												.payrollCycles === 'weekly'
											? '주급'
											: '경기당'
										: caddie.user_preferred_contract[0]?.overseasContract
													.payrollCycles === 'weekly'
											? '주급'
											: '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{/* {isDomesticSelected
										? caddie.user_preferred_contract.domesticContract.payrollCycles === 'weekly'
											? `${formatNumber(
													caddie.user_preferred_contract.domesticContract.weeklySalary,
												)} 원`
											: `${formatNumber(
													caddie.preferredContract.domestic.salaryPerGame,
												)} 원`
										: caddie.preferredContract.overseas.isWeekly
											? `${formatNumber(
													caddie.preferredContract.overseas.weeklySalary,
												)} 원`
											: `${formatNumber(
													caddie.preferredContract.overseas.salaryPerGame,
												)} 원`} */}
									{isDomesticSelected
										? `${formatNumber(
												caddie.user_preferred_contract[0]?.domesticContract
													.weeklySalaryCutThrough,
											)} 원`
										: `${formatNumber(
												caddie.user_preferred_contract[0]?.overseasContract
													.weeklySalaryCutThrough,
											)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_preferred_contract[0]?.domesticContract
												.payrollCycles === 'weekly'
											? '주급'
											: '경기당'
										: caddie.user_preferred_contract[0]?.overseasContract
													.payrollCycles === 'weekly'
											? '주급'
											: '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_preferred_contract[0]?.domesticContract
												.prizeType === 'displayed'
											? '세전'
											: '세후'
										: caddie.user_preferred_contract[0]?.overseasContract
													.prizeType === 'displayed'
											? '세전'
											: '세후'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? `${sortIncentive(caddie.user_preferred_contract[0]?.domesticContract.incentives)?.find((incentive) => incentive.startRank === 1).percentage}%`
										: `${sortIncentive(caddie.user_preferred_contract[0]?.overseasContract.incentives)?.find((incentive) => incentive.startRank === 1).percentage}%`}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{isDomesticSelected ? '제주도 지원금' : '해외대회 지원금'}
								</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? `${formatNumber(
												caddie.user_preferred_contract[0]?.domesticContract
													.expenseReimbursementJeju,
											)} 원`
										: `${formatNumber(
												caddie.user_preferred_contract[0]?.overseasContract
													.expenseReimbursement,
											)}%`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>{caddie.detail || ''}</div>
						</div>
					</div>
				</>
			)
		} else if (
			caddie.user_preferred_contract[0]?.domesticContract !== null ||
			caddie.user_preferred_contract[0]?.domesticContract !== undefined ||
			caddie.user_preferred_contract[0]?.overseasContract === null ||
			caddie.user_preferred_contract[0]?.overseasContract === undefined
		) {
			return (
				<>
					<div className={styles.domesticOverseas}>
						<div className={`${styles.domesticOverseasIcon}`}>국내</div>
					</div>
					<div className={styles.domesticOverseasContent}>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>세금포함여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0]?.domesticContract
										.isSalaryTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{caddie.user_preferred_contract[0]?.domesticContract
										.payrollCycles === 'weekly'
										? '주급'
										: '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{/* {caddie.user_preferred_contract.domesticContract.payrollCycles === 'weekly'
										? `${formatNumber(
												caddie.user_preferred_contract.domesticContract.weeklySalaryCutThrough,
											)} 원`
										: `${formatNumber(
												caddie.user_preferred_contract.domesticContract.salaryPerGame,
											)} 원`} */}
									{`${formatNumber(
										caddie.user_preferred_contract[0]?.domesticContract
											.weeklySalaryCutThrough,
									)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0]?.domesticContract
										.payrollCycles === 'weekly'
										? '주급'
										: '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0]?.domesticContract
										.prizeType === 'displayed'
										? '세전'
										: '세후'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{`${sortIncentive(caddie.user_preferred_contract[0]?.domesticContract.incentives)?.find((incentive) => incentive.startRank === 1).percentage}%`}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>{'제주도 지원금'}</div>
								<div className={styles.classItemValue}>
									{`${formatNumber(caddie.user_preferred_contract[0]?.domesticContract.expenseReimbursementJeju)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>{caddie.detail || ''}</div>
						</div>
					</div>
				</>
			)
		} else if (
			(caddie.user_preferred_contract[0]?.domesticContract === null ||
				caddie.user_preferred_contract[0]?.domesticContract === undefined) &&
			caddie.user_preferred_contract[0]?.overseasContract !== null &&
			caddie.user_preferred_contract[0]?.overseasContract !== undefined
		) {
			return (
				<>
					<div className={styles.domesticOverseas}>
						<div className={`${styles.domesticOverseasIcon}`}>해외</div>
					</div>
					<div className={styles.domesticOverseasContent}>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>세금포함여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0].overseasContract
										.isSalaryTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{caddie.user_preferred_contract[0].overseasContract
										.payrollCycles === 'weekly'
										? '주급'
										: '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{/* {caddie.user_preferred_contract.overseasContract.payrollCycles === 'weekly'
										? `${formatNumber(
												caddie.user_preferred_contract.overseasContract.weeklySalaryCutThrough,
											)} 원`
										: `${formatNumber(
												caddie.preferredContract.overseas.salaryPerGame,
											)} 원`} */}
									{`${formatNumber(
										caddie.user_preferred_contract[0].overseasContract
											.weeklySalaryCutThrough,
									)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0].overseasContract
										.payrollCycles === 'weekly'
										? '주급'
										: '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_preferred_contract[0].overseasContract
										.prizeType === 'displayed'
										? '세전'
										: '세후'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{`${sortIncentive(caddie.user_preferred_contract[0].overseasContract.incentives)?.find((incentive) => incentive.startRank === 1).percentage}%`}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>{'해외대회 지원금'}</div>
								<div className={styles.classItemValue}>
									{`${formatNumber(caddie.user_preferred_contract[0].overseasContract.expenseReimbursement)}%`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>{caddie.detail || ''}</div>
						</div>
					</div>
				</>
			)
		}
		return null
	}

	const defineMainTitleContent = () => {
		let mainTitleContent = ''
		let typeOfCaddie = ''
		let yearOfService = ''
		let association = ''

		if (caddie.user_type === 'tourCaddie') {
			typeOfCaddie = '투어'
		} else if (caddie.user_type === 'houseCaddie') {
			typeOfCaddie = '하우스'
		}

		// user_tour_caddie가 null이 아닌 경우에만 career_level 체크
		if (
			caddie.user_tour_caddie &&
			caddie.user_tour_caddie !== null &&
			caddie.user_tour_caddie !== undefined
		) {
			if (caddie.user_tour_caddie.career_level === 'NEWBIE') {
				yearOfService = '신입'
			} else if (caddie.user_tour_caddie.career_level === 'ONE_TO_THREE') {
				yearOfService = '1년 ~ 3년차'
			} else if (caddie.user_tour_caddie.career_level === 'FOUR_TO_SIX') {
				yearOfService = '4년 ~ 6년차'
			} else if (caddie.user_tour_caddie.career_level === 'SEVEN_TO_TEN') {
				yearOfService = '7년 ~ 10년차'
			} else if (caddie.user_tour_caddie.career_level === 'OVER_TEN') {
				yearOfService = '10년 이상'
			}

			association = caddie.user_tour_caddie?.agency_name || ''
		}

		mainTitleContent = `${typeOfCaddie} / ${caddie.name} / ${yearOfService} / ${association}`

		return mainTitleContent
	}

	const defineSemiTitleContent = () => {
		let semiTitleContent = ''

		// career가 존재하고 배열인 경우에만 처리
		if (caddie.user_career && Array.isArray(caddie.user_career)) {
			caddie.user_career.map((user_career, index) => {
				if (index === 0) {
					let tempSentence = ''
					tempSentence = tempSentence.concat(user_career.tour_title)

					// if (career.rank === '1위' || career.rank === '우승' || career.rank === 'Top 1') {
					// 	tempSentence = tempSentence.concat(' 우승')
					// } else {
					// 	// 숫자 추출 (예: "2위" -> 2, "10위" -> 10)
					// 	const rankNumber = parseInt(career.rank.match(/\d+/)[0])
					// 	tempSentence = tempSentence.concat(` TOP ${rankNumber}`)
					// }
					tempSentence = tempSentence.concat(` ${user_career.rank}`)
					semiTitleContent = semiTitleContent.concat(tempSentence)
				} else {
					let tempSentence = ' / '
					tempSentence = tempSentence.concat(user_career.tour_title)

					//
					tempSentence = tempSentence.concat(` ${user_career.rank}`)
					semiTitleContent = semiTitleContent.concat(tempSentence)
				}
			})
		}

		return semiTitleContent
	}

	const renderDisplayIcon = () => {
		// user_preferred_contract가 배열이고, 0번째 요소가 존재하는지 체크
		if (
			!caddie.user_preferred_contract ||
			!Array.isArray(caddie.user_preferred_contract) ||
			caddie.user_preferred_contract.length === 0
		) {
			return null
		}

		const contract = caddie.user_preferred_contract[0]

		return (
			<>
				{contract?.domesticContract && (
					<>
						<div className={styles.displayIcon}>
							{contract?.domesticContract?.payrollCycles === 'weekly'
								? '주급'
								: '경기당'}
						</div>
						<div className={styles.displayIcon}>
							{`${formatNumber(contract?.domesticContract?.weeklySalaryCutThrough)} 원`}
						</div>
					</>
				)}
				{!contract?.domesticContract && contract?.overseasContract && (
					<>
						<div className={styles.displayIcon}>
							{contract?.overseasContract?.payrollCycles === 'weekly'
								? '주급'
								: '경기당'}
						</div>
						<div className={styles.displayIcon}>
							{`${formatNumber(contract?.overseasContract?.weeklySalaryCutThrough)} 원`}
						</div>
					</>
				)}
			</>
		)
	}

	return (
		<div
			className={styles.caddieDisplayContainer}
			ref={containerRef}
			onClick={handleContainerClick}>
			<div className={styles.topLayer}>
				<div className={styles.topLayerBox}>
					<div className={styles.availableTours}>가능대회목록</div>
					<div className={styles.rightArea}>
						<div className={styles.profileDetail}>프로필 상세</div>
						{!isFavorite ? (
							<StarIconOutline
								className={`${styles.starIcon}`}
								onClick={(e) => {
									e.stopPropagation()
									setIsFavorite(!isFavorite)
								}}
							/>
						) : (
							<StarIconSolid
								className={` ${styles.isFavorite}`}
								onClick={(e) => {
									e.stopPropagation()
									setIsFavorite(!isFavorite)
								}}
							/>
						)}
					</div>
				</div>
			</div>
			<div className={styles.mainBox}>
				<div className={styles.mainContent}>
					<div className={styles.mainProfileArea}>
						<div className={styles.profileImageArea}>
							<img src={'/images/caddieImage1.png'} alt="caddie profile" />
						</div>
						<div className={styles.profileDetailArea}>
							<span className={styles.mainTitle}>{defineMainTitleContent()}</span>
							<span className={styles.semiTitle}>{defineSemiTitleContent()}</span>
						</div>
					</div>
					<div className={styles.displayIconContainer}>{renderDisplayIcon()}</div>
				</div>
				{isOpen ? (
					<ChevronUpIcon
						className={styles.chevronIcon}
						onClick={(e) => {
							e.stopPropagation()
							setIsOpen(false)
						}}
					/>
				) : (
					<ChevronDownIcon
						className={styles.chevronIcon}
						onClick={(e) => {
							e.stopPropagation()
							setIsOpen(true)
						}}
					/>
				)}
			</div>
			<div
				className={`${styles.hiddenArea} ${isOpen ? styles.open : ''}`}
				onClick={(e) => e.stopPropagation()}>
				<div className={styles.bottomContainer}>{renderDomesticOverseas()}</div>
				{!alreadyOfferPage && (
					<div className={styles.offerButton} onClick={handleOfferButtonClick}>
						제안하기
					</div>
				)}
			</div>
		</div>
	)
}

export default CaddieDisplay
