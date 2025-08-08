import React, { useEffect, useState } from 'react'
import styles from './JobBoard.module.scss'
import { SortBar } from './SortBar' // 정렬 바 컴포넌트
import { TypeFilter } from './TypeFilter' // 타입 필터 컴포넌트
import { PaginationButtons } from './PaginationButtons' // 페이지네이션 버튼
import { CategoryTab } from './CategoryTab' // 카테고리 페이지 전환 탭
import axios from 'axios'
import _ from 'lodash'
import { JobPostBox } from './JobPostBox' // 공고 박스 컴포넌트

export const JobBoard = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT // API 주소
	const [isNewestFirst, setIsNewestFirst] = useState(true) // 최신순 정렬 여부
	const [selectedTypeAll, setSelectedTypeAll] = useState(null) // 전체 공고 타입 필터
	const [selectedTypeCategory, setSelectedTypeCategory] = useState(null) // 카테고리별 타입 필터
	const [currentPageCategory, setCurrentPageCategory] = useState(1) // 현재 카테고리 페이지
	const [currentPageAll, setCurrentPageAll] = useState(1) // 전체 공고 페이지
	const [categoryJobPostMap, setCategoryJobPostMap] = useState({
		1: [],
		2: [],
		3: [],
	}) // 카테고리별 공고 데이터
	const [AllJobPostList, setAllJobPostList] = useState([]) // 전체 공고 데이터

	const itemsPerPageAll = 10 // 전체 공고 페이지당 아이템 수
	const categoryIds = [1, 2, 3] // 카테고리 ID 리스트
	const typeList = ['KLPGA', 'KPGA', 'OTHER'] // 타입 리스트

	// 카테고리별 공고 데이터 로딩
	useEffect(() => {
		const fetchAllCategories = async () => {
			try {
				const responses = await Promise.all(
					categoryIds.map((id) =>
						axios
							.get(`${API_ENDPOINT}/job-post/category`, {
								params: {
									category: id,
									...(selectedTypeCategory && { tourType: selectedTypeCategory }), // 타입 필터 적용
								},
							})
							.then((res) => [id, res.data]),
					),
				)

				const dataMap = Object.fromEntries(responses) // {카테고리ID: 데이터} 형태로 변환
				setCategoryJobPostMap(dataMap)
			} catch (err) {
				console.error('카테고리별 데이터 로딩 실패:', err)
			}
		}
		fetchAllCategories()
	}, [selectedTypeCategory])

	// 데이터 있는 카테고리만 추출
	const activeCategoryMap = Object.entries(categoryJobPostMap).filter(
		([_, obj]) => Array.isArray(obj.jobPosts) && obj.jobPosts.length > 0,
	)

	const activeCategoryCount = activeCategoryMap.length // 활성 카테고리 수

	// 현재 보여줄 카테고리 공고
	const currentItemsCategory = activeCategoryMap?.[currentPageCategory - 1] ?? null
	const categoryJobPosts = currentItemsCategory?.[1]?.jobPosts ?? []

	// 전체 공고 데이터 로딩
	useEffect(() => {
		const fetchAllJobPost = async () => {
			try {
				const responses = await axios.get(`${API_ENDPOINT}/job-post`, {
					params: {
						...(selectedTypeAll && { tourType: selectedTypeAll }), // 타입 필터 적용
					},
				})
				setAllJobPostList(responses.data)
			} catch (err) {
				console.error('전체 데이터 로딩 실패:', err)
			}
		}
		fetchAllJobPost()
	}, [selectedTypeAll])

	// 최신순/오래된순 정렬
	const sortedAllList = AllJobPostList
		? [...AllJobPostList].sort((a, b) => {
				const dateA = new Date(a.created_at)
				const dateB = new Date(b.created_at)
				return isNewestFirst ? dateB - dateA : dateA - dateB
			})
		: []

	// 전체 페이지 수 계산
	const totalPagesAll = Math.ceil(sortedAllList.length / itemsPerPageAll)

	// 현재 페이지의 전체 공고
	const currentItemsAll = sortedAllList.slice(
		(currentPageAll - 1) * itemsPerPageAll,
		currentPageAll * itemsPerPageAll,
	)

	return (
		<div className={styles.jobBoardWrapper}>
			<div className={styles.jobBoardPanel}>
				{/* 채용공고 배너 */}
				<img
					className={styles.jobBoardImage}
					src="/images/jobboard.png"
					alt="채용공고 배너"
				/>
				{/* 카테고리별 공고 영역 */}
				<div className={styles.jobBoardCategory}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src={
								currentPageCategory === 1
									? '/images/jobboard_category1_icon.png'
									: currentPageCategory === 2
										? '/images/jobboard_category2_icon.png'
										: '/images/jobboard_category3_icon.png'
							}
							alt="카테고리 채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>
							{currentPageCategory === 1 && '단기간 고수익을 보장하는 프리미엄 공고'}
							{currentPageCategory === 2 && '글로벌 꿈의 무대, 해외 대회 동행 기회'}
							{currentPageCategory === 3 && '안정성 최고의 대우, 연봉제 캐디 포지션'}
						</span>
					</div>
					{/* 타입 필터 & 카테고리 페이지 전환 */}
					<div className={styles.jobBoardUtils}>
						<TypeFilter
							typeList={typeList}
							selectedType={selectedTypeCategory}
							onSelect={setSelectedTypeCategory}
						/>
						<CategoryTab
							currentPageCategory={currentPageCategory}
							activeCategoryCount={activeCategoryCount}
							onPageChange={setCurrentPageCategory}
						/>
					</div>
					{/* 카테고리 공고 리스트 */}
					<div
						className={`${styles.jobBoardList} ${categoryJobPosts.length === 0 ? styles.empty : ''}`}>
						{categoryJobPosts.length === 0
							? '공고가 아직 없어요'
							: categoryJobPosts.map((jobPost, index) => (
									<JobPostBox key={jobPost.id ?? index} jobPost={jobPost} />
								))}
					</div>
				</div>
				{/* 전체 공고 영역 */}
				<div className={styles.jobBoardAll}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_all_icon.png"
							alt="채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>전체 공고</span>
					</div>
					{/* 타입 필터 & 정렬 */}
					<div className={styles.jobBoardUtils}>
						<TypeFilter
							typeList={typeList}
							selectedType={selectedTypeAll}
							onSelect={setSelectedTypeAll}
						/>
						<SortBar
							isNewestFirst={isNewestFirst}
							onToggle={() => setIsNewestFirst((prev) => !prev)}
						/>
					</div>
					{/* 전체 공고 리스트 */}
					<div
						className={`${styles.jobBoardList} ${currentItemsAll.length === 0 ? styles.empty : ''}`}>
						{currentItemsAll.length === 0
							? '공고가 아직 없어요'
							: currentItemsAll.map((jobPost, index) => (
									<JobPostBox key={jobPost.id ?? index} jobPost={jobPost} />
								))}
					</div>
					{/* 페이지네이션 버튼 */}
					<PaginationButtons
						currentPageAll={currentPageAll}
						totalPages={totalPagesAll}
						onPageChange={setCurrentPageAll}
					/>
				</div>
			</div>
		</div>
	)
}
