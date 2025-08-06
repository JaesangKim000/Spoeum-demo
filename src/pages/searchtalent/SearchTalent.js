import { useState, useEffect } from 'react'
import { SearchBar } from './components/SearchBar'
import styles from './SearchTalent.module.scss'
import { useAuthStatus } from '../../utils/auth'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'
import { fetchCaddieList } from './components/fetchCaddieList'
import { fetchTours } from '../../utils/fetchTours'
import { fetchSelectedTours } from '../../utils/fetchSelectedTours'
import { ToggleCaddieOnly } from './components/ToggleCaddieOnly'
import { HandThumbUpIcon } from '@heroicons/react/20/solid'
import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import { NoCaddieFound } from './components/NoCaddieFound'
import CaddieLoading from './components/CaddieLoading'

export const SearchTalent = () => {
	const [auth, onChangeAuth] = useAuthStatus()
	const userId = auth.user?.id
	const [keyword, setKeyword] = useState('')
	const [onlyTourCaddie, setOnlyTourCaddie] = useState(false)
	const toggleOnlyTourCaddie = () => {
		setOnlyTourCaddie(!onlyTourCaddie)
	}
	const userName = auth.user?.name
	const [caddieData, setCaddieData] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const loadCaddieList = async () => {
			try {
				setLoading(true)
				const tours = await fetchTours() //전체 투어와 프로가 선택한 대회를 불러오는 함수
				const selectedTours = await fetchSelectedTours(userId)
				const selectedTourIds = selectedTours.map((tour) => tour.id)
				console.log('selectedTourIds:', selectedTourIds)

				if (tours.length === 0 || selectedTours.length === 0) {
					console.log('정말 하나도 없다고?')
					const list = await fetchCaddieList({ keyword, onlyTourCaddie })
					if (Array.isArray(list) && list.length > 0) {
						setCaddieData(list)
						console.log('caddieData:', caddieData)
					}
				} else {
					//selectedTours에서 불러온 대회 id들과 캐디들의 선호 대회(기간이 겹친다?)
					const isTourSelected = true
					const list = await fetchCaddieList({
						keyword,
						onlyTourCaddie,
						isTourSelected,
						userId,
						selectedTourIds,
					})
					if (Array.isArray(list) && list.length > 0) {
						setCaddieData(list)
					}
				}
			} catch (err) {
				console.log('error: ', err)
			} finally {
				setLoading(false)
			}
		}
		loadCaddieList()
		console.log('caddieData: ', caddieData)
	}, [keyword, onlyTourCaddie])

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
						isOn={onlyTourCaddie}
						onToggle={toggleOnlyTourCaddie}
						label="투어캐디만"
					/>
				</div>
				{/*
			{caddieList.map((caddie) => (
				<CaddieProfile caddieID={caddie.userid} />
			))}
			*/}
				<div className={styles.caddieContainer}>
					{caddieData?.map((caddie, index) => {
						console.log(`caddie ${index}:`, caddie)
						console.log(`caddie ${index} preferredContract:`, caddie?.preferredContract)
						console.log(`caddie ${index} name:`, caddie?.name)
						console.log(`caddie ${index} whichCaddie:`, caddie?.whichCaddie)
						console.log(
							`caddie ${index} user_preferred_contract:`,
							caddie?.user_preferred_contract,
						)

						// CaddieDisplay 렌더링 시도
						try {
							return (
								<div key={index}>
									{caddie?.user_preferred_contract[0] != null && (
										<CaddieDisplay caddie={caddie} />
									)}
								</div>
							)
						} catch (error) {
							console.error(`CaddieDisplay 렌더링 에러 (index ${index}):`, error)
							return (
								<div key={index}>
									<p>에러 발생: {error.message}</p>
								</div>
							)
						}
					})}
				</div>
			</div>
		</div>
	)
}
