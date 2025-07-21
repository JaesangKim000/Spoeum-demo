import { useState, useEffect } from 'react'
import { SearchBar } from './components/SearchBar'
import styles from './SearchTalent.module.scss'
import { useAuthStatus } from '../../utils/auth'
import { CaddieDisplay } from '../../components/CaddieDisplay/CaddieDisplay'
import { fetchCaddieList } from './components/fetchCaddieList'
import { fetchTours } from '../../utils/fetchTours'
import { fetchSelectedTours } from '../../utils/fetchSelectedTours'
import { ToggleCaddieOnly } from './components/ToggleCaddieOnly'
import { HandThumbUpIcon } from '@heroicons/react/20/solid'
import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import { NoCaddieFound } from './components/NoCaddieFound'

export const SearchTalent = () => {
	const [caddieList, setCaddieList] = useState([])
	const [auth, onChangeAuth] = useAuthStatus()
	const userId = auth.user?.userId
	const [keyword, setKeyword] = useState('')
	const [onlyCaddie, setOnlyCaddie] = useState(false)
	const toggleOnlyCaddie = () => {
		setOnlyCaddie(!onlyCaddie)
	}
	const userName = auth.user?.name
	console.log('auth: ', auth)
	console.log('userName: ', userName)

	useEffect(() => {
		const loadCaddieList = async () => {
			const tours = await fetchTours() //전체 투어와 프로가 선택한 대회를 불러오는 함수
			const selectedTours = await fetchSelectedTours(userId)
			try {
				if (tours.length === 0 || selectedTours.length === 0) {
					const list = await fetchCaddieList(keyword)
					if (Array.isArray(list) && list.length > 0) {
						setCaddieList(list)
					}
				} else {
					//selectedTours에서 불러온 대회 id들과 캐디들의 선호 대회(기간이 겹친다?
					const list = await fetchCaddieList(keyword)
					if (Array.isArray(list) && list.length > 0) {
						setCaddieList(list)
					}
				}
			} catch (err) {
				console.log('error: ', err)
			}
		}
	}, [keyword])
	const filteredCaddies = caddieData.tourCaddies.filter((caddie) => caddie.name.includes(keyword))

	return (
		<div className={styles.searchWrapper}>
			<SearchBar setKeyword={setKeyword} />
			<div className={styles.searchBox}>
				<div className={styles.searchLabel}>
					<span>
						<HandThumbUpIcon
							style={{ width: '18px', height: '18px', color: '#4B4A48' }}
						/>
						<span> {userName}님께 추천드리는 인재 </span>
					</span>
					<ToggleCaddieOnly
						isOn={onlyCaddie}
						onToggle={toggleOnlyCaddie}
						label="투어캐디만"
					/>
				</div>
				{/*
			{caddieList.map((caddie) => (
				<CaddieProfile caddieID={caddie.userid} />
			))}
			*/}
				<div className={styles.mockCaddieContainer}>
					{filteredCaddies.length > 0 ? (
						filteredCaddies.map((caddie) => {
							return <CaddieDisplay caddie={caddie} />
						})
					) : (
						<NoCaddieFound />
					)}
				</div>
			</div>
		</div>
	)
}
