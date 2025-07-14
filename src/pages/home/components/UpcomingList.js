import { useEffect, useState } from 'react'
import './UpcomingList.scss'
import axiosURL from 'axios'
import { fetchSelectedTours } from '../../../utils/fetchSelectedTours'

export const UpcomingList = ({ userId }) => {
	const [selectedTours, setSelectedTours] = useState([])
	const [tours, setTours] = useState([])
	useEffect(() => {
		setSelectedTours([
			{
				id: 1,
				name: 'Justin Timberlake Shriners Hospitals for Children Open Open Open',
				started_at: '2025.11.17',
				ended_at: '2025.11.22',
				location: '이름이길고긴도시이름, 이름이길고긴나라이름',
				status: 'completed',
				label: '계약완료 ✓',
			},
			{
				id: 2,
				name: '더퍼스트 인비테이셔널 presented by DGL',
				started_at: '2025.11.17',
				ended_at: '2025.11.22',
				location: 'therecouldbealongcityname, longcountryname',
				status: 'recruiting',
				label: '인재탐색 >',
			},
			{
				id: 2,
				name: '더퍼스트 인비테이셔널 presented by DGL',
				started_at: '2025.11.17',
				ended_at: '2025.11.22',
				location: 'therecouldbealongcityname, longcountryname',
				status: 'recruiting',
				label: '인재탐색 >',
			},
			{
				id: 2,
				name: '더퍼스트 인비테이셔널 presented by DGL',
				started_at: '2025.11.17',
				ended_at: '2025.11.22',
				location: 'therecouldbealongcityname, longcountryname',
				status: 'recruiting',
				label: '인재탐색 >',
			},
			{
				id: 2,
				name: '더퍼스트 인비테이셔널 presented by DGL',
				started_at: '2025.11.17',
				ended_at: '2025.11.22',
				location: 'therecouldbealongcityname, longcountryname',
				status: 'recruiting',
				label: '인재탐색 >',
			},
		])
		Array.isArray(setSelectedTours(fetchSelectedTours(userId)))
	}, [])

	return (
		<div className="upcoming-list-box">
			<ul className="tournament-list">
				{Array.isArray(selectedTours) && selectedTours.length > 0 ? (
					selectedTours.map((t, i) => (
						<li className="tournament-item" key={t.id}>
							<div className={`dot ${i === 0 ? 'active' : ''}`} />
							<div className="tournament-content">
								<div className="tournament-name">{t.name}</div>
								<div className="tournament-date-location">
									{t.started_at}~{t.ended_at} / {t.location}
								</div>
							</div>
							<div className="action">
								<button className={`status ${t.status}`}>{t.label}</button>
							</div>
						</li>
					))
				) : (
					<li classname="tournament-item empty">
						<div classname="tournament-content">
							<div className="tournament-name">
								현재 출전 예정 대회의 목록이 없어요.
							</div>
						</div>
					</li>
				)}
			</ul>
		</div>
	)
}
