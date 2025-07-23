import React, { useState, useEffect } from 'react'
import axios from 'axios'
import styles from './SuggestManagementDetailView.module.scss'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import { StarIcon as StarIconOutline } from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'
import OfferModal from './OfferModal'

export const SuggestManagementDetailView = () => {
	const [suggestManagementDetail, setSuggestManagementDetail] = useState(null)
	const [itemStatus, setItemStatus] = useState(null)
	const [isFavorite, setIsFavorite] = useState(false)
	const [profileDetail, setProfileDetail] = useState('') // 추가
	const [offerModalOpen, setOfferModalOpen] = useState(false)
	const navigate = useNavigate()
	const [tabStatus, setTabStatus] = useState('offerContract')
	const [category, setCategory] = useState([])
	const [contractStartDate, setContractStartDate] = useState(null)
	const [contractEndDate, setContractEndDate] = useState(null)
	const [isOverseasTourIncluded, setIsOverseasTourIncluded] = useState(false)
	const [domesticOverseasSwapContent, setDomesticOverseasSwapContent] = useState(true)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	useEffect(() => {
		if (suggestManagementDetail?.tour?.length > 0) {
			setIsOverseasTourIncluded(
				suggestManagementDetail?.tour.some(
					(tour) => tour.tour.region === 'INTERNATIONAL' || tour.tour.region === 'BOTH',
				),
			)
		}
	}, [suggestManagementDetail])

	useEffect(() => {
		const processTourDataCategory = (selectedToursData) => {
			if (!selectedToursData || selectedToursData.length === 0) return []

			// 투어 타입별 집합 (중복 제거)
			const types = [...new Set(selectedToursData.map((tour) => tour.tour.tourCategory))]

			setCategory(types)
		}
		processTourDataCategory(suggestManagementDetail?.tour)
	}, [suggestManagementDetail])

	useEffect(() => {
		const fetchSuggestManagementDetail = async () => {
			const offerId = sessionStorage.getItem('suggestManagementTargetOfferId')
			const response = await axios.get(`${API_ENDPOINT}/contract/offer/${offerId}`)
			console.log('response:', response.data)
			setSuggestManagementDetail(response.data)
		}
		fetchSuggestManagementDetail()
	}, [])

	useEffect(() => {
		if (suggestManagementDetail?.tour && suggestManagementDetail?.tour.length > 0) {
			// 시작날짜가 가장 이른 것 찾기
			const earliestStartDate = suggestManagementDetail?.tour.reduce((earliest, tour) => {
				return tour.tour.started_at < earliest ? tour.tour.started_at : earliest
			}, suggestManagementDetail?.tour[0].tour.started_at)

			// 끝날짜가 가장 늦은 것 찾기
			const latestEndDate = suggestManagementDetail?.tour.reduce((latest, tour) => {
				return tour.tour.ended_at > latest ? tour.tour.ended_at : latest
			}, suggestManagementDetail?.tour[0].tour.ended_at)

			setContractStartDate(earliestStartDate)
			setContractEndDate(latestEndDate)
		}
	}, [suggestManagementDetail])

	useEffect(() => {
		const determineProfileDetail = async () => {
			let profileDetail = ''
			let tourCaddieInfo = null
			let careerYear = null

			if (suggestManagementDetail?.user?.user_type === 'tourCaddie') {
				try {
					const all_tourCaddieInfo = await axios.get(`${API_ENDPOINT}/users/tourcaddie`)
					tourCaddieInfo = all_tourCaddieInfo.data.find(
						(tourCaddie) => tourCaddie.id === suggestManagementDetail?.user?.id,
					)
					console.log('all_tourCaddieInfo:', all_tourCaddieInfo)
					console.log('tourCaddieInfo:', tourCaddieInfo)
					profileDetail = '투어'

					if (tourCaddieInfo.user_tour_caddie.career_level === 'OVER_TEN') {
						careerYear = '10년 이상'
					} else if (tourCaddieInfo.user_tour_caddie.career_level === 'ONE_TO_THREE') {
						careerYear = '1년 ~ 3년차'
					} else if (tourCaddieInfo.user_tour_caddie.career_level === 'FOUR_TO_SIX') {
						careerYear = '4년 ~ 6년차'
					} else if (tourCaddieInfo.user_tour_caddie.career_level === 'SEVEN_TO_TEN') {
						careerYear = '7년 ~ 10년차'
					} else if (tourCaddieInfo.user_tour_caddie.career_level === 'NEWBIE') {
						careerYear = '신입'
					}
				} catch (error) {
					console.log('error:', error)
				}
			}
			const name = suggestManagementDetail?.user?.name
			profileDetail += ` / ${name}`
			if (careerYear) profileDetail += ` / ${careerYear}`
			const association = tourCaddieInfo?.user_tour_caddie?.agency_name
			if (association) profileDetail += ` / ${association}`
			console.log('profileDetail:', profileDetail)
			setProfileDetail(profileDetail)
		}
		if (suggestManagementDetail) {
			determineProfileDetail()
		}
	}, [suggestManagementDetail])

	useEffect(() => {
		const updateItemStatus = () => {
			if (suggestManagementDetail?.offer?.contract_status === 'PRE') {
				setItemStatus('대기중')
			} else if (suggestManagementDetail?.offer?.contract_status === 'PROCEEDING') {
				setItemStatus('협상중')
			} else if (suggestManagementDetail?.offer?.contract_status === 'REFUSE') {
				setItemStatus('거절된 제안')
			} else if (suggestManagementDetail?.offer?.contract_status === 'CANCEL') {
				setItemStatus('취소됨')
			} else if (suggestManagementDetail?.offer?.contract_status === 'ACCEPT') {
				setItemStatus('수락됨')
			}
		}
		updateItemStatus()
		console.log('itemStatus:', itemStatus)
	}, [suggestManagementDetail])

	useEffect(() => {
		console.log('suggestManagementDetail:', suggestManagementDetail)
	}, [suggestManagementDetail])

	const formatYear = (dateString) => {
		if (!dateString) return ''
		// YYYY-MM-DD 형식에서 YYYY를 YY로 변환 (앞 두 글자 제거)
		return dateString.replace(/^\d{2}(\d{2}-)/, '$1')
	}

	const formatNumber = (num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	const sortIncentiveSettings = (incentiveSettings) => {
		if (!incentiveSettings || !Array.isArray(incentiveSettings)) {
			return []
		}

		const sorted = incentiveSettings.sort((a, b) => {
			// startRank가 null이나 undefined인 경우 처리
			const aRank = a.startRank || 999
			const bRank = b.startRank || 999
			return aRank - bRank
		})

		return sorted
	}

	const renderDisplayIcon = () => {
		return (
			<>
				{suggestManagementDetail?.offer?.contract_type === 'single' && (
					<div className={styles.displayIcon}>단기 계약(1경기)</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'long_term' && (
					<div className={styles.displayIcon}>
						장기 계약({suggestManagementDetail.tour.length}경기)
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'year_first_half' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(상반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'year_second_half' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(하반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.offer?.contract_type === 'both' && (
					<div className={styles.displayIcon}>
						기간계약
						{suggestManagementDetail.tour.length === 0
							? '(상반기/하반기)'
							: '(' + suggestManagementDetail.tour.length + '경기' + ')'}
					</div>
				)}
				{suggestManagementDetail?.domesticContract !== null && (
					<React.Fragment>
						<div className={styles.displayIcon}>
							{suggestManagementDetail?.domesticContract.payrollCycles ===
							'weekly' ? (
								<div>주급</div>
							) : (
								<div>일시불제</div>
							)}
						</div>
						<div className={styles.displayIcon}>
							{suggestManagementDetail?.domesticContract.weeklySalaryCutThrough.toLocaleString() +
								' 원'}
						</div>
					</React.Fragment>
				)}
				{suggestManagementDetail?.domesticContract === null &&
					suggestManagementDetail?.overseasContract !== null && (
						<React.Fragment>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.overseasContract.payrollCycles ===
								'weekly' ? (
									<div>주급</div>
								) : (
									<div>일시불제</div>
								)}
							</div>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.overseasContract.weeklySalaryCutThrough.toLocaleString() +
									' 원'}
							</div>
						</React.Fragment>
					)}
				{suggestManagementDetail?.domesticContract === null &&
					suggestManagementDetail?.overseasContract === null && (
						<React.Fragment>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.termContract.payrollCycles ===
								'weekly' ? (
									<div>주급</div>
								) : (
									<div>일시불제</div>
								)}
							</div>
							<div className={styles.displayIcon}>
								{suggestManagementDetail?.termContract.salaryAmountForPeriod.toLocaleString() +
									' 원'}
							</div>
						</React.Fragment>
					)}
			</>
		)
	}

	return (
		<div className={styles.suggestManagementDetailViewContainer}>
			<div className={styles.backButton} onClick={() => navigate(-1)}>
				<ArrowLeftIcon className={styles.backButtonIcon} />
				뒤로
			</div>
			<div className={styles.suggestManagementDetailCardContainer}>
				<div className={styles.suggestManagementDetailCardHeader}>
					<div className={styles.suggestManagementDetailCardHeaderContent}>
						<div className={styles.creationDate}>
							{suggestManagementDetail?.offer?.created_at.slice(0, 10)}
						</div>
						<div className={styles.headerStatus}>
							{itemStatus !== '거절된 제안' && (
								<div className={styles.itemStatus}>{itemStatus}</div>
							)}
							{itemStatus === '거절된 제안' && (
								<div className={styles.itemStatus + ' ' + styles.itemStatusRefuse}>
									{itemStatus}
								</div>
							)}
							<div className={styles.favorite}>
								{isFavorite ? (
									<StarIconSolid
										className={
											styles.favoriteIcon + ' ' + styles.favoriteIconSolid
										}
										onClick={() => setIsFavorite(!isFavorite)}
									/>
								) : (
									<StarIconOutline
										className={styles.favoriteIcon}
										onClick={() => setIsFavorite(!isFavorite)}
									/>
								)}
							</div>
						</div>
					</div>
				</div>
				<div className={styles.suggestManagementDetailCardMainContainer}>
					<div className={styles.profileDetail}>프로필 상세</div>
					<div className={styles.mainContent}>
						<div className={styles.profileImageArea}>
							<img
								src={suggestManagementDetail?.user?.profile_type}
								alt="profileImage"
								className={styles.profileImage}
							/>
						</div>
						<div className={styles.profileDetailArea}>{profileDetail}</div>
					</div>
					<div className={styles.displayIconContainer}>{renderDisplayIcon()}</div>
				</div>
				<div className={styles.tabContainer}>
					<div
						className={
							tabStatus === 'offerContract'
								? styles.tabItem + ' ' + styles.tabItemActive
								: styles.tabItem
						}
						onClick={() => {
							setTabStatus('offerContract')
							setOfferModalOpen(true)
						}}>
						계약 제안하기
					</div>
					<div
						className={
							tabStatus === 'reNegotiation'
								? styles.tabItem + ' ' + styles.tabItemActive
								: styles.tabItem
						}
						onClick={() => setTabStatus('reNegotiation')}>
						조건 재협상하기
					</div>
					<div
						className={
							tabStatus === 'refuse'
								? styles.tabItem + ' ' + styles.tabItemActive
								: styles.tabItem
						}
						onClick={() => setTabStatus('refuse')}>
						거절하기
					</div>
				</div>
			</div>
			<div className={styles.senderHello}></div>
			<div className={styles.basicContractInfoHeader}>기본 계약정보</div>
			<div className={styles.basicContractInfoTourType}>
				<div className={styles.basicLabel}>투어종류</div>
				<div className={styles.basicContent}>
					{category?.length === 1 ? category[0] : category?.join(', ')}
					{/* {category?.length === 0 && '미정'} */}
				</div>
			</div>
			<div className={styles.basicContractInfoContractType}>
				<div className={styles.basicLabel}>계약유형</div>
				<div className={styles.basicContent}>
					{suggestManagementDetail?.offer?.contract_type === 'single'
						? '단기계약'
						: suggestManagementDetail?.offer?.contract_type === 'long_term'
							? '장기계약'
							: '기간계약'}
				</div>
			</div>
			<div
				className={
					// suggestManagementDetail?.termContract !== null
					// 	? styles.generalContractPeriodContainer
					// 	: styles.nonGeneralContractPeriodContainer
					styles.periodContainer
				}>
				<div className={styles.periodLabel}>계약기간</div>
				<div className={styles.periodContent}>
					{suggestManagementDetail?.termContract !== null &&
					suggestManagementDetail?.offer?.contract_type === 'both'
						? '상반기 / 하반기'
						: suggestManagementDetail?.offer?.contract_type === 'year_first_half'
							? '상반기'
							: suggestManagementDetail?.offer?.contract_type === 'year_second_half'
								? '하반기'
								: ''}
					{suggestManagementDetail?.termContract === null &&
						suggestManagementDetail?.tour?.length > 0 && (
							<>
								{formatYear(contractStartDate).slice(0, 8)} ~{' '}
								{formatYear(contractEndDate).slice(0, 8)}
							</>
						)}
				</div>
			</div>
			<div className={styles.tourListContainer}>
				<div className={styles.tourListLabel}>대회목록</div>
				<div className={styles.tourListContent}>
					{(!suggestManagementDetail?.tour ||
						suggestManagementDetail?.tour.length === 0) &&
						'미정'}
					{suggestManagementDetail?.tour?.length > 0 &&
						suggestManagementDetail?.tour.map((tour, index) => (
							<div key={index} className={styles.tourListItemContainer}>
								<div className={styles.tourListItemIndex}>({index + 1})</div>
								<div className={styles.tourListItemMain}>
									<div className={styles.tourName}>{tour.tour.name}</div>
									<div className={styles.tourDate}>
										{formatYear(tour.tour.started_at).slice(0, 8)} ~{' '}
										{formatYear(tour.tour.ended_at).slice(0, 8)}
									</div>
								</div>
							</div>
						))}
				</div>
			</div>
			<div className={styles.isOverSeasTourIncludeContainer}>
				<div className={styles.isOverSeasTourIncludeLabel}>해외 대회 포함 여부</div>
				<div className={styles.isOverSeasTourIncludeContent}>
					{isOverseasTourIncluded ? '해외대회 포함' : '해외대회 미포함'}
				</div>
			</div>
			<div className={styles.detailContractHeader}>상세 계약정보</div>
			{suggestManagementDetail?.termContract !== null && (
				<>
					<div className={styles.applyTaxContainer}>
						<div className={styles.applyTaxLabel}>세금 적용 여부</div>
						<div className={styles.applyTaxContent}>
							{!suggestManagementDetail?.termContract.isSalaryTaxIncluded
								? '세전'
								: '세후'}
						</div>
					</div>
					<div className={styles.payPeriodContainer}>
						<div className={styles.payPeriodLabel}>임금 지급 주기</div>
						<div className={styles.payPeriodContent}>
							{suggestManagementDetail?.termContract.payrollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</div>
					</div>
					<div className={styles.periodSalaryContainer}>
						<div className={styles.periodSalaryLabel}>기간 급여액</div>
						<div className={styles.periodSalaryContent}>
							{formatNumber(
								suggestManagementDetail?.termContract.salaryAmountForPeriod,
							)}{' '}
							원
						</div>
					</div>
					<div className={styles.incentiveOptionContainer}>
						<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
						<div className={styles.incentiveOptionContent}>
							{suggestManagementDetail?.termContract.prizeType === 'displayed'
								? '세전'
								: '세후 '}
						</div>
					</div>
					<div className={styles.incentiveSettingsContainer}>
						<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
						<div className={styles.incentiveSettingsContent}>
							{sortIncentiveSettings(
								suggestManagementDetail?.termContract.incentives,
							).map((setting, mapIndex) => {
								if (setting.percentage === null && setting.endRank === null)
									return null
								console.log('setting:', setting, 'mapIndex:', mapIndex)
								const displayRank =
									mapIndex === 0 || setting.startRank === 1
										? '우승 : '
										: setting.startRank +
											(setting.endRank !== null
												? setting.endRank === 0
													? ` ~ CUT :  `
													: ` ~ ${setting.endRank} :  `
												: '~ ')
								const displayPercentage =
									setting.percentage !== null
										? `  ${setting.percentage}%`
										: '미입력'
								return (
									<div
										key={setting.index}
										className={styles.incentiveDisplayItem}>
										<div>{displayRank}</div>
										<div>{displayPercentage}</div>
									</div>
								)
							})}
						</div>
					</div>
					<div className={styles.wearSponserHatContainer}>
						<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
						<div className={styles.wearSponserHatContent}>
							{suggestManagementDetail?.termContract.wearSponsoredHat
								? '착용'
								: '미착용'}
						</div>
					</div>
				</>
			)}
			{suggestManagementDetail?.domesticContract !== null &&
				suggestManagementDetail?.overseasContract !== null && (
					<>
						<div className={styles.domesticOverseasSwapContainer}>
							<button
								className={
									domesticOverseasSwapContent
										? styles.seeDomesticChosen
										: styles.seeDomesticUnchosen
								}
								onClick={() => setDomesticOverseasSwapContent((prev) => !prev)}>
								국내
							</button>
							<button
								className={
									domesticOverseasSwapContent
										? styles.seeOverseasUnchosen
										: styles.seeOverseasChosen
								}
								onClick={() => setDomesticOverseasSwapContent((prev) => !prev)}>
								해외
							</button>
						</div>
						{domesticOverseasSwapContent && (
							<>
								<div className={styles.applyTaxContainer}>
									<div className={styles.applyTaxLabel}>세금 적용 여부</div>
									<div className={styles.applyTaxContent}>
										{suggestManagementDetail?.domesticContract
											.isSalaryTaxIncluded
											? '세전'
											: '세후'}
									</div>
								</div>
								<div className={styles.payPeriodContainer}>
									<div className={styles.payPeriodLabel}>임금 지급 주기</div>
									<div className={styles.payPeriodContent}>
										{suggestManagementDetail?.domesticContract.payrollCycles ===
										'weekly'
											? '주급'
											: '일시불제'}
									</div>
								</div>
								<div className={styles.cutPassContainer}>
									<div className={styles.cutPassLabel}>컷통과</div>
									<div className={styles.cutPassContent}>
										{formatNumber(
											suggestManagementDetail?.domesticContract
												.weeklySalaryCutThrough,
										)}{' '}
										원
									</div>
								</div>
								<div className={styles.cutOutContainer}>
									<div className={styles.cutOutLabel}>컷아웃</div>
									<div className={styles.cutOutContent}>
										{formatNumber(
											suggestManagementDetail?.domesticContract
												.weeklySalaryCutFail,
										)}{' '}
										원
									</div>
								</div>
								<div className={styles.incentiveOptionContainer}>
									<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
									<div className={styles.incentiveOptionContent}>
										{suggestManagementDetail?.domesticContract.prizeType ===
										'displayed'
											? '세전'
											: '세후 '}
									</div>
								</div>
								<div className={styles.incentiveSettingsContainer}>
									<div className={styles.incentiveSettingsLabel}>
										인센티브 금액
									</div>
									<div className={styles.incentiveSettingsContent}>
										{sortIncentiveSettings(
											suggestManagementDetail?.domesticContract.incentives,
										).map((setting, mapIndex) => {
											if (
												setting.percentage === null &&
												setting.endRank === null
											)
												return null
											const displayRank =
												mapIndex === 0
													? '우승 : '
													: setting.startRank +
														(setting.endRank !== null
															? setting.endRank === 0
																? ` ~ CUT :  `
																: ` ~ ${setting.endRank} :  `
															: '~ ')
											const displayPercentage =
												setting.percentage !== null
													? `  ${setting.percentage}%`
													: '미입력'
											return (
												<div
													key={setting.index}
													className={styles.incentiveDisplayItem}>
													<div>{displayRank}</div>
													<div>{displayPercentage}</div>
												</div>
											)
										})}
									</div>
								</div>
								<div className={styles.wearSponserHatContainer}>
									<div className={styles.wearSponserHatLabel}>
										스폰서 모자 착용 여부
									</div>
									<div className={styles.wearSponserHatContent}>
										{suggestManagementDetail?.domesticContract.wearSponsoredHat
											? '착용'
											: '미착용'}
									</div>
								</div>
							</>
						)}
						{!domesticOverseasSwapContent && (
							<>
								<div className={styles.applyTaxContainer}>
									<div className={styles.applyTaxLabel}>세금 적용 여부</div>
									<div className={styles.applyTaxContent}>
										{!suggestManagementDetail?.overseasContract
											.isSalaryTaxIncluded
											? '세전'
											: '세후'}
									</div>
								</div>
								<div className={styles.payPeriodContainer}>
									<div className={styles.payPeriodLabel}>임금 지급 주기</div>
									<div className={styles.payPeriodContent}>
										{suggestManagementDetail?.overseasContract.payrollCycles ===
										'weekly'
											? '주급'
											: '일시불제'}
									</div>
								</div>
								<div className={styles.cutPassContainer}>
									<div className={styles.cutPassLabel}>컷통과</div>
									<div className={styles.cutPassContent}>
										{formatNumber(
											suggestManagementDetail?.overseasContract
												.weeklySalaryCutThrough,
										)}{' '}
										원
									</div>
								</div>
								<div className={styles.cutOutContainer}>
									<div className={styles.cutOutLabel}>컷아웃</div>
									<div className={styles.cutOutContent}>
										{formatNumber(
											suggestManagementDetail?.overseasContract
												.weeklySalaryCutFail,
										)}{' '}
										원
									</div>
								</div>
								<div className={styles.incentiveOptionContainer}>
									<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
									<div className={styles.incentiveOptionContent}>
										{suggestManagementDetail?.overseasContract.prizeType ===
										'displayed'
											? '세전'
											: '세후 '}
									</div>
								</div>
								<div className={styles.incentiveSettingsContainer}>
									<div className={styles.incentiveSettingsLabel}>
										인센티브 금액
									</div>
									<div className={styles.incentiveSettingsContent}>
										{sortIncentiveSettings(
											suggestManagementDetail?.overseasContract.incentives,
										).map((setting, mapIndex) => {
											if (
												setting.percentage === null &&
												setting.endRank === null
											)
												return null
											const displayRank =
												mapIndex === 0
													? '우승 : '
													: setting.startRank +
														(setting.endRank !== null
															? setting.endRank === 0
																? ` ~ CUT :  `
																: ` ~ ${setting.endRank} :  `
															: '~ ')
											const displayPercentage =
												setting.percentage !== null
													? `  ${setting.percentage}%`
													: '미입력'
											return (
												<div
													key={setting.index}
													className={styles.incentiveDisplayItem}>
													<div>{displayRank}</div>
													<div>{displayPercentage}</div>
												</div>
											)
										})}
									</div>
								</div>
								<div className={styles.wearSponserHatContainer}>
									<div className={styles.wearSponserHatLabel}>
										스폰서 모자 착용 여부
									</div>
									<div className={styles.wearSponserHatContent}>
										{suggestManagementDetail?.overseasContract.wearSponsoredHat
											? '착용'
											: '미착용'}
									</div>
								</div>
							</>
						)}
					</>
				)}

			{suggestManagementDetail?.overseasContract !== null &&
				suggestManagementDetail?.domesticContract === null && (
					<>
						<div className={styles.applyTaxContainer}>
							<div className={styles.applyTaxLabel}>세금 적용 여부</div>
							<div className={styles.applyTaxContent}>
								{!suggestManagementDetail?.overseasContract.isSalaryTaxIncluded
									? '세전'
									: '세후'}
							</div>
						</div>
						<div className={styles.payPeriodContainer}>
							<div className={styles.payPeriodLabel}>임금 지급 주기</div>
							<div className={styles.payPeriodContent}>
								{suggestManagementDetail?.overseasContract.payrollCycles ===
								'weekly'
									? '주급'
									: '일시불제'}
							</div>
						</div>
						<div className={styles.cutPassContainer}>
							<div className={styles.cutPassLabel}>컷통과</div>
							<div className={styles.cutPassContent}>
								{formatNumber(
									suggestManagementDetail?.overseasContract
										.weeklySalaryCutThrough,
								)}{' '}
								원
							</div>
						</div>
						<div className={styles.cutOutContainer}>
							<div className={styles.cutOutLabel}>컷아웃</div>
							<div className={styles.cutOutContent}>
								{formatNumber(
									suggestManagementDetail?.overseasContract.weeklySalaryCutFail,
								)}{' '}
								원
							</div>
						</div>
						<div className={styles.incentiveOptionContainer}>
							<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
							<div className={styles.incentiveOptionContent}>
								{suggestManagementDetail?.overseasContract.prizeType === 'displayed'
									? '세전'
									: '세후 '}
							</div>
						</div>
						<div className={styles.incentiveSettingsContainer}>
							<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
							<div className={styles.incentiveSettingsContent}>
								{sortIncentiveSettings(
									suggestManagementDetail?.overseasContract.incentives,
								).map((setting, mapIndex) => {
									if (setting.percentage === null && setting.endRank === null)
										return null
									const displayRank =
										mapIndex === 0
											? '우승 : '
											: setting.startRank +
												(setting.endRank !== null
													? setting.endRank === 0
														? ` ~ CUT :  `
														: ` ~ ${setting.endRank} :  `
													: '~ ')
									const displayPercentage =
										setting.percentage !== null
											? `  ${setting.percentage}%`
											: '미입력'
									return (
										<div
											key={setting.index}
											className={styles.incentiveDisplayItem}>
											<div>{displayRank}</div>
											<div>{displayPercentage}</div>
										</div>
									)
								})}
							</div>
						</div>
						<div className={styles.wearSponserHatContainer}>
							<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
							<div className={styles.wearSponserHatContent}>
								{suggestManagementDetail?.overseasContract.wearSponsoredHat
									? '착용'
									: '미착용'}
							</div>
						</div>
					</>
				)}
			{suggestManagementDetail?.domesticContract !== null &&
				suggestManagementDetail?.overseasContract === null && (
					<>
						<div className={styles.applyTaxContainer}>
							<div className={styles.applyTaxLabel}>세금 적용 여부</div>
							<div className={styles.applyTaxContent}>
								{!suggestManagementDetail?.domesticContract.isSalaryTaxIncluded
									? '세전'
									: '세후'}
							</div>
						</div>
						<div className={styles.payPeriodContainer}>
							<div className={styles.payPeriodLabel}>임금 지급 주기</div>
							<div className={styles.payPeriodContent}>
								{suggestManagementDetail?.domesticContract.payrollCycles ===
								'weekly'
									? '주급'
									: '일시불제'}
							</div>
						</div>
						<div className={styles.cutPassContainer}>
							<div className={styles.cutPassLabel}>컷통과</div>
							<div className={styles.cutPassContent}>
								{formatNumber(
									suggestManagementDetail?.domesticContract
										.weeklySalaryCutThrough,
								)}{' '}
								원
							</div>
						</div>
						<div className={styles.cutOutContainer}>
							<div className={styles.cutOutLabel}>컷아웃</div>
							<div className={styles.cutOutContent}>
								{formatNumber(
									suggestManagementDetail?.domesticContract.weeklySalaryCutFail,
								)}{' '}
								원
							</div>
						</div>
						<div className={styles.incentiveOptionContainer}>
							<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
							<div className={styles.incentiveOptionContent}>
								{suggestManagementDetail?.domesticContract.prizeType === 'displayed'
									? '세전'
									: '세후 '}
							</div>
						</div>
						<div className={styles.incentiveSettingsContainer}>
							<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
							<div className={styles.incentiveSettingsContent}>
								{sortIncentiveSettings(
									suggestManagementDetail?.domesticContract.incentives,
								).map((setting, mapIndex) => {
									if (setting.percentage === null && setting.endRank === null)
										return null
									const displayRank =
										mapIndex === 0
											? '우승 : '
											: setting.startRank +
												(setting.endRank !== null
													? setting.endRank === 0
														? ` ~ CUT :  `
														: ` ~ ${setting.endRank} :  `
													: '~ ')
									const displayPercentage =
										setting.percentage !== null
											? `  ${setting.percentage}%`
											: '미입력'
									return (
										<div
											key={setting.index}
											className={styles.incentiveDisplayItem}>
											<div>{displayRank}</div>
											<div>{displayPercentage}</div>
										</div>
									)
								})}
							</div>
						</div>
						<div className={styles.wearSponserHatContainer}>
							<div className={styles.wearSponserHatLabel}>스폰서 모자 착용 여부</div>
							<div className={styles.wearSponserHatContent}>
								{suggestManagementDetail?.domesticContract.wearSponsoredHat
									? '착용'
									: '미착용'}
							</div>
						</div>
					</>
				)}
			<OfferModal
				isOpen={offerModalOpen}
				onClose={() => setOfferModalOpen(false)}
				data={suggestManagementDetail}
			/>
		</div>
	)
}
