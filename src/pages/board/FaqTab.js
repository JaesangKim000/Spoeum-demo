import React, { useEffect, useMemo, useState } from 'react'
import styles from './FaqTab.module.scss'
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import { Pagination } from './Pagination'
import { SortBar } from './SortBar'
import { CategoryFilter } from './CategoryFilter'
import axios from 'axios'

// Faq 탭

export const FaqTab = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [openId, setOpenId] = useState(null)
	const [isNewestFirst, setIsNewestFirst] = useState(true)
	const [currentPage, setCurrentPage] = useState(1)
	const [selectedCategory, setSelectedCategory] = useState('전체')
	const [faqs, setFaqs] = useState(null)

	const categoryList = ['결제', '오류', '계약', '문의', '기타']
	const categoryMap = {
		payment: '결제',
		error: '오류',
		contract: '계약',
		inquiry: '문의',
		etc: '기타',
	}
	const reverseCategoryMap = Object.fromEntries(
		Object.entries(categoryMap).map(([k, v]) => [v, k]),
	)

	//faq 목록
	useEffect(() => {
		const fetchFaq = async () => {
			try {
				const paramCategory =
					selectedCategory !== '전체' ? reverseCategoryMap[selectedCategory] : undefined
				const res = await axios.get(`${API_ENDPOINT}/boards/faq`, {
					params: paramCategory ? { category: paramCategory } : undefined,
				})
				const faqLength = res.data.length
				const mapped = res.data.map((item, index) => {
					const category = categoryMap[item.category] ?? ''
					const title = item.subject ?? '자주 묻는'
					const content = item.content ?? ''
					const dateObj = new Date(item.created_at || Date.now())
					const yyyy = dateObj.getFullYear()
					const mm = String(dateObj.getMonth() + 1).padStart(2, '0')
					const dd = String(dateObj.getDate()).padStart(2, '0')
					const date = `${yyyy}.${mm}.${dd}`
					return {
						id: faqLength - index - 1,
						category,
						title,
						content,
						date,
					}
				})
				setFaqs(mapped)
			} catch (err) {
				console.error('FAQ fetch error:', err)
				setFaqs([])
			}
		}
		fetchFaq()
	}, [selectedCategory])

	// 정렬 변경 시 열려있는 faq 닫기
	useEffect(() => {
		setOpenId(null)
	}, [currentPage, isNewestFirst, selectedCategory])

	const itemsPerPage = 10

	// 날짜 순 정렬
	const sortedFaqs = useMemo(() => {
		if (!faqs) return []
		const sorted = [...faqs].sort((a, b) => {
			const dateA = new Date(a.date)
			const dateB = new Date(b.date)
			return isNewestFirst ? dateB - dateA : dateA - dateB
		})
		return sorted
	}, [faqs, isNewestFirst])

	// 각 페이지마다 보이는 공지 설정
	const totalPages = Math.ceil(sortedFaqs.length / itemsPerPage)
	const currentItems = sortedFaqs.slice(
		(currentPage - 1) * itemsPerPage,
		currentPage * itemsPerPage,
	)

	// 열고 닫기
	const toggle = (id) => {
		setOpenId((prev) => (prev === id ? null : id))
	}

	return (
		<div className={styles.faqPanel}>
			<div className={styles.faqFeature}>
				<CategoryFilter
					categoryList={categoryList}
					selectedCategory={selectedCategory}
					onSelect={setSelectedCategory}
				/>
				<SortBar
					isNewestFirst={isNewestFirst}
					onToggle={() => setIsNewestFirst((prev) => !prev)}
				/>
			</div>

			<div className={styles.faqWrapper}>
				{faqs === null ? null : faqs.length === 0 ? (
					<p className={styles.emptyState}>자주 묻는 질문이 없습니다.</p>
				) : (
					<>
						<ul className={styles.faqList}>
							{currentItems.map((faq) => (
								<li
									key={faq.id}
									className={`${styles.faqItem} ${openId === faq.id ? styles.active : ''}`}>
									<div
										className={styles.faqHeader}
										onClick={() => toggle(faq.id)}>
										<div className={styles.faqLabel}>
											<span className={styles.faqCategory}>
												{faq.category}
											</span>
											<span className={styles.faqQuestion}>{faq.title}</span>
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
									<div
										className={`${styles.faqContentWrapper} ${
											openId === faq.id ? styles.open : ''
										}`}>
										<div className={styles.faqContent}>
											{openId === faq.id && (
												<div className={styles.divider}></div>
											)}
											{openId === faq.id && faq.content}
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
