import React from 'react'
import styles from './postManageDefaultView.module.scss'
import { useState } from 'react'
import Pagination from '../../components/Pagination/Pagination'
import { useEffect } from 'react'
import axios from 'axios'
import { PencilIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import PostItem from '../../components/postItem/postItem'

const PostManageDefaultView = () => {
	const [tab, setTab] = useState('진행중')
	const [currentPage, setCurrentPage] = useState(1)
	const [myPostList, setMyPostList] = useState([])
	const [activeMyPostList, setActiveMyPostList] = useState([])
	const [closedMyPostList, setClosedMyPostList] = useState([])
	const [loading, setLoading] = useState(false)
	const [dataLoaded, setDataLoaded] = useState(false)
	const [error, setError] = useState(null)
	const navigate = useNavigate()
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	const fetchMyPostList = async () => {
		try {
			setLoading(true)
			setError(null)

			const token = localStorage.getItem('token')
			console.log('토큰 확인:', token)

			if (!token) {
				setError('로그인이 필요합니다.')
				return
			}

			const parsedToken = JSON.parse(token)
			console.log('파싱된 토큰:', parsedToken)
			console.log('API 요청 시작:', `${API_ENDPOINT}/job-post/user/me`)
			console.log('헤더:', { Authorization: 'Bearer ' + parsedToken })

			const response = await axios.get(`${API_ENDPOINT}/job-post/user/me`, {
				headers: {
					Authorization: 'Bearer ' + parsedToken,
				},
				timeout: 10000, // 10초 타임아웃 설정
			})

			console.log('서버 응답 데이터:', response.data)
			setMyPostList(response.data)
			setDataLoaded(true)
		} catch (err) {
			console.error('API 요청 실패:', err)
			console.error('에러 상세:', {
				message: err.message,
				code: err.code,
				response: err.response?.data,
				status: err.response?.status,
			})

			if (err.code === 'NETWORK_ERROR' || err.message === 'Network Error') {
				setError('네트워크 연결을 확인해주세요.')
			} else if (err.response) {
				// 서버에서 응답을 받았지만 에러 상태인 경우
				if (err.response.status === 401) {
					setError('인증이 만료되었습니다. 다시 로그인해주세요.')
				} else {
					setError(`서버 오류: ${err.response.status}`)
				}
			} else if (err.request) {
				// 요청은 보냈지만 응답을 받지 못한 경우
				setError('서버에 연결할 수 없습니다.')
			} else {
				setError('알 수 없는 오류가 발생했습니다.')
			}

			setMyPostList([])
			setDataLoaded(true)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchMyPostList()
	}, [])

	useEffect(() => {
		const fetchActiveMyPostList = () => {
			const activeMyPostList = myPostList.filter((post) => post.status === 'processing')
			setActiveMyPostList(activeMyPostList)
		}
		const fetchClosedMyPostList = () => {
			const closedMyPostList = myPostList.filter((post) => post.status === 'closed')
			setClosedMyPostList(closedMyPostList)
		}
		fetchActiveMyPostList()
		fetchClosedMyPostList()
		console.log('activeMyPostList:', activeMyPostList)
		console.log('closedMyPostList:', closedMyPostList)
	}, [myPostList])

	// 임시 데이터 (실제로는 API에서 가져올 데이터)
	const totalItems = myPostList.length // 실제 데이터 길이 사용
	const itemsPerPage = 5 // 페이지당 아이템 수
	const totalPages = Math.ceil(totalItems / itemsPerPage)

	const handlePageChange = (page) => {
		setCurrentPage(page)
		// 여기서 해당 페이지의 데이터를 가져오는 로직 추가
		console.log(`페이지 ${page}로 이동`)
	}

	const handleDeletePost = (deletedPostId) => {
		// 삭제 후 데이터를 다시 가져옴
		fetchMyPostList()
	}

	const handleClosePost = (closedPostId) => {
		// 마감 후 데이터를 다시 가져옴
		fetchMyPostList()
	}

	return (
		<div className={styles.postManageDefaultView}>
			<span className={styles.postManageTitle}>공고 관리</span>
			<div className={styles.tabContainer}>
				<div
					className={`${styles.tabItem} ${tab === '진행중' ? styles.activeTab : ''}`}
					onClick={() => setTab('진행중')}>
					진행중 {activeMyPostList.length}
				</div>
				<div
					className={`${styles.tabItem} ${tab === '마감' ? styles.activeTab : ''}`}
					onClick={() => setTab('마감')}>
					마감 {closedMyPostList.length}
				</div>
			</div>
			<div className={styles.postManageList}>
				{loading && (
					<div style={{ padding: '20px', textAlign: 'center' }}>
						데이터를 불러오는 중...
					</div>
				)}

				{error && (
					<div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
						{error}
					</div>
				)}

				{!loading &&
					!error &&
					tab === '진행중' &&
					activeMyPostList &&
					activeMyPostList?.length > 0 && (
						<div className={styles.postItemContainer}>
							{activeMyPostList.map((post) => (
								<PostItem
									key={post.id}
									data={post}
									onDelete={handleDeletePost}
									onClose={handleClosePost}
								/>
							))}
						</div>
					)}

				{!loading &&
					!error &&
					tab === '마감' &&
					closedMyPostList &&
					closedMyPostList?.length > 0 && (
						<div className={styles.postItemContainer}>
							{closedMyPostList.map((post) => (
								<PostItem
									key={post.id}
									data={post}
									status="closed"
									onDelete={handleDeletePost}
									onClose={handleClosePost}
								/>
							))}
						</div>
					)}
				{!loading &&
					!error &&
					dataLoaded &&
					tab === '진행중' &&
					activeMyPostList &&
					activeMyPostList?.length === 0 && (
						<div className={styles.noActivePostWrapper}>
							<span className={styles.noPostText}>진행중인 공고가 없어요.</span>
							<span className={styles.noPostText}>
								지금 바로 인재를 찾는 공고를 작성해보세요!
							</span>
							<div
								className={styles.jobPostButton}
								onClick={() => navigate('/test/JobPostFirstPageView')}>
								<span className={styles.jobPostButtonText}>
									여러 캐디 지원자를 받아보고 싶어요
								</span>
								<div className={styles.jobPostButtonSecond}>
									<PencilIcon className={styles.jobPostButtonSecondIcon} />
									<span className={styles.jobPostButtonSecondText}>
										공고작성 바로가기
									</span>
								</div>
							</div>
						</div>
					)}

				{!loading && !error && tab === '마감' && closedMyPostList.length === 0 && (
					<div className={styles.noClosedPostWrapper}>
						<span className={styles.noClosedPostText}>마감된 공고가 아직 없어요.</span>
					</div>
				)}

				{/* 페이지네이션 - 6개 이상일 때만 표시 */}
				{totalPages > 1 && (
					<Pagination
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
						itemsPerPage={itemsPerPage}
					/>
				)}
			</div>
		</div>
	)
}

export default PostManageDefaultView
