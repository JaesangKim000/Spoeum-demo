import React, { useEffect, useState } from 'react'
import styles from './JobBoard.module.scss'
import { SortBar } from './SortBar'
import { TypeFilter } from './TypeFilter'
import { PaginationButtons } from './PaginationButtons'
import { CategoryTab } from './CategoryTab'
import axios from 'axios'
import _ from 'lodash'
import { JobPostBox } from './JobPostBox'

export const JobBoard = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [selectedTypeAll, setSelectedTypeAll] = useState(null)
	const [selectedTypeCategory, setSelectedTypeCategory] = useState(null)
	const [currentPageCategory, setCurrentPageCategory] = useState(1)
	const [currentPageAll, setCurrentPageAll] = useState(1)
	const [categoryJobPostMap, setCategoryJobPostMap] = useState({
		1: [],
		2: [],
		3: [],
	})
	const [AllJobPostList, setAllJobPostList] = useState([])

	const itemsPerPageAll = 10
	const categoryIds = [1, 2, 3]
	const typeList = ['KLPGA', 'KPGA', 'OTHER']

	useEffect(() => {
		const fetchAllCategories = async () => {
			try {
				const responses = await Promise.all(
					categoryIds.map((id) =>
						axios
							.get(`${API_ENDPOINT}/job-post/category`, {
								params: {
									category: id,
									...(selectedTypeCategory && { tourType: selectedTypeCategory }),
								},
							})
							.then((res) => [id, res.data]),
					),
				)

				const dataMap = Object.fromEntries(responses)
				console.log(dataMap)
				setCategoryJobPostMap(dataMap)
			} catch (err) {
				console.error('카테고리별 데이터 로딩 실패:', err)
			}
		}
		fetchAllCategories()
	}, [selectedTypeCategory])

	// 활성 카테고리 ID 목록 구하기
	const activeCategoryMap = Object.entries(categoryJobPostMap).filter(
		([_, obj]) => Array.isArray(obj.jobPosts) && obj.jobPosts.length > 0,
	)

	// 전체 페이지 수는 데이터 있는 카테고리 수
	const activeCategoryCount = activeCategoryMap.length

	// 현재 보여줄 카테고리
	const currentItemsCategory = activeCategoryMap?.[currentPageCategory - 1] ?? null
	const categoryJobPosts = currentItemsCategory?.[1]?.jobPosts ?? []

	useEffect(() => {
		const fetchAllJobPost = async () => {
			try {
				const responses = await axios.get(`${API_ENDPOINT}/job-post`, {
					params: {
						...(selectedTypeAll && { tourType: selectedTypeAll }),
					},
				})
				setAllJobPostList(responses.data)
			} catch (err) {
				console.error('전체 데이터 로딩 실패:', err)
			}
		}
		fetchAllJobPost()
	}, [selectedTypeAll])

	console.log(AllJobPostList)

	const sortedAllList = AllJobPostList
		? [...AllJobPostList].sort((a, b) => {
				const dateA = new Date(a.created_at)
				const dateB = new Date(b.created_at)
				return isNewestFirst ? dateB - dateA : dateA - dateB
			})
		: []

	const totalPagesAll = Math.ceil(sortedAllList.length / itemsPerPageAll)

	const currentItemsAll = sortedAllList.slice(
		(currentPageAll - 1) * itemsPerPageAll,
		currentPageAll * itemsPerPageAll,
	)

	return (
		<div className={styles.jobBoardWrapper}>
			<div className={styles.jobBoardPanel}>
				<img
					className={styles.jobBoardImage}
					src="/images/jobboard.png"
					alt="채용공고 배너"
				/>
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
					<div
						className={`${styles.jobBoardList} ${categoryJobPosts.length === 0 ? styles.empty : ''}`}>
						{categoryJobPosts.length === 0
							? '공고가 아직 없어요'
							: categoryJobPosts.map((jobPost, index) => (
									<JobPostBox key={jobPost.id ?? index} jobPost={jobPost} />
								))}
					</div>
				</div>
				<div className={styles.jobBoardAll}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_all_icon.png"
							alt="채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>전체 공고</span>
					</div>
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
					<div
						className={`${styles.jobBoardList} ${currentItemsAll.length === 0 ? styles.empty : ''}`}>
						{currentItemsAll.length === 0
							? '공고가 아직 없어요'
							: currentItemsAll.map((jobPost, index) => (
									<JobPostBox key={jobPost.id ?? index} jobPost={jobPost} />
								))}
					</div>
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
