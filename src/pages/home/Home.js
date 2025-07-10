import { useState, useEffect } from 'react'
import './Home.scss'
import { useNavigate } from 'react-router-dom'
import { formattingPrice, useAuthStatus } from '../../utils'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import axiosURL from 'axios'
import HomeToggleButtonGroup from './components/HomeToggleButtonGroup'
import { HomeCalendar } from './components/HomeCalendar'
import { UpcomingList } from './components/UpcomingList'
import dayjs from 'dayjs'

export const Home = ({ ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [selectedMenu, setSelectedMenu] = useState('전체')
	const [selectedTours, setSelectedTours] = useState([])
	const today = dayjs().format('YYYY-MM-DD')
	console.log('auth:', auth)
	const userId = '1234-1234'
	useEffect(() => {
		const fetchTours = () => {
			let selectedTourIds = []
			axiosURL
				//유저 id를 이용해 해당 id에서 예정된 투어들의 id를 불러올 것이다
				.get('/api/users/selectedTour', {
					params: { userId },
				})
				// 선택된 투어들의 id를 map을 이용, 배열로 저장하려는거 같네
				.then((selectedRes) => {
					selectedTourIds = selectedRes.data.userSelectedTour.map((tour) => tour.tour_id)
					//그러고 특정 지역의 대회들을 모두 반환시켜
					return axiosURL.get('/api/users/tours', {
						params: { region: 'DOMESTIC' },
					})
				})
				.then((toursRes) => {
					//투어들의 모든 데이터들을 저장시켜, 이거 비효율적인거 아니야?
					const allTours = toursRes.data.data
					//투어프로가 참가할 예정인 대회(selectedTour)들의 id배열과 지금 해당 지역에서 열리는 대회들의 id일일이 대조
					const filteredTours = allTours.filter((tour) =>
						selectedTourIds.includes(tour.id),
					)
					//selectedTours 객체에 걸러진 투어들 저장
					setSelectedTours(filteredTours)
				})
				.catch((error) => {
					console.error('에러 발생:', error)
					setSelectedTours([
						{
							id: 1,
							name: 'Justin Timberlake Shriners Hospitals for Children Open Open Open',
							date: '2025.11.17 - 11.22',
							location: '이름이길고긴도시이름, 이름이길고긴나라이름',
							status: 'completed',
							label: '계약완료 ✓',
						},
						{
							id: 2,
							name: '더퍼스트 인비테이셔널 presented by DGL',
							date: '2025.12.09 - 12.12',
							location: 'therecouldbealongcityname, longcountryname',
							status: 'recruiting',
							label: '인재탐색 >',
						},
					])
				}, [])
		}
		fetchTours()
	}, [userId])

	return (
		<div className="homeview-wrapper">
			<div className="upper-box">
				<div className="title-box">
					<span className="title">홈</span>
					<span className="subtitle">내 일정을 관리해보세요!</span>
				</div>
				<HomeToggleButtonGroup />
			</div>
			<div classname="schdule-box">
				<h2 className="box-label">계약된 일정</h2>
				<div className="calendar-box">
					<div className="calendar">
						<HomeCalendar />
					</div>
					<div className="calendar">
						<HomeCalendar />
					</div>
				</div>
				<div className="my-upcoming-box">
					<div className="upcoming-date"></div>
					<div classname="tournament-info">
						<img className="caddy-img" />
						<div className="info-content">
							<p className="description">안녕하세요 이경영입니다</p>
							<div className="meta">
								<span className="name">이경영</span>
								<span className="contract-type">단기계약</span>
								<span className="phone">010-1577-8282</span>
								<button className="check-button">계약정보 확인</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div classname="upcomming-wrapper">
				<div className="upcoming-title">
					<h2 className="box-label">다가오는 대회</h2>
					<span className="setting">출전예정대회 설정하기 &gt;</span>
				</div>
				<UpcomingList />
			</div>
		</div>
	)
}
