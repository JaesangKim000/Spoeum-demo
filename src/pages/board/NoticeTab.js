import React, { useEffect, useState } from 'react'
import styles from './NoticeTab.module.scss'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'
import axios from 'axios'
import { useForm } from 'react-hook-form'

export const NoticeTab = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [notices, setNotices] = useState([])

	// 임시 공지사항 목록 생성
	// const notices = Array.from({ length: 110 }, (_, i) => {
	// 	const id = i + 1
	// 	const date = new Date(2025, 6, 1 + i)
	// 	const yyyy = date.getFullYear()
	// 	const mm = String(date.getMonth() + 1).padStart(2, '0')
	// 	const dd = String(date.getDate()).padStart(2, '0')
	// 	return {
	// 		id,
	// 		title: '공지사항',
	// 		content: `공지사항 ${id}의 내용입니다.`,
	// 		date: `${yyyy}.${mm}.${dd}`,
	// 	}
	// })

	useEffect(() => {
		const fetchNotice = async () => {
			try {
				const noticeResponse = await axios.get(`${API_ENDPOINT}/boards/notice`)
				console.log('notice response:', noticeResponse)
				const noticeData = noticeResponse.data
				const mapped = noticeData.map((item, index) => {
					const id = item.id ?? index + 1
					const title = item.subject ?? '공지사항'
					const content = item.content ?? ''
					const dateObj = new Date(item.created_at || Date.now())
					const yyyy = dateObj.getFullYear()
					const mm = String(dateObj.getMonth() + 1).padStart(2, '0')
					const dd = String(dateObj.getDate()).padStart(2, '0')
					const date = `${yyyy}.${mm}.${dd}`

					return { id, title, content, date }
				})
				setNotices(mapped)
			} catch (error) {
				console.error('error:', error)
			}
		}
		fetchNotice()
	}, [])

	const sortedNotices = [...notices].sort((a, b) => {
		const dateA = new Date(a.date)
		const dateB = new Date(b.date)
		return isNewestFirst ? dateB - dateA : dateA - dateB
	})

	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 10
	const totalPages = Math.ceil(notices.length / itemsPerPage)
	const currentItems = sortedNotices.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	const toggle = (id) => {
		setOpenId((prev) => (prev === id ? null : id))
	}

	return (
		<div className={styles.noticePanel}>
			{/* 정렬바 포함 */}
			<SortBar
				isNewestFirst={isNewestFirst}
				onToggle={() => setIsNewestFirst((prev) => !prev)}
			/>

			{/* 공지 리스트 */}
			<div className={styles.noticeWrapper}>
				<ul className={styles.noticeList}>
					{notices.length === 0 ? (
						<div className={styles.emptyState}>공지사항이 없습니다.</div>
					) : (
						currentItems.map((notice) => (
							<div key={notice.id} className={styles.noticeItem}>
								<div
									className={styles.noticeHeader}
									onClick={() => toggle(notice.id)}>
									<div className={styles.noticeLabel}>
										<span className={styles.noticeId}>{notice.id}</span>
										<span className={styles.noticeTitle}>{notice.title}</span>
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
								{openId === notice.id && (
									<div className={styles.noticeContent}>
										<div className={styles.divider}></div>
										{notice.content}
									</div>
								)}
							</div>
						))
					)}
				</ul>
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					onPageChange={setCurrentPage}
				/>
			</div>
		</div>
	)
}
