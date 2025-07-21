import { useState, useEffect } from 'react'
import styles from './Home.module.scss'
import { useNavigate } from 'react-router-dom'
import { formattingPrice, useAuthStatus } from '../../utils'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import axiosURL from 'axios'
import HomeToggleButtonGroup from './components/HomeToggleButtonGroup'
import { HomeCalendar } from './components/HomeCalendar'
import { UpcomingList } from './components/UpcomingList'
import dayjs from 'dayjs'
import { ChevronRightIcon, CalendarIcon } from '@heroicons/react/24/solid'
import { fetchSelectedTourIds } from '../../utils/fetchSelectedTours'

export const Home = ({ ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [selectedMenu, setSelectedMenu] = useState('전체')
	const [selectedTours, setSelectedTours] = useState([])
	const today = dayjs().format('YYYY-MM-DD')
	console.log('auth:', auth)
	const userId = auth.user?.id
	console.log('userid: ', userId)
	const eventsArray = []
	return (
		<div className={styles.homeviewWrapper}>
			<div className={styles.upperBox}>
				<div className={styles.titleBox}>
					<span className={styles.boxLabel}>홈</span>
					<span className={styles.subtitle}>내 일정을 관리해보세요!</span>
				</div>
				<HomeToggleButtonGroup />
			</div>
			<div classname={styles.schduleBox}>
				<h2 className={styles.boxLabel}>
					<CalendarIcon
						style={{
							width: '18px',
							height: '18px',
							color: '#1B1B1B',
						}}
					/>
					<span>계약된 일정</span>
				</h2>
				<div className={styles.calendarBox}>
					<div className={styles.calendar}>
						<HomeCalendar events={eventsArray} />
					</div>
					<div className={styles.calendar}>
						<HomeCalendar events={eventsArray} />
					</div>
				</div>
				<div className={styles.myUpcomingBox}>
					<div className={styles.upcomingDate}>2025.07.19 ~ 07.23 (5일)</div>
					<div className={styles.tournamentInfo}>
						<img
							className={styles.caddyImg}
							src="/images/facebook-2.png"
							alt="caddy_image"
						/>
						<div className={styles.infoContent}>
							<p className={styles.description}>안녕하세요 이경영입니다</p>
							<div className={styles.meta}>
								<span className={styles.name}>이경영</span>
								<span className={styles.contractType}>단기계약</span>
								<span className={styles.phone}>010-1577-8282</span>
								<button className={styles.checkButton}>
									<span>계약 정보 확인</span>
									<ChevronRightIcon
										style={{
											width: '14px',
											height: '14px',
										}}
									/>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div classname={styles.upcommingWrapper}>
				<div className={styles.upcomingTitle}>
					<h2 className={styles.boxLabel}>다가오는 대회</h2>
					<span className={styles.setting}>출전예정대회 설정하기 &gt;</span>
				</div>
				<UpcomingList userId={userId} />
			</div>
		</div>
	)
}
