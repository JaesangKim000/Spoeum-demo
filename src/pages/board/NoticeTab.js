import React, { useState } from 'react'
import styles from './NoticeTab.module.scss'
import { BarsArrowUpIcon } from '@heroicons/react/20/solid'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'

export const NoticeTab = () => {
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)

	const notices = Array.from({ length: 110 }, (_, i) => {
		const id = i + 1
		const date = new Date(2025, 6, 1 + i)
		const yyyy = date.getFullYear()
		const mm = String(date.getMonth() + 1).padStart(2, '0')
		const dd = String(date.getDate()).padStart(2, '0')
		return {
			id,
			title: '공지사항',
			content: `공지사항 ${id}의 내용입니다.`,
			date: `${yyyy}.${mm}.${dd}`,
		}
	})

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
					{currentItems.map((notice) => (
						<div key={notice.id} className={styles.noticeItem}>
							<div className={styles.noticeHeader} onClick={() => toggle(notice.id)}>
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
					))}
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
