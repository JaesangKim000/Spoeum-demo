import React, { useEffect, useState, useMemo, useRef } from 'react'
import { Calendar } from './Calendar'
import axios from 'axios'
import { useAuthStatus } from '../utils'

const TourRegion = {
	DOMESTIC: 'DOMESTIC',
	INTERNATIONAL: 'INTERNATIONAL',
}

const Gender = {
	MALE: 'MALE',
	FEMALE: 'FEMALE',
}

export const TourSection = ({
	API_ENDPOINT,
	TourCount,
	selectOnlyOne,
	onSelectedToursChange,
	onNoToursAvailable,
}) => {
	const [tourList, setTourList] = useState([])
	const [selectedTourIds, setSelectedTourIds] = useState([])
	const [currentView, setCurrentView] = useState('list')
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [selectedDateTours, setSelectedDateTours] = useState([])
	const [modalDate, setModalDate] = useState('')
	const [showTourCount] = useState(TourCount)
	const [selectedTourCount, setSelectedTourCount] = useState('')
	const [selectedOneTour] = useState(selectOnlyOne)
	const [selectedRegion, setSelectedRegion] = useState(TourRegion.DOMESTIC)
	const [selectedTourCategory, setSelectedTourCategory] = useState(null)
	const [auth, onChangeAuthStatus] = useAuthStatus()
export const TourSection = ({
	API_ENDPOINT,
	TourCount,
	selectOnlyOne,
	onSelectedToursChange,
	onNoToursAvailable,
}) => {
	const [tourList, setTourList] = useState([])
	const [selectedTourIds, setSelectedTourIds] = useState([])
	const [currentView, setCurrentView] = useState('list')
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [selectedDateTours, setSelectedDateTours] = useState([])
	const [modalDate, setModalDate] = useState('')
	const [showTourCount] = useState(TourCount)
	const [selectedTourCount, setSelectedTourCount] = useState('')
	const [selectedOneTour] = useState(selectOnlyOne)
	const [selectedRegion, setSelectedRegion] = useState(TourRegion.DOMESTIC)
	const [selectedTourCategory, setSelectedTourCategory] = useState(null)
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const [selectedGender, setSelectedGender] = useState(null)

	const currentYear = useMemo(() => new Date().getFullYear(), [])
	const tourColorMap = useRef(new Map())

	const colorPalette = useMemo(() => ['#76E8AD', '#FF8E89', '#76E8AD'], [])
	const [selectedGender, setSelectedGender] = useState(null)

	const currentYear = useMemo(() => new Date().getFullYear(), [])
	const tourColorMap = useRef(new Map())

	const colorPalette = useMemo(() => ['#76E8AD', '#FF8E89', '#76E8AD'], [])

	const sendPlayerType = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/users/player/email`, {
				params: {
					userId: auth.user?.id,
					//userId: "86f9ce4d-a757-4209-92a4-cb864268fd5c"
				},
			})
			if (response.data.playerType === 'KLPGA') {
				setSelectedGender(Gender.FEMALE)
			} else {
				setSelectedGender(Gender.MALE)
			}
		} catch (error) {
			console.error('플레이어 타입 가져오기 실패:', error)
			if (error.response) {
				console.error('에러 응답:', error.response.data)
			}
		}
	}
	const sendPlayerType = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/users/player/email`, {
				params: {
					userId: auth.user?.id,
					//userId: "86f9ce4d-a757-4209-92a4-cb864268fd5c"
				},
			})
			if (response.data.playerType === 'KLPGA') {
				setSelectedGender(Gender.FEMALE)
			} else {
				setSelectedGender(Gender.MALE)
			}
		} catch (error) {
			console.error('플레이어 타입 가져오기 실패:', error)
			if (error.response) {
				console.error('에러 응답:', error.response.data)
			}
		}
	}

	const getTourList = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/admin/db-manage/tours`)
			const result = response.data
	const getTourList = async () => {
		try {
			const response = await axios.get(`${API_ENDPOINT}/admin/db-manage/tours`)
			const result = response.data

			const updatedTourList = result.map((tour) => {
				let color = tourColorMap.current.get(tour.id)
				if (!color) {
					const count = tourColorMap.current.size
					color = colorPalette[count % colorPalette.length]
					tourColorMap.current.set(tour.id, color)
				}
				return { ...tour, assignedColor: color }
			})

			setTourList(updatedTourList)
			setCurrentView('list')
		} catch (error) {
			console.error('대회 목록을 가져오는 중 오류 발생:', error)
			if (error.response) {
				console.error('Axios 에러 응답:', error.response.data)
				console.error('Axios 에러 상태:', error.response.status)
				console.error('Axios 에러 헤더:', error.response.headers)
			} else if (error.request) {
				console.error('Axios 에러 요청:', error.request)
			} else {
				console.error('Axios 에러 메시지:', error.message)
			}
		}
	}
			const updatedTourList = result.map((tour) => {
				let color = tourColorMap.current.get(tour.id)
				if (!color) {
					const count = tourColorMap.current.size
					color = colorPalette[count % colorPalette.length]
					tourColorMap.current.set(tour.id, color)
				}
				return { ...tour, assignedColor: color }
			})

			setTourList(updatedTourList)
			setCurrentView('list')
		} catch (error) {
			console.error('대회 목록을 가져오는 중 오류 발생:', error)
			if (error.response) {
				console.error('Axios 에러 응답:', error.response.data)
				console.error('Axios 에러 상태:', error.response.status)
				console.error('Axios 에러 헤더:', error.response.headers)
			} else if (error.request) {
				console.error('Axios 에러 요청:', error.request)
			} else {
				console.error('Axios 에러 메시지:', error.message)
			}
		}
	}

	const handleCheckboxToggle = (tourId) => {
		let newSelectedTourIds
		if (selectedOneTour) {
			newSelectedTourIds = (prev) => (prev.includes(tourId) ? [] : [tourId])
		} else {
			newSelectedTourIds = (prev) =>
				prev.includes(tourId) ? prev.filter((id) => id !== tourId) : [...prev, tourId]
		}
		setSelectedTourIds(newSelectedTourIds)

		if (onSelectedToursChange && typeof onSelectedToursChange === 'function') {
			onSelectedToursChange(newSelectedTourIds)
		}
	}

	useEffect(() => {
		setSelectedTourCount(selectedTourIds.length)
	}, [selectedTourIds])

	const handleRegionChange = (region) => {
		setSelectedRegion(region)
		setSelectedTourCategory(null)
	}

	const handleGenderChange = (gender) => {
		setSelectedGender(gender)
		setSelectedTourCategory(null)
	}

	const handleTourCategoryClick = (categoryString) => {
		setSelectedTourCategory((prevCategory) =>
			prevCategory === categoryString ? null : categoryString,
		)
	}

	const handleDateClick = (info) => {
		const clickedDate = info.dateStr
		setModalDate(clickedDate)

		const matched = tourList.filter((tour) => {
			const isDateMatch = clickedDate >= tour.startedAt && clickedDate <= tour.endedAt
			const isRegionMatch = tour.region === selectedRegion
			let isCategoryMatch = true
			let isTypeMatch = true

			if (selectedRegion === TourRegion.INTERNATIONAL) {
				let genderSpecificCategories = []
				if (selectedGender === Gender.MALE) {
					genderSpecificCategories = ['KPGA', 'ASIAN', 'DP', 'JGTO', 'PGA', 'KORNFERRY']
				} else if (selectedGender === Gender.FEMALE) {
					genderSpecificCategories = ['KLPGA', 'LPGA', 'JLPGA', 'LET']
				}

				isCategoryMatch = genderSpecificCategories.includes(tour.TourCategory)

				if (selectedTourCategory) {
					isCategoryMatch = isCategoryMatch && tour.TourCategory === selectedTourCategory
				}
			} else {
				isCategoryMatch =
					!selectedTourCategory || tour.TourCategory === selectedTourCategory

				if (selectedGender === Gender.MALE) {
					isTypeMatch = tour.type === 'KPGA' // 국내 남성은 type이 KPGA
				} else if (selectedGender === Gender.FEMALE) {
					isTypeMatch = tour.type === 'KLPGA' // 국내 여성은 type이 KLPGA
				}
			}
			return isDateMatch && isRegionMatch && isCategoryMatch && isTypeMatch
		})
		setSelectedDateTours(matched)
		setIsModalOpen(true)
	}

	const closeModal = () => {
		setIsModalOpen(false)
		setSelectedDateTours([])
		setModalDate('')
	}

	useEffect(() => {
		if (auth.user && auth.user.id) {
			sendPlayerType(auth.user.id)
		}
		getTourList()
	}, [API_ENDPOINT, auth.user?.id])

	const thisYearTourList = useMemo(() => {
		return tourList.filter((tour) => {
			const year = new Date(tour.startedAt).getFullYear()
			const isRegionMatch = tour.region === selectedRegion
			let isCategoryMatch = true
			let isTypeMatch = true

			if (selectedRegion === TourRegion.INTERNATIONAL) {
				if (selectedGender === Gender.MALE) {
					const maleCategories = ['KPGA', 'ASIAN', 'DP', 'JGTO', 'PGA', 'KORNFERRY']
					isCategoryMatch = maleCategories.includes(tour.TourCategory)
				} else if (selectedGender === Gender.FEMALE) {
					const femaleCategories = ['KLPGA', 'LPGA', 'JLPGA', 'LET']
					isCategoryMatch = femaleCategories.includes(tour.TourCategory)
				}
				if (selectedTourCategory) {
					isCategoryMatch = isCategoryMatch && tour.TourCategory === selectedTourCategory
				}
			} else {
				// 국내 (DOMESTIC)
				isCategoryMatch =
					!selectedTourCategory || tour.TourCategory === selectedTourCategory

				if (selectedGender === Gender.MALE) {
					isTypeMatch = tour.type === 'KPGA'
				} else if (selectedGender === Gender.FEMALE) {
					isTypeMatch = tour.type === 'KLPGA'
				}
			}

			return year === currentYear && isRegionMatch && isCategoryMatch && isTypeMatch
		})
	}, [tourList, currentYear, selectedRegion, selectedGender, selectedTourCategory])

	useEffect(() => {
		if (onNoToursAvailable) {
			const hasParticipatableTours = tourList.some((tour) => {
				const tourYear = new Date(tour.startedAt).getFullYear()
				if (tourYear !== currentYear) return false

				// 남성일 경우:
				if (selectedGender === Gender.MALE) {
					// 국내 투어 (type이 'KPGA') 또는 해외 투어 (TourCategory가 남성 카테고리 중 하나)
					const maleCategories = ['KPGA', 'ASIAN', 'DP', 'JGTO', 'PGA', 'KORNFERRY']
					return tour.type === 'KPGA' || maleCategories.includes(tour.TourCategory)
				}
				// 여성일 경우:
				else if (selectedGender === Gender.FEMALE) {
					// 국내 투어 (type이 'KLPGA') 또는 해외 투어 (TourCategory가 여성 카테고리 중 하나)
					const femaleCategories = ['KLPGA', 'LPGA', 'JLPGA', 'LET']
					return tour.type === 'KLPGA' || femaleCategories.includes(tour.TourCategory)
				}
				return false // 성별이 일치하지 않는 경우
			})
			// onNoToursAvailable은 '투어가 없을 때'를 의미하므로,
			// hasParticipatableTours가 false일 때 true를 전달합니다.
			onNoToursAvailable(!hasParticipatableTours)
		}
	}, [tourList, selectedGender, currentYear, onNoToursAvailable]) // currentYear도 의존성 배열에 추가

	const convertToursToCalendarEvents = (tours) => {
		return tours.map((tour) => {
			const end = new Date(tour.endedAt)
			end.setDate(end.getDate() + 1)
			return {
				id: tour.id,
				title: '',
				start: tour.startedAt,
				end: end.toISOString().split('T')[0],
				allDay: true,
				backgroundColor: tour.assignedColor,
				borderColor: tour.assignedColor,
				display: 'background',
				extendedProps: {
					purse: tour.purse,
					venue: tour.venue,
					type: tour.type,
					TourCategory: tour.TourCategory,
				},
			}
		})
	}

	const calendarEvents = useMemo(
		() => convertToursToCalendarEvents(thisYearTourList),
		[thisYearTourList],
	)
	const calendarEvents = useMemo(
		() => convertToursToCalendarEvents(thisYearTourList),
		[thisYearTourList],
	)

	return (
		<div className="tour-list">
			<div className="select-domestic-overseas">
				{showTourCount && (
					<div className="tour-select-message">
						대회를 선택해 주세요. 총
						<span className="target-count">{selectedTourCount}</span>경기
					</div>
				)}
				{selectedOneTour && (
					<div className="one-tour-select-message">
						대회를 선택해 주세요. (
						<span className="target-one-count">{selectedTourCount}</span>/1)
					</div>
				)}
				<div className="domestic-or-overseas">
					<div
						className={`domestic ${selectedRegion === TourRegion.DOMESTIC ? 'active' : ''}`}
						onClick={() => handleRegionChange(TourRegion.DOMESTIC)}>
						국내
					</div>
					<div
						className={`overseas ${selectedRegion === TourRegion.INTERNATIONAL ? 'active' : ''}`}
						onClick={() => handleRegionChange(TourRegion.INTERNATIONAL)}>
						해외
					</div>
				</div>
			</div>

			<div className="view-container">
				{selectedRegion === TourRegion.INTERNATIONAL && (
					<div>
						{selectedGender === Gender.MALE ? (
							<div className="tour-variation-man">
								<>
									<div
										className={selectedTourCategory === 'KPGA' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('KPGA')}>
										KPGA
									</div>
									<div
										className={selectedTourCategory === 'ASIAN' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('ASIAN')}>
										ASIAN
									</div>
									<div
										className={selectedTourCategory === 'DP' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('DP')}>
										DP
									</div>
									<div
										className={selectedTourCategory === 'JGTO' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('JGTO')}>
										JGTO
									</div>
									<div
										className={selectedTourCategory === 'PGA' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('PGA')}>
										PGA
									</div>
									<div
										className={
											selectedTourCategory === 'KORNFERRY' ? 'active' : ''
										}
										onClick={() => handleTourCategoryClick('KORNFERRY')}>
										KORNFERRY
									</div>
								</>
							</div>
						) : (
							<div className="tour-variation-woman">
								<>
									<div
										className={selectedTourCategory === 'KLPGA' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('KLPGA')}>
										KLPGA 
									</div>
									<div
										className={selectedTourCategory === 'LPGA' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('LPGA')}>
										LPGA 
									</div>
									<div
										className={selectedTourCategory === 'JLPGA' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('JLPGA')}>
										JLPGA
									</div>
									<div
										className={selectedTourCategory === 'LET' ? 'active' : ''}
										onClick={() => handleTourCategoryClick('LET')}>
										LET
									</div>
								</>
							</div>
						)}
					</div>
				)}
				{thisYearTourList.length > 0 && (
					<div className="watch-method">
						<div
							className={`view-toggle ${currentView === 'list' ? 'active-view' : ''}`}
							onClick={() => setCurrentView('list')}>
							<img
								src="/images/register-hamburger.svg"
								alt="icon"
								className="register-hamburger-icon"
							/>
							<div className="watch-content-list">목록으로 보기</div>
						</div>
						<div
							className={`view-toggle ${currentView === 'calendar' ? 'active-view' : ''}`}
							onClick={() => setCurrentView('calendar')}>
							<img
								src="/images/register-calender.svg"
								alt="icon"
								className="register-calendar-icon"
							/>
							<div className="watch-content-calendar">달력으로 보기</div>
						</div>
					</div>
				)}

				{currentView === 'list' ? (
					<div
						className={`tour-list-container ${thisYearTourList.length === 0 ? 'no-tours-background' : ''}`}>
						{' '}
						{/* <-- 이 부분 변경 */}
						{thisYearTourList.length > 0 ? (
							thisYearTourList.map((tour) => {
								const isCheckboxDisabled =
									selectedOneTour &&
									selectedTourIds.length > 0 &&
									!selectedTourIds.includes(tour.id)

								return (
									<div
										key={tour.id}
										className={`tour-item custom-checkbox-container ${isCheckboxDisabled ? 'disabled-tour-item' : ''}`}
										onClick={() =>
											!isCheckboxDisabled && handleCheckboxToggle(tour.id)
										}>
										<input
											type="checkbox"
											id={`tour-${tour.id}`}
											checked={selectedTourIds.includes(tour.id)}
											readOnly
											className="tour-checkbox"
											disabled={isCheckboxDisabled}
										/>
										<div className="tour-details">
											<div className="tour-date-container">
												<div className="date-bar"></div>
												<div className="tour-dates">
													{tour.startedAt} ~ {tour.endedAt}
												</div>
											</div>
											<div className="tour-name">{tour.name}</div>
											<div className="tour-purse">
												총상금 {tour.purse.toLocaleString('ko-KR')}원
											</div>
										</div>
									</div>
								)
							})
						) : (
							<div className="no-tours-message">
								현재 예정된 대회 목록이 없어요.<br></br>추후 대회 일정이 업데이트
								되면, 알려드릴게요!
							</div>
						)}
					</div>
				) : (
					<Calendar
						initialDate={new Date().toISOString().split('T')[0]}
						events={calendarEvents}
						onClickEvent={(info) =>
							console.log('캘린더 이벤트 클릭 (TourSection):', info.event)
						}
						onClickDate={handleDateClick}
					/>
				)}
			</div>

			{isModalOpen && (
				<div className="modal-overlay" onClick={closeModal}>
					<div className="modal-content" onClick={(e) => e.stopPropagation()}>
						<h2 className="modal-day-title">{modalDate}일 대회 목록</h2>
						{selectedDateTours.length > 0 ? (
							selectedDateTours.map((tour) => {
								const isCheckboxDisabled =
									selectedOneTour &&
									selectedTourIds.length > 0 &&
									!selectedTourIds.includes(tour.id)

								return (
									<div
										key={tour.id}
										className={`modal-tour-item custom-checkbox-container ${isCheckboxDisabled ? 'disabled-tour-item' : ''}`}
										onClick={() =>
											!isCheckboxDisabled && handleCheckboxToggle(tour.id)
										}>
										<input
											type="checkbox"
											id={`modal-tour-${tour.id}`}
											checked={selectedTourIds.includes(tour.id)}
											readOnly
											className="tour-checkbox"
											disabled={isCheckboxDisabled}
										/>
										<div className="tour-details">
											<div className="tour-date-container">
												<div className="date-bar"></div>
												<div className="tour-dates">
													{tour.startedAt} ~ {tour.endedAt}
												</div>
											</div>
											<div className="tour-name">{tour.name}</div>
											<div className="tour-purse">
												총상금 {tour.purse.toLocaleString('ko-KR')}원
											</div>
										</div>
									</div>
								)
							})
						) : (
							<p>이 날짜에는 대회가 없습니다.</p>
						)}
						<button onClick={closeModal}>닫기</button>
					</div>
				</div>
			)}
		</div>
	)
}

								return (
									<div
										key={tour.id}
										className={`modal-tour-item custom-checkbox-container ${isCheckboxDisabled ? 'disabled-tour-item' : ''}`}
										onClick={() =>
											!isCheckboxDisabled && handleCheckboxToggle(tour.id)
										}>
										<input
											type="checkbox"
											id={`modal-tour-${tour.id}`}
											checked={selectedTourIds.includes(tour.id)}
											readOnly
											className="tour-checkbox"
											disabled={isCheckboxDisabled}
										/>
										<div className="tour-details">
											<div className="tour-date-container">
												<div className="date-bar"></div>
												<div className="tour-dates">
													{tour.startedAt} ~ {tour.endedAt}
												</div>
											</div>
											<div className="tour-name">{tour.name}</div>
											<div className="tour-purse">
												총상금 {tour.purse.toLocaleString('ko-KR')}원
											</div>
										</div>
									</div>
								)
							})
						) : (
							<p>이 날짜에는 대회가 없습니다.</p>
						)}
						<button onClick={closeModal}>닫기</button>
					</div>
				</div>
			)}
		</div>
	)
}
