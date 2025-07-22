import React from 'react'
import styles from './CaddieDisplay.module.scss'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import { ChevronUpIcon } from '@heroicons/react/24/solid'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import caddieData from './CaddieData.json'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export const CaddieDisplay = ({ caddie, alreadyOfferPage = false }) => {
	const [isOpen, setIsOpen] = useState(false)
	const [isFavorite, setIsFavorite] = useState(false)
	const [isDomesticSelected, setIsDomesticSelected] = useState(true)
	const containerRef = useRef(null)
	const navigate = useNavigate()

	useEffect(() => {
		console.log('receivedCaddieList:', caddie)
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
		return number.toLocaleString()
	}

	const handleOfferButtonClick = () => {
		console.log('제안하기')
		sessionStorage.setItem('selectedCaddieData', JSON.stringify(caddie))
		navigate('/offer/OfferDefaultPage')
	}

	const renderDomesticOverseas = () => {
		if (caddie.liked_contract === null) {
			//원래는 'BOTH'다
			return (
				<div>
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
										? caddie.is_salary_tax_included
											? '세후'
											: '세전'
										: caddie.is_salary_tax_included
											? '세후'
											: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{isDomesticSelected
										? caddie.user_tour_caddie.is_weekly
											? '주급'
											: '경기당'
										: caddie.user_tour_caddie.is_weekly
											? '주급'
											: '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_tour_caddie.weekly_salary_for_KPGA
											? `${formatNumber(
													caddie.user_tour_caddie.weekly_salary_for_KPGA,
												)} 원`
											: `${formatNumber(
													caddie.user_tour_caddie.weekly_salary_for_KPGA,
												)} 원`
										: caddie.user_tour_caddie.weekly_salary_for_KPGA
											? `${formatNumber(
													caddie.user_tour_caddie.weekly_salary_for_KPGA,
												)} 원`
											: `${formatNumber(
													caddie.user_tour_caddie.weekly_salary_for_KPGA,
												)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_tour_caddie.is_weekly
											? '주급'
											: '경기당'
										: caddie.user_tour_caddie.is_weekly
											? '주급'
											: '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? caddie.user_tour_caddie.is_incentive_tax_included
											? '세후'
											: '세전'
										: caddie.user_tour_caddie.is_incentive_tax_included
											? '세후'
											: '세전'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{/*{isDomesticSelected
										? `${caddie.preferredContract.domestic.incentiveForWinning}%`
										: `${caddie.preferredContract.overseas.incentiveForWinning}%`}*/}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{isDomesticSelected ? '제주도 지원금' : '해외대회 지원금'}
								</div>
								<div className={styles.classItemValue}>
									{isDomesticSelected
										? `${formatNumber(
												caddie.user_tour_caddie.expense_reimbursement_jeju,
											)} 원`
										: `${formatNumber(
												caddie.user_tour_caddie.expense_reimbursement_jeju,
											)}%`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>{caddie.detail}</div>
						</div>
					</div>
				</div>
			)
		} else if (caddie.liked_contract === 'DOMESTIC') {
			return (
				<div>
					<div className={styles.domesticOverseas}>
						<div className={`${styles.domesticOverseasIcon}`}>국내</div>
					</div>
					<div className={styles.domesticOverseasContent}>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>세금포함여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_tour_caddie.is_salary_tax_included
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{caddie.user_tour_caddie.is_weekly ? '주급' : '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{caddie.user_tour_caddie.is_weekly
										? `${formatNumber(
												caddie.user_tour_caddie.weekly_salary_for_KPGA,
											)} 원`
										: `${formatNumber(
												caddie.user_tour_caddie.weekly_salary_for_KPGA,
											)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{caddie.user_tour_caddie.weekly_salary_for_KPGA
										? '주급'
										: '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{caddie.user_tour_caddie.weekly_salary_for_KPGA
										? '세후'
										: '세전'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{`${caddie.user_tour_caddie.weekly_salary_for_KPGA}%`}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>{'제주도 지원금'}</div>
								<div className={styles.classItemValue}>
									{`${formatNumber(caddie.user_tour_caddie.expense_reimbursement_jeju)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>
								{caddie.user_tour_caddie.club}
							</div>
						</div>
					</div>
				</div>
			)
		} else if (caddie.liked_contract === 'OVERSEAS') {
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
									{caddie.preferredContract.overseas.isTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>
									{caddie.preferredContract.overseas.isWeekly ? '주급' : '경기당'}
								</div>
								<div className={styles.classItemValue}>
									{caddie.preferredContract.overseas.isWeekly
										? `${formatNumber(
												caddie.preferredContract.overseas.weeklySalary,
											)} 원`
										: `${formatNumber(
												caddie.preferredContract.overseas.salaryPerGame,
											)} 원`}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>임금지급방식</div>
								<div className={styles.classItemValue}>
									{caddie.preferredContract.overseas.isWeekly ? '주급' : '경기당'}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>인센티브 세금포함 여부</div>
								<div className={styles.classItemValue}>
									{caddie.preferredContract.overseas.isIncentiveTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
						</div>
						<div className={styles.class1}>
							<div className={styles.classItemLeft}>
								<div className={styles.classItemLabel}>우승 인센티브</div>
								<div className={styles.classItemValue}>
									{`${caddie.preferredContract.overseas.incentiveForWinning}%`}
								</div>
							</div>
							<div className={styles.classItemRight}>
								<div className={styles.classItemLabel}>{'해외대회 지원금'}</div>
								<div className={styles.classItemValue}>
									{`${formatNumber(caddie.preferredContract.overseas.overseasSupport)}%`}
								</div>
							</div>
						</div>
						<div className={styles.detail}>
							<div className={styles.detailLabel}>기타</div>
							<div className={styles.detailContent}>{caddie.detail}</div>
						</div>
					</div>
				</>
			)
		}
		return null
	}

	const defineMainTitleContent = () => {
		// Determine type based on user_type
		const typeOfCaddie = caddie.user_type === 'tourCaddie' ? '투어' : '하우스'
		// Employment year and club come from user_tour_caddie
		const currentYear = new Date().getFullYear()
		const years = currentYear - caddie.user_tour_caddie.employment_year
		const club = caddie.user_tour_caddie.club
		return `${typeOfCaddie} / ${caddie.name} / ${years}년 / ${club}`
	}

	const defineSemiTitleContent = () => {
		let semiTitleContent = ''
		caddie.career.map((career, index) => {
			if (index === 0) {
				let tempSentence = ''
				tempSentence = tempSentence.concat(career.tourTitle)

				if (career.rank === '1위') {
					tempSentence = tempSentence.concat(' 우승')
				} else {
					// 숫자 추출 (예: "2위" -> 2, "10위" -> 10)
					const rankNumber = parseInt(career.rank.match(/\d+/)[0])
					tempSentence = tempSentence.concat(` TOP ${rankNumber}`)
				}
				semiTitleContent = semiTitleContent.concat(tempSentence)
			} else {
				let tempSentence = ' / '
				tempSentence = tempSentence.concat(career.tourTitle)

				if (career.rank === '1위') {
					tempSentence = tempSentence.concat(' 우승')
				} else {
					// 숫자 추출 (예: "2위" -> 2, "10위" -> 10)
					const rankNumber = parseInt(career.rank.match(/\d+/)[0])
					tempSentence = tempSentence.concat(` TOP ${rankNumber}`)
				}
				semiTitleContent = semiTitleContent.concat(tempSentence)
			}
		})

		return semiTitleContent
	}

	const renderDisplayIcon = () => {
		return (
			<>
				{caddie.preferredContract.domestic && (
					<>
						<div className={styles.displayIcon}>
							{caddie.preferredContract.domestic.isWeekly ? '주급' : '경기당'}
						</div>
						{caddie.preferredContract.domestic.isWeekly ? (
							<div className={styles.displayIcon}>
								{`${formatNumber(caddie.preferredContract.domestic.weeklySalary)} 원`}
							</div>
						) : (
							<div className={styles.displayIcon}>
								{`${formatNumber(caddie.preferredContract.domestic.salaryPerGame)} 원`}
							</div>
						)}
					</>
				)}
				{!caddie.preferredContract.domestic && caddie.preferredContract.overseas && (
					<>
						<div className={styles.displayIcon}>
							{caddie.preferredContract.overseas.isWeekly ? '주급' : '경기당'}
						</div>
						{caddie.preferredContract.overseas.isWeekly ? (
							<div className={styles.displayIcon}>
								{`${formatNumber(caddie.preferredContract.overseas.weeklySalary)} 원`}
							</div>
						) : (
							<div className={styles.displayIcon}>
								{`${formatNumber(caddie.preferredContract.overseas.salaryPerGame)} 원`}
							</div>
						)}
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
