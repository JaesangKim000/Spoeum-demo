import { XMarkIcon } from '@heroicons/react/24/solid'
import { useAuthStatus } from '../../utils'
import axios from 'axios'
import React, { useState, useCallback, useMemo } from 'react'
import { useEffect, useRef } from 'react'
import styles from './OfferModal.module.scss'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'

const OfferModal = React.memo(({ isOpen, onClose, data }) => {
	const [authStatus] = useAuthStatus()
	const [displayIconContent, setDisplayIconContent] = React.useState(null)
	const [salaryDisplayContent, setSalaryDisplayContent] = React.useState(null)
	const [domesticOverseasSwapContent, setDomesticOverseasSwapContent] = useState(true)
	const [firstLevelAgreeChecked, setFirstLevelAgreeChecked] = useState(false)
	const [secondLevelAgreeChecked, setSecondLevelAgreeChecked] = useState(false)

	const [nextButtonActivated, setNextButtonActivated] = useState(false)
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const navigate = useNavigate()

	// console.log(authStatus)

	useEffect(() => {
		if (firstLevelAgreeChecked && secondLevelAgreeChecked) {
			setNextButtonActivated(true)
		} else {
			setNextButtonActivated(false)
		}
	}, [firstLevelAgreeChecked, secondLevelAgreeChecked])

	const modalRef = useRef(null)

	const sortIncentiveSettings = useCallback((incentiveSettings) => {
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
	}, [])

	const handleClickOutside = useCallback(
		(event) => {
			// 미리보기 버튼 클릭은 무시
			if (
				(event.target.closest('button') &&
					event.target.closest('button').textContent === '미리보기') ||
				(event.target.closest('button') &&
					event.target.closest('button').textContent === '계약서 보기') ||
				event.target.closest('svg') ||
				(event.target.closest('button') &&
					event.target.closest('button').textContent === '계약 제안하기') ||
				(event.target.closest('button') &&
					event.target.closest('button').textContent === '닫기')
			) {
				return
			}

			if (modalRef.current && !modalRef.current.contains(event.target)) {
				onClose()
			}
		},
		[onClose],
	)

	useEffect(() => {
		if (isOpen) {
			document.addEventListener('mousedown', handleClickOutside)
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isOpen, handleClickOutside])

	// 천원단위 포맷팅 함수
	const formatNumber = useCallback((num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}, [])

	useEffect(() => {
		console.log('data : ', data)
	}, [data])

	// 날짜에서 년도 앞 두 글자 제거 함수
	const formatYear = useCallback((dateString) => {
		if (!dateString) return ''
		// YYYY-MM-DD 형식에서 YYYY를 YY로 변환 (앞 두 글자 제거)
		return dateString.replace(/^\d{2}(\d{2}-)/, '$1')
	}, [])

	// 투어 데이터 집합 처리 함수
	const processTourDataCategory = useCallback((selectedToursData) => {
		if (!selectedToursData || selectedToursData.length === 0) return []

		// 투어 타입별 집합 (중복 제거)
		const types = [...new Set(selectedToursData.map((tour) => tour.tour.tourCategory))]

		return types
	}, [])

	const handleOffer = async () => {
		try {
			const response = await axios.post(
				`${API_ENDPOINT}/contract/contract/from-offer/${data.offer.id}`,
				{},
				{
					headers: {
						Authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`,
					},
				},
			)

			if (response.status >= 200 && response.status < 300) {
				navigate('/')
			} else {
				console.error('Error:', response.data)
			}
		} catch (error) {
			console.error('Error:', error)
		}
	}

	const sortTourData = useCallback((tourData) => {
		if (!tourData || !Array.isArray(tourData)) {
			return []
		}

		const sorted = tourData.sort((a, b) => {
			// tour.tour.started_at 기준으로 정렬 (가장 이른 날짜가 앞에)
			const aStartDate = new Date(a.tour.started_at)
			const bStartDate = new Date(b.tour.started_at)
			return aStartDate - bStartDate
		})

		return sorted
	}, [])

	const dataForRender = useMemo(() => {
		// const { jobPostTitle, jobPostBrief } = writtenData

		const dataForOfferModal = data

		// const setMainTitle = () => {
		// 	console.log('jobPostTitle:', jobPostTitle)
		// 	console.log('jobPostContractType:', dataFromThirdPage?.contractType)

		// 	if (dataFromThirdPage?.contractType === 'short-contract') {
		// 		return '[단기계약] ' + (jobPostTitle || '제목 없음')
		// 	} else if (dataFromThirdPage?.contractType === 'long-contract') {
		// 		return '[장기계약] ' + (jobPostTitle || '제목 없음')
		// 	} else if (
		// 		dataFromThirdPage?.contractType &&
		// 		dataFromThirdPage.contractType.includes('period')
		// 	) {
		// 		return '[기간계약] ' + (jobPostTitle || '제목 없음')
		// 	}
		// 	return jobPostTitle || '제목 없음'
		// }

		// const mainTitle = setMainTitle()
		// console.log('mainTitle:', mainTitle)

		// 투어 데이터 집합 처리
		const tourCategory = processTourDataCategory(dataForOfferModal?.tour)
		// 투어 데이터 정렬 (시작일 기준)
		const sortedTourData = sortTourData(dataForOfferModal?.tour)

		const renderData = {
			// jobPostTitle: jobPostTitle,
			// jobPostBrief: jobPostBrief,
			jobPostContractType: dataForOfferModal?.contract_type,
			isOverseas:
				dataForOfferModal?.overseasContract !== null ||
				dataForOfferModal?.termContract?.isOverseasIncluded,
			isDomestic: dataForOfferModal?.domesticContract !== null,
			domesticFormData: dataForOfferModal?.domesticContract,
			overseasFormData: dataForOfferModal?.overseasContract,
			selectedToursData: sortedTourData,
			// periodType: dataForOfferModal?.termContract?.periodType,
			isGeneralContract: dataForOfferModal?.termContract !== null,
			generalFormData: dataForOfferModal?.termContract,
			// userAssociation: dataFromThirdPage?.userAssociation,

			tourCategory: tourCategory,
			// userName: authStatus?.user?.name || '',
			// mainTitle: mainTitle,
		}

		console.log('dataForRender:', renderData)

		return renderData
	}, [data, processTourDataCategory, sortTourData])

	if (!isOpen) return null

	return (
		<div
			className={styles.previewModalContainer}
			ref={modalRef}
			onClick={(e) => e.stopPropagation()}>
			<div className={styles.scrollableContent}>
				<div className={styles.title}>계약 제안하기</div>
				<div className={styles.isOfferCorrect}>
					<span>
						<span className={styles.greenName}>{`'${data.user.name}' `}</span>
						<span>님에게</span>
					</span>
					<span>계약을 제안하시겠어요?</span>
				</div>
				<div className={styles.checkPlease}>
					<div>계약 제안이 완료되면, 같은 대회가 포함되거나</div>
					<div>기간이 겹치는 다른 제안서들은 자동으로 거절돼요</div>
				</div>
				<div className={styles.viewContract}>계약서 보기</div>
				<div className={styles.basicContractInfoHeader}>기본 계약정보</div>
				<div className={styles.basicContractInfoTourType}>
					<div className={styles.basicLabel}>투어종류</div>
					<div className={styles.basicContent}>
						{dataForRender.tourCategory?.length === 1
							? dataForRender.tourCategory[0]
							: dataForRender.tourCategory?.join(' , ')}
					</div>
				</div>
				<div className={styles.basicContractInfoContractType}>
					<div className={styles.basicLabel}>계약유형</div>
					<div className={styles.basicContent}>
						{dataForRender.jobPostContractType === 'single'
							? '단기계약'
							: dataForRender.jobPostContractType === 'long_term'
								? '장기계약'
								: '기간계약'}
					</div>
				</div>
				<div
					className={
						dataForRender.isGeneralContract
							? styles.generalContractPeriodContainer
							: styles.nonGeneralContractPeriodContainer
					}>
					<div className={styles.periodLabel}>계약기간</div>
					<div className={styles.periodContent}>
						{dataForRender.isGeneralContract && data?.offer?.contract_type === 'both'
							? '상반기 / 하반기'
							: data?.offer?.contract_type === 'year_first_half'
								? '상반기'
								: data?.offer?.contract_type === 'year_second_half'
									? '하반기'
									: ''}
						{!dataForRender.isGeneralContract &&
							dataForRender.selectedToursData?.length > 0 && (
								<>
									{dataForRender.selectedToursData[0]?.tour.started_at.slice(
										0,
										10,
									)}{' '}
									~ <br />
									{dataForRender.selectedToursData[
										dataForRender.selectedToursData.length - 1
									]?.tour.ended_at.slice(0, 10)}
								</>
							)}
					</div>
				</div>
				<div className={styles.tourListContainer}>
					<div className={styles.tourListLabel}>대회목록</div>
					<div className={styles.tourListContent}>
						{(!dataForRender.selectedToursData ||
							dataForRender.selectedToursData.length === 0) &&
							'미정'}
						{dataForRender.selectedToursData?.length > 0 &&
							dataForRender.selectedToursData.map((tour, index) => (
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
						{dataForRender.isOverseas ? '해외대회 포함' : '해외대회 미포함'}
					</div>
				</div>
				<div className={styles.detailContractHeader}>상세 계약정보</div>
				{dataForRender.isGeneralContract && (
					<>
						<div className={styles.applyTaxContainer}>
							<div className={styles.applyTaxLabel}>세금 적용 여부</div>
							<div className={styles.applyTaxContent}>
								{dataForRender.generalFormData?.isSalaryTaxIncluded
									? '세후'
									: '세전'}
							</div>
						</div>
						<div className={styles.payPeriodContainer}>
							<div className={styles.payPeriodLabel}>임금 지급 주기</div>
							<div className={styles.payPeriodContent}>
								{dataForRender.generalFormData?.payrollCycles === 'weekly'
									? '주급'
									: '일시불제'}
							</div>
						</div>
						<div className={styles.periodSalaryContainer}>
							<div className={styles.periodSalaryLabel}>기간 급여액</div>
							<div className={styles.periodSalaryContent}>
								{formatNumber(dataForRender.generalFormData?.salaryAmountForPeriod)}{' '}
								원
							</div>
						</div>
						<div className={styles.incentiveOptionContainer}>
							<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
							<div className={styles.incentiveOptionContent}>
								{dataForRender.generalFormData?.prizeType === 'displayed'
									? '세전'
									: '세후 '}
							</div>
						</div>
						<div className={styles.incentiveSettingsContainer}>
							<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
							<div className={styles.incentiveSettingsContent}>
								{sortIncentiveSettings(
									dataForRender.generalFormData?.incentives,
								).map((setting) => {
									if (setting.percentage === null && setting.end === null)
										return null
									const displayRank =
										setting.endRank === 1
											? '우승 : '
											: setting.startRank +
												(setting.endRank !== null
													? setting.endRank === 0
														? ' ~ CUT :  '
														: ` ~ ${setting.endRank} :  `
													: '~ ')
									const displayPercentage =
										setting.percentage !== null
											? `  ${setting.percentage}%`
											: '미입력'
									return (
										<div
											key={setting.id}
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
								{dataForRender.generalFormData?.wearSponsoredHat
									? '착용'
									: '미착용'}
							</div>
						</div>
					</>
				)}
				{dataForRender.isDomestic &&
					dataForRender.isOverseas &&
					!dataForRender.isGeneralContract &&
					dataForRender.domesticFormData &&
					dataForRender.overseasFormData && (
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
											{dataForRender.domesticFormData?.isSalaryTaxIncluded
												? '세후'
												: '세전'}
										</div>
									</div>
									<div className={styles.payPeriodContainer}>
										<div className={styles.payPeriodLabel}>임금 지급 주기</div>
										<div className={styles.payPeriodContent}>
											{dataForRender.domesticFormData?.payrollCycles ===
											'weekly'
												? '주급'
												: '일시불제'}
										</div>
									</div>
									<div className={styles.cutPassContainer}>
										<div className={styles.cutPassLabel}>컷통과</div>
										<div className={styles.cutPassContent}>
											{formatNumber(
												dataForRender.domesticFormData
													?.weeklySalaryCutThrough,
											)}{' '}
											원
										</div>
									</div>
									<div className={styles.cutOutContainer}>
										<div className={styles.cutOutLabel}>컷아웃</div>
										<div className={styles.cutOutContent}>
											{formatNumber(
												dataForRender.domesticFormData?.weeklySalaryCutFail,
											)}{' '}
											원
										</div>
									</div>
									<div className={styles.incentiveOptionContainer}>
										<div className={styles.incentiveOptionLabel}>
											인센티브 방식
										</div>
										<div className={styles.incentiveOptionContent}>
											{dataForRender.domesticFormData?.prizeType ===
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
												dataForRender.domesticFormData?.incentives,
											).map((setting) => {
												if (
													setting.percentage === null &&
													setting.endRank === null
												)
													return null
												const displayRank =
													setting.endRank === 1
														? '우승 : '
														: setting.startRank +
															(setting.endRank !== null
																? setting.endRank === 0
																	? ' ~ CUT :  '
																	: ` ~ ${setting.endRank} :  `
																: '~ ')
												const displayPercentage =
													setting.percentage !== null
														? `  ${setting.percentage}%`
														: '미입력'
												return (
													<div
														key={setting.id}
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
											{dataForRender.domesticFormData?.wearSponsoredHat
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
											{dataForRender.overseasFormData?.isSalaryTaxIncluded
												? '세후'
												: '세전'}
										</div>
									</div>
									<div className={styles.payPeriodContainer}>
										<div className={styles.payPeriodLabel}>임금 지급 주기</div>
										<div className={styles.payPeriodContent}>
											{dataForRender.overseasFormData?.payrollCycles ===
											'weekly'
												? '주급'
												: '일시불제'}
										</div>
									</div>
									<div className={styles.cutPassContainer}>
										<div className={styles.cutPassLabel}>컷통과</div>
										<div className={styles.cutPassContent}>
											{formatNumber(
												dataForRender.overseasFormData
													?.weeklySalaryCutThrough,
											)}{' '}
											원
										</div>
									</div>
									<div className={styles.cutOutContainer}>
										<div className={styles.cutOutLabel}>컷아웃</div>
										<div className={styles.cutOutContent}>
											{formatNumber(
												dataForRender.overseasFormData?.weeklySalaryCutFail,
											)}{' '}
											원
										</div>
									</div>
									<div className={styles.incentiveOptionContainer}>
										<div className={styles.incentiveOptionLabel}>
											인센티브 방식
										</div>
										<div className={styles.incentiveOptionContent}>
											{dataForRender.overseasFormData?.prizeType ===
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
												dataForRender.overseasFormData?.incentives,
											).map((setting) => {
												if (
													setting.percentage === null &&
													setting.endRank === null
												)
													return null
												const displayRank =
													setting.endRank === 1
														? '우승 : '
														: setting.startRank +
															(setting.endRank !== null
																? setting.endRank === 0
																	? ' ~ CUT :  '
																	: ` ~ ${setting.endRank} :  `
																: '~ ')
												const displayPercentage =
													setting.percentage !== null
														? `  ${setting.percentage}%`
														: '미입력'
												return (
													<div
														key={setting.id}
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
											{dataForRender.overseasFormData?.wearSponsoredHat
												? '착용'
												: '미착용'}
										</div>
									</div>
								</>
							)}
						</>
					)}

				{dataForRender.isOverseas &&
					!dataForRender.isGeneralContract &&
					dataForRender.overseasFormData &&
					!(dataForRender.isDomestic && dataForRender.isOverseas) && (
						<>
							<div className={styles.applyTaxContainer}>
								<div className={styles.applyTaxLabel}>세금 적용 여부</div>
								<div className={styles.applyTaxContent}>
									{dataForRender.overseasFormData?.isSalaryTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.payPeriodContainer}>
								<div className={styles.payPeriodLabel}>임금 지급 주기</div>
								<div className={styles.payPeriodContent}>
									{dataForRender.overseasFormData?.payrollCycles === 'weekly'
										? '주급'
										: '일시불제'}
								</div>
							</div>
							<div className={styles.cutPassContainer}>
								<div className={styles.cutPassLabel}>컷통과</div>
								<div className={styles.cutPassContent}>
									{formatNumber(
										dataForRender.overseasFormData?.weeklySalaryCutThrough,
									)}{' '}
									원
								</div>
							</div>
							<div className={styles.cutOutContainer}>
								<div className={styles.cutOutLabel}>컷아웃</div>
								<div className={styles.cutOutContent}>
									{formatNumber(
										dataForRender.overseasFormData?.weeklySalaryCutFail,
									)}{' '}
									원
								</div>
							</div>
							<div className={styles.incentiveOptionContainer}>
								<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
								<div className={styles.incentiveOptionContent}>
									{dataForRender.overseasFormData?.prizeType === 'displayed'
										? '세전'
										: '세후 '}
								</div>
							</div>
							<div className={styles.incentiveSettingsContainer}>
								<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
								<div className={styles.incentiveSettingsContent}>
									{dataForRender.overseasFormData?.incentives.map((setting) => {
										if (setting.percentage === null && setting.endRank === null)
											return null
										const displayRank =
											setting.endRank === 1
												? '우승 : '
												: setting.startRank +
													(setting.endRank !== null
														? setting.endRank === 0
															? ' ~ CUT :  '
															: ` ~ ${setting.endRank} :  `
														: '~ ')
										const displayPercentage =
											setting.percentage !== null
												? `  ${setting.percentage}%`
												: '미입력'
										return (
											<div
												key={setting.id}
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
									{dataForRender.overseasFormData?.wearSponsoredHat
										? '착용'
										: '미착용'}
								</div>
							</div>
						</>
					)}
				{dataForRender.isDomestic &&
					dataForRender.domesticFormData &&
					!(dataForRender.isOverseas && dataForRender.isDomestic) && (
						<>
							<div className={styles.applyTaxContainer}>
								<div className={styles.applyTaxLabel}>세금 적용 여부</div>
								<div className={styles.applyTaxContent}>
									{dataForRender.domesticFormData?.isSalaryTaxIncluded
										? '세후'
										: '세전'}
								</div>
							</div>
							<div className={styles.payPeriodContainer}>
								<div className={styles.payPeriodLabel}>임금 지급 주기</div>
								<div className={styles.payPeriodContent}>
									{dataForRender.domesticFormData?.payrollCycles === 'weekly'
										? '주급'
										: '일시불제'}
								</div>
							</div>
							<div className={styles.cutPassContainer}>
								<div className={styles.cutPassLabel}>컷통과</div>
								<div className={styles.cutPassContent}>
									{formatNumber(
										dataForRender.domesticFormData?.weeklySalaryCutThrough,
									)}{' '}
									원
								</div>
							</div>
							<div className={styles.cutOutContainer}>
								<div className={styles.cutOutLabel}>컷아웃</div>
								<div className={styles.cutOutContent}>
									{formatNumber(
										dataForRender.domesticFormData?.weeklySalaryCutFail,
									)}{' '}
									원
								</div>
							</div>
							<div className={styles.incentiveOptionContainer}>
								<div className={styles.incentiveOptionLabel}>인센티브 방식</div>
								<div className={styles.incentiveOptionContent}>
									{dataForRender.domesticFormData?.prizeType === 'displayed'
										? '세전'
										: '세후 '}
								</div>
							</div>
							<div className={styles.incentiveSettingsContainer}>
								<div className={styles.incentiveSettingsLabel}>인센티브 금액</div>
								<div className={styles.incentiveSettingsContent}>
									{sortIncentiveSettings(
										dataForRender.domesticFormData?.incentives,
									).map((setting) => {
										if (setting.percentage === null && setting.endRank === null)
											return null
										const displayRank =
											setting.endRank === 1
												? '우승 : '
												: setting.startRank +
													(setting.endRank !== null
														? setting.endRank === 0
															? ' ~ CUT :  '
															: ` ~ ${setting.endRank} :  `
														: '~ ')
										const displayPercentage =
											setting.percentage !== null
												? `  ${setting.percentage}%`
												: '미입력'
										return (
											<div
												key={setting.id}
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
									{dataForRender.domesticFormData?.wearSponsoredHat
										? '착용'
										: '미착용'}
								</div>
							</div>
						</>
					)}
				{/* <div className={styles.authorHeader}>작성자 정보</div>
				<div className={styles.author}>
					{authStatus.user.name + ' / ' + dataForRender.userAssociation}
				</div> */}
				<div className={styles.agreement}>
					<div clasName={styles.agreementLeftContainer}>
						<div className={styles.mainAgreementContent}>
							<span className={styles.mainAgreementContentTitle}>
								주급/연봉에 대한 수수로 부과에 동의합니다.
							</span>
							<span className={styles.viewAgreementContent}>
								내용보기
								<ChevronRightIcon className={styles.rightIcon} />
							</span>
						</div>
					</div>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${firstLevelAgreeChecked ? styles.checkedIcon : ''}`}
						onClick={() => setFirstLevelAgreeChecked(!firstLevelAgreeChecked)}
					/>
				</div>
				<div className={styles.agreementSecond}>
					<div clasName={styles.agreementLeftContainer}>
						<div className={styles.mainAgreementContent}>
							<span className={styles.mainAgreementContentTitle}>
								인센티브에 대한 수수로 부과에 동의합니다.
							</span>
							<span className={styles.viewAgreementContent}>
								내용보기
								<ChevronRightIcon className={styles.rightIcon} />
							</span>
						</div>
					</div>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${secondLevelAgreeChecked ? styles.checkedIcon : ''}`}
						onClick={() => setSecondLevelAgreeChecked(!secondLevelAgreeChecked)}
					/>
				</div>
				<div className={styles.shareCall}>{`[계약이 성사되면 연락처가 공유돼요]`}</div>
			</div>
			<div className={styles.activateButtonContainer}>
				<button
					className={`${styles.activateButton} ${nextButtonActivated ? styles.activated : ''}`}
					onClick={() => handleOffer()}>
					계약 제안하기
				</button>
				<button
					className={styles.closeButton}
					onClick={() => {
						onClose()
					}}>
					닫기
				</button>
			</div>
		</div>
	)
})

export default OfferModal
