import React, { useEffect, useState } from 'react'
import styles from './NoticeTab.module.scss'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'
import axios from 'axios'

export const NoticeTab = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [notices, setNotices] = useState(null)
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [currentPage, setCurrentPage] = useState(1)

	const itemsPerPage = 10

	useEffect(() => {
		const fetchNotice = async () => {
			try {
				const res = await axios.get(`${API_ENDPOINT}/boards/notice`)
				const noticeLength = res.data.length
				const mapped = res.data.map((item, index) => {
					const id = noticeLength - index
					const title = item.subject ?? '공지사항'
					const content = item.content ?? ''
					const dateObj = new Date(item.createdAt || Date.now())
					const yyyy = dateObj.getFullYear()
					const mm = String(dateObj.getMonth() + 1).padStart(2, '0')
					const dd = String(dateObj.getDate()).padStart(2, '0')
					const date = `${yyyy}.${mm}.${dd}`
					return { id, title, content, date }
				})
				setNotices(mapped)
			} catch (err) {
				console.error('error:', err)
				setNotices([]) // 실패해도 빈 배열 처리
			}
		}
		fetchNotice()
	}, [])

	const sortedNotices = notices
		? [...notices].sort((a, b) => {
				const dateA = new Date(a.date)
				const dateB = new Date(b.date)

				if (dateA.getTime() === dateB.getTime()) {
					return isNewestFirst ? b.id - a.id : a.id - b.id
				}

				return isNewestFirst ? dateB - dateA : dateA - dateB
			})
		: []

	const totalPages = Math.ceil(sortedNotices.length / itemsPerPage)
	const currentItems = sortedNotices.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	const toggle = (id) => {
		setOpenId((prev) => (prev === id ? null : id))
	}

	return (
		<div className={styles.noticePanel}>
			<SortBar
				isNewestFirst={isNewestFirst}
				onToggle={() => setIsNewestFirst((prev) => !prev)}
			/>

			<div className={styles.noticeWrapper}>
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
											<span className={styles.noticeId}>{notice.id}</span>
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
									{openId === notice.id && (
										<div className={styles.noticeContent}>
											<div className={styles.divider}></div>
											{notice.content}
										</div>
									)}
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
