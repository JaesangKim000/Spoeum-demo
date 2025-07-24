import { useEffect, useState } from 'react'
import styles from './UpcomingList.module.scss'
import axiosURL from 'axios'
import { fetchSelectedTours } from '../../../utils/fetchSelectedTours'

export const UpcomingList = ({ userId }) => {
	const [selectedTours, setSelectedTours] = useState([])
	const [tours, setTours] = useState([])
	useEffect(() => {
		const loadSelectedTours = async () => {
			try {
				const ids = await fetchSelectedTours(userId)
				console.log('ids: ', ids)
				if (Array.isArray(ids) && ids.length > 0) {
					setSelectedTours(ids)
				} else {
					setSelectedTours([
						{
							id: 1,
							name: 'Justin Timberlake Shriners Hospitals for Children Open Open Open',
							started_at: '2025.11.17',
							ended_at: '2025.11.22',
							region: 'LONDON',
							status: 'completed',
							label: '계약완료 ✓',
						},
						{
							id: 2,
							name: '더퍼스트 인비테이셔널 presented by DGL',
							started_at: '2025.11.17',
							ended_at: '2025.11.22',
							region: 'DOMESTIC',
							status: 'recruiting',
							label: '인재탐색 >',
						},
						{
							id: 2,
							name: '더퍼스트 인비테이셔널 presented by DGL',
							started_at: '2025.11.17',
							ended_at: '2025.11.22',
							region: 'DOMESTIC',
							status: 'recruiting',
							label: '인재탐색 >',
						},
						{
							id: 2,
							name: '더퍼스트 인비테이셔널 presented by DGL',
							started_at: '2025.11.17',
							ended_at: '2025.11.22',
							region: 'DOMESTIC',
							status: 'recruiting',
							label: '인재탐색 >',
						},
						{
							id: 2,
							name: '더퍼스트 인비테이셔널 presented by DGL',
							started_at: '2025.11.17',
							ended_at: '2025.11.22',
							region: 'DOMESTIC',
							status: 'pending',
							label: '계약대기',
						},
					])
				}
			} catch (err) {
				console.error('fetchSelectedTours error: ', err)
				setSelectedTours([])
			}
		}
		loadSelectedTours()
	}, [])

	return (
		<div className={styles.upcomingListBox}>
			<ul className={styles.tournamentList}>
				{Array.isArray(selectedTours) && selectedTours.length > 0 ? (
					selectedTours.map((t, i) => (
						<li className={styles.tournamentItem} key={t.id}>
							<div className={`${styles.dot} ${i === 0 ? 'active' : ''}`} />
							<div className={styles.tournamentContent}>
								<div className={styles.tournamentName}>{t.name}</div>
								<div className={styles.tournamentDateLocation}>
									{t.started_at.slice(0, 10)}~{t.ended_at.slice(0, 10)} /{' '}
									{t.region === 'DOMESTIC' ? '국내' : t.region}
								</div>
							</div>
							<div className={styles.action}>
								<button className={`${styles.status} ${styles[t.status]}`}>
									{t.label}
								</button>
							</div>
						</li>
					))
				) : (
					<li classname={styles.tournamentItemEmpty}>
						<div classname={styles.tournamentContent}>
							<div className={styles.tournamentName}>
								현재 출전 예정 대회의 목록이 없어요.
							</div>
						</div>
					</li>
				)}
			</ul>
		</div>
	)
}
