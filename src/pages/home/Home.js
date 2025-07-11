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
	const userId = '83c5182e-2a4d-499e-b530-e19ee6528eb9'
	const eventsArray = []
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
						<HomeCalendar events={eventsArray} />
					</div>
					<div className="calendar">
						<HomeCalendar events={eventsArray} />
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
				<UpcomingList userId={userId} />
			</div>
		</div>
	)
}
