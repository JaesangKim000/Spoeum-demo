import React, { useEffect, useMemo, useState } from 'react'
import styles from './FaqTab.module.scss'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'
import { TagFilter } from './TagFilter'

export const FaqTab = () => {
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [currentPage, setCurrentPage] = useState(1)
	const itemsPerPage = 10
	const tagList = ['결제', '오류', '계약', '문의', '기타']
	const fullTagList = ['전체', ...tagList]
	const [selectedTag, setSelectedTag] = useState('전체')

	// FAQ 목록 생성
	const faqs = useMemo(() => {
		return Array.from({ length: 40 }, (_, i) => {
			const id = i + 1
			const date = new Date(2025, 5, 1 + i)
			const yyyy = date.getFullYear()
			const mm = String(date.getMonth() + 1).padStart(2, '0')
			const dd = String(date.getDate()).padStart(2, '0')
			const randomTag = tagList[Math.floor(Math.random() * tagList.length)]
			return {
				id,
				tag: randomTag,
				question: `자주 묻는 질문 ${id}`,
				answer: `이것은 자주 묻는 질문 ${id}에 대한 답변입니다.`,
				date: `${yyyy}.${mm}.${dd}`,
			}
		})
	}, [])

	useEffect(() => {
		setOpenId(null)
	}, [currentPage, isNewestFirst, selectedTag])

	const filteredFaqs =
		selectedTag === '전체' ? faqs : [...faqs].filter((faq) => faq.tag === selectedTag)

	const sortedFaqs = [...filteredFaqs].sort((a, b) => {
		const dateA = new Date(a.date)
		const dateB = new Date(b.date)
		return isNewestFirst ? dateB - dateA : dateA - dateB
	})

	const totalPages = Math.ceil(sortedFaqs.length / itemsPerPage)
	const currentItems = sortedFaqs.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	const toggle = (id) => {
		setOpenId((prev) => (prev === id ? null : id))
	}

	return (
		<div className={styles.faqPanel}>
			<div className={styles.faqFeature}>
				<TagFilter tagList={tagList} selectedTag={selectedTag} onSelect={setSelectedTag} />
				<SortBar
					isNewestFirst={isNewestFirst}
					onToggle={() => setIsNewestFirst((prev) => !prev)}
				/>
			</div>
			<div className={styles.faqWrapper}>
				<ul className={styles.faqList}>
					{currentItems.map((faq) => (
						<div key={faq.id} className={styles.faqItem}>
							<div className={styles.faqHeader} onClick={() => toggle(faq.id)}>
								<div className={styles.faqLabel}>
									<span className={styles.faqTag}>{faq.tag}</span>
									<span className={styles.faqQuestion}>{faq.question}</span>
								</div>
								<div className={styles.faqMeta}>
									<span className={styles.faqDate}>{faq.date}</span>
									{openId === faq.id ? (
										<ChevronUpIcon className={styles.faqIcon} />
									) : (
										<ChevronDownIcon className={styles.faqIcon} />
									)}
								</div>
							</div>
							{openId === faq.id && (
								<div className={styles.faqContent}>
									<div className={styles.divider}></div>
									{faq.answer}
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
