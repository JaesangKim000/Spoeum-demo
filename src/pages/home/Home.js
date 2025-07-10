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
	const [tours, setTours] = useState([])
	const today = dayjs().format('YYYY-MM-DD')
	console.log('auth:', auth)
	if (auth.state !== 'loaded' || !auth.isAuthentication) {
		return <div>로그인 필요</div>
	}
	const tournaments = [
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
	]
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
						<HomeCalendar events={tours} />
					</div>
					<div className="calendar">
						<HomeCalendar events={tours} />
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
				<UpcomingList tours={tournaments} />
			</div>
		</div>
	)
}
