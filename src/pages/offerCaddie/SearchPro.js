import React, { useEffect } from 'react'
import styles from './SearchPro.module.scss'
import axios from 'axios'
import { useState } from 'react'
import ProDisplay from '../../components/ProDisplay/ProDisplay'
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid'
import { useAuthStatus } from '../../utils'
import { HandThumbUpIcon } from '@heroicons/react/24/solid'
import Pagination from '../../components/Pagination/Pagination'
import { ArrowRightCircleIcon } from '@heroicons/react/24/solid'

const SearchPro = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [loading, setLoading] = useState(true)
	const [user, setUser] = useState(null)
	const [activeTab, setActiveTab] = useState(null)
	const [authStatus] = useAuthStatus()
	const [currentPage, setCurrentPage] = useState(1)
	const [totalProList, setTotalProList] = useState([])
	const [KPGAProList, setKPGAProList] = useState([])
	const [KLPGAProList, setKLPGAProList] = useState([])
	const [searchToggled, setSearchToggled] = useState(false)
	const [searchValue, setSearchValue] = useState('')
	const [searchLength, setSearchLength] = useState(0)

	const handlePageChange = (page) => {
		setCurrentPage(page)
		console.log(`페이지 ${page}로 이동`)
	}

	useEffect(() => {
		console.log('authStatus:', authStatus)
		setUser(authStatus?.user)
	}, [authStatus])

	const filterSearchPro = async (searchValue) => {
		try {
			setLoading(true)
			const response = await axios.get(`${API_ENDPOINT}/users/player`)
			const allProData = response.data
			console.log('searchValue:', searchValue)
			console.log('allProData:', allProData)
			const filteredProList = allProData.filter((pro) =>
				pro?.name?.toLowerCase().includes(searchValue.toLowerCase()),
			)
			console.log('filteredProList:', filteredProList)
			setTotalProList(filteredProList)
			setKPGAProList(filteredProList.filter((pro) => pro.user_tour_pro?.tour_type === 'KPGA'))
			setKLPGAProList(
				filteredProList.filter((pro) => pro.user_tour_pro?.tour_type === 'KLPGA'),
			)
		} catch (error) {
			console.error('Error filtering pro data:', error)
		} finally {
			setLoading(false)
		}
	}

	const fetchProData = async () => {
		try {
			setLoading(true)
			const response = await axios.get(`${API_ENDPOINT}/users/player`)
			console.log('response:', response.data)
			console.log('response.data type:', typeof response.data)
			console.log('response.data length:', response.data?.length)
			console.log('response.data isArray:', Array.isArray(response.data))
			setTotalProList(response.data)
			setKPGAProList(response.data.filter((pro) => pro.user_tour_pro?.tour_type === 'KPGA'))
			setKLPGAProList(response.data.filter((pro) => pro.user_tour_pro?.tour_type === 'KLPGA'))
		} catch (error) {
			console.error('Error fetching caddie data:', error)
			setTotalProList([])
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchProData()
	}, [])

	// 페이지네이션 관련 계산
	const itemsPerPage = 5 // 페이지당 아이템 수

	// 현재 탭에 따른 데이터 선택
	const currentTabData = activeTab
		? activeTab === 'KLPGA'
			? KLPGAProList
			: KPGAProList
		: totalProList
	// const totalItems = currentTabData.length
	// const totalPages = Math.ceil(totalItems / itemsPerPage)

	// // 현재 페이지의 데이터 계산
	// const startIndex = (currentPage - 1) * itemsPerPage
	// const endIndex = startIndex + itemsPerPage
	// const currentPageData = currentTabData.slice(startIndex, endIndex)

	// useEffect를 사용해서 caddieData 변경을 추적
	// useEffect(() => {
	// 	console.log('proData updated:', proData)
	// 	console.log('proData type:', typeof proData)
	// 	console.log('proData length:', proData?.length)
	// 	console.log('proData isArray:', Array.isArray(proData))
	// }, [proData])

	if (loading) {
		return <div className={styles.mockCaddieContainer}>로딩 중...</div>
	}

	// console.log('렌더링 시 proData:', proData)
	// console.log('렌더링 시 proData length:', proData?.length)

	return (
		<div className={styles.mainWrapper}>
			<div className={styles.mainHeader}>
				<span className={styles.mainHeaderTitle}>프로탐색</span>
				<span className={styles.mainHeaderDescription}>
					우승을 앞당기는 대회 메이트를 찾기
				</span>
				{!searchToggled ? (
					<div
						className={styles.searchToggleButton}
						onClick={() => setSearchToggled(true)}>
						<MagnifyingGlassIcon className={styles.magnifyingGlassIcon} />
						검색
					</div>
				) : (
					<div
						className={styles.closeSearchButton}
						onClick={() => setSearchToggled(false)}>
						닫기
					</div>
				)}
			</div>
			{searchToggled && (
				<div className={styles.searchInputContainer}>
					<div className={styles.leftArea}>
						<MagnifyingGlassIcon
							className={styles.magnifyingGlassIcon}
							color="#a0a0a0"
						/>
						<input
							type="text"
							placeholder="프로 이름을 검색해보세요."
							value={searchValue}
							onChange={(e) => {
								setSearchValue(e.target.value)
								setSearchLength(e.target.value.length)
							}}
						/>
					</div>
					<ArrowRightCircleIcon
						className={`${styles.arrowRightCircleIcon} ${
							searchLength > 0 ? styles.activeArrowRightCircleIcon : ''
						}`}
						onClick={() => {
							if (searchLength > 0) {
								filterSearchPro(searchValue)
								setSearchValue('')
								setSearchLength(0)
								setSearchToggled(false)
							}
						}}
					/>
				</div>
			)}
			<div className={styles.mainContainer}>
				<span className={styles.mainContainerTitle}>
					<HandThumbUpIcon className={styles.handThumbUpIcon} />
					{user?.name}님께 추천드리는 프로
				</span>
			</div>
			<div className={styles.tabContainer}>
				<div
					className={`${styles.tabItem} ${
						activeTab === 'KLPGA' ? styles.activeTabItem : ''
					}`}
					onClick={() =>
						activeTab === 'KLPGA' ? setActiveTab(null) : setActiveTab('KLPGA')
					}>
					KLPGA
				</div>
				<div
					className={`${styles.tabItem} ${
						activeTab === 'KPGA' ? styles.activeTabItem : ''
					}`}
					onClick={() =>
						activeTab === 'KPGA' ? setActiveTab(null) : setActiveTab('KPGA')
					}>
					KPGA
				</div>
			</div>
			<div className={styles.proList}>
				{currentTabData.length > 0 &&
					currentTabData.map((pro) => <ProDisplay key={pro.id} pro={pro} />)}
				{currentTabData.length === 0 && (
					<div className={styles.noResultContainer}>
						<span className={styles.noResultText}>
							현재 조건에 맞는 프로가 없어요. <br />
							프로필을 업데이트 하고 제안을 받아보는 건 어떠세요?
						</span>
						<button className={styles.writeProfileButton}>프로필 작성하러 가기</button>
					</div>
				)}
			</div>
			{/* {totalPages > 1 && (
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={handlePageChange}
				/>
			)} */}
		</div>
	)
}

export default SearchPro
