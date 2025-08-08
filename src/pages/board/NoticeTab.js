import React, { useEffect, useState } from 'react'
import styles from './NoticeTab.module.scss'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'
import axios from 'axios'

// 공지사항 탭

export const NoticeTab = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [notices, setNotices] = useState(null)
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [currentPage, setCurrentPage] = useState(1)

	const itemsPerPage = 10

	// 공지사항 불러오기
	useEffect(() => {
		const fetchNotice = async () => {
			try {
				const res = await axios.get(`${API_ENDPOINT}/boards/notice`)
				const noticeLength = res.data.length
				const mapped = res.data.map((item, index) => {
					const id = noticeLength - index // 공지사항 key
					const title = item.subject ?? '공지사항' // 제목
					const content = item.content ?? '' // 내용
					const dateObj = new Date(item.createdAt || Date.now()) // 생성일자
					const yyyy = dateObj.getFullYear()
					const mm = String(dateObj.getMonth() + 1).padStart(2, '0')
					const dd = String(dateObj.getDate()).padStart(2, '0')
					const date = `${yyyy}.${mm}.${dd}`
					return { id, title, content, date }
				})
				setNotices(mapped)
			} catch (err) {
				console.error('error:', err)
				setNotices([]) // 실패하면 빈 배열 처리
			}
		}
		fetchNotice()
	}, [])

	// 정렬 변경 시 열려있는 공지사항 닫기
	useEffect(() => {
		setOpenId(null)
	}, [currentPage, isNewestFirst])

	// 날짜순 정렬 (최신순/오래된 순)
	const sortedNotices = notices
		? [...notices]
				.sort((a, b) => {
					const dateA = new Date(a.date)
					const dateB = new Date(b.date)

					if (dateA.getTime() === dateB.getTime()) {
						return isNewestFirst ? b.id - a.id : a.id - b.id
					}

					return isNewestFirst ? dateB - dateA : dateA - dateB
				})
				// 제목 옆 번호 할당
				.map((item, index, arr) => ({
					...item,
					displayId: isNewestFirst ? arr.length - index : index + 1,
				}))
		: []

	// 각 페이지마다 보이는 공지 설정
	const totalPages = Math.ceil(sortedNotices.length / itemsPerPage)
	const currentItems = sortedNotices.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	// 열고 닫기
	const toggle = (id) => {
		setOpenId((prev) => (prev === id ? null : id))
	}

	return (
		<div className={styles.noticePanel}>
			{/*최신순/오래된 순 정렬 바 */}
			<SortBar
				isNewestFirst={isNewestFirst}
				onToggle={() => setIsNewestFirst((prev) => !prev)}
			/>
			<div className={styles.noticeWrapper}>
				{/*공지사항 수 확인 */}
				{notices === null ? (
					<p className={styles.loading}></p>
				) : notices.length === 0 ? (
					<p className={styles.emptyState}>공지사항이 없습니다.</p>
				) : (
					<>
						<ul className={styles.noticeList}>
							{currentItems.map((notice) => (
								<li
									key={notice.id}
									className={`${styles.noticeItem} ${openId === notice.id ? styles.active : ''}`}>
									<div
										className={styles.noticeHeader}
										onClick={() => toggle(notice.id)}>
										<div className={styles.noticeLabel}>
											<span className={styles.noticeId}>
												{notice.displayId}
											</span>
											<span className={styles.noticeTitle}>
												{notice.title}
											</span>
										</div>
										<div className={styles.noticeMeta}>
											<span className={styles.noticeDate}>{notice.date}</span>
											{openId === notice.id ? (
												<ChevronUpIcon className={styles.noticeIcon} />
											) : (
												<ChevronDownIcon className={styles.noticeIcon} />
											)}
										</div>
									</div>
									<div
										className={`${styles.noticeContentWrapper} ${
											openId === notice.id ? styles.open : ''
										}`}>
										<div className={styles.noticeContent}>
											{openId === notice.id && (
												<div className={styles.divider}></div>
											)}
											{openId === notice.id && notice.content}
										</div>
									</div>
								</li>
							))}
						</ul>
						<Pagination
							currentPage={currentPage}
							totalPages={totalPages}
							onPageChange={setCurrentPage}
						/>
					</>
				)}
			</div>
		</div>
	)
}
