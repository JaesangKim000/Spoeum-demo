import React from 'react'
import styles from './postItem.module.scss'
import { EllipsisVerticalIcon } from '@heroicons/react/24/solid'
import { useEffect, useState, useRef } from 'react'
import PreviewModal from './PreviewModal'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const PostItem = ({ data, status = 'active', onDelete, onClose }) => {
	const [itemTitle, setItemTitle] = useState('')
	const [itemData, setItemData] = useState(data)
	const [timePassed, setTimePassed] = useState('')
	const [isOpen, setIsOpen] = useState(false)
	const [isDeleteConfirmModalOpen, setIsDeleteConfirmModalOpen] = useState(false)
	const navigate = useNavigate()

	// 드롭다운 관련 상태
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)
	const dropdownRef = useRef(null)

	// Drag 관련 상태들
	const modalRef = useRef(null)
	const [isDragging, setIsDragging] = useState(false)
	const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
	const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 })
	const [hasBeenDragged, setHasBeenDragged] = useState(false)

	// 드롭다운 외부 클릭 감지
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsDropdownOpen(false)
			}
		}

		document.addEventListener('mousedown', handleClickOutside)
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [])

	// Drag 관련 함수들
	const handleMouseDown = (e) => {
		if (modalRef.current) {
			const rect = modalRef.current.getBoundingClientRect()
			setDragOffset({
				x: e.clientX - rect.left,
				y: e.clientY - rect.top,
			})
			setIsDragging(true)
		}
	}

	const handleMouseMove = (e) => {
		if (isDragging && modalRef.current) {
			const newX = e.clientX - dragOffset.x
			const newY = e.clientY - dragOffset.y

			// 화면 경계 체크
			const maxX = window.innerWidth - modalRef.current.offsetWidth
			const maxY = window.innerHeight - modalRef.current.offsetHeight

			const clampedX = Math.max(0, Math.min(newX, maxX))
			const clampedY = Math.max(0, Math.min(newY, maxY))

			modalRef.current.style.transform = `translate(${clampedX}px, ${clampedY}px)`

			// 위치 업데이트
			setModalPosition({ x: clampedX, y: clampedY })
			setHasBeenDragged(true)
		}
	}

	const handleMouseUp = () => {
		setIsDragging(false)
	}

	const handleDropDown = (e) => {
		e.stopPropagation() // 이벤트 버블링 방지
		setIsDropdownOpen(!isDropdownOpen)
	}

	const handleDropdownAction = async (action, e) => {
		console.log('Dropdown action:', action)
		if (action === 'edit') {
			console.log('edit')
			sessionStorage.setItem('editPostItem', JSON.stringify(itemData))
			sessionStorage.setItem('timePassed', timePassed)
			navigate('/test/postManage/edit')
		} else if (action === 'close') {
			console.log('close')
			try {
				e.stopPropagation()
				const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
				const response = await axios.patch(
					`${API_ENDPOINT}/job-post/${itemData.id}/close`,
					{},
					{
						headers: {
							Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
						},
					},
				)
				console.log('response: ', response)
				if (response.status >= 200 && response.status < 300) {
					// 마감 성공 시 콜백 함수 호출
					if (onClose) {
						onClose(itemData.id)
					} else {
						// 콜백이 없으면 기존처럼 새로고침
						navigate(0)
					}
				} else {
					alert('공고 마감에 실패했습니다.')
				}
			} catch (error) {
				console.error('Error closing job post:', error)
			}
		} else if (action === 'delete') {
			console.log('delete')
			e.stopPropagation()
			setIsDeleteConfirmModalOpen(true)
		}
		setIsDropdownOpen(false)
	}

	// Drag 이벤트 리스너
	useEffect(() => {
		if (isDragging) {
			document.addEventListener('mousemove', handleMouseMove)
			document.addEventListener('mouseup', handleMouseUp)
			return () => {
				document.removeEventListener('mousemove', handleMouseMove)
				document.removeEventListener('mouseup', handleMouseUp)
			}
		}
	}, [isDragging, dragOffset])

	// 모달이 열릴 때 위치 설정
	useEffect(() => {
		if (isOpen && modalRef.current) {
			let targetX, targetY

			if (hasBeenDragged) {
				// 이전에 드래그한 위치가 있으면 그 위치 사용
				targetX = modalPosition.x
				targetY = modalPosition.y
			} else {
				// 처음 열리는 경우 화면 중앙에 위치
				const modalWidth = 360
				const modalHeight = 640
				targetX = (window.innerWidth - modalWidth) / 2
				targetY = (window.innerHeight - modalHeight) / 2
			}

			modalRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
		}
	}, [isOpen, hasBeenDragged, modalPosition])

	// 컴포넌트가 언마운트될 때 모달 위치 초기화
	useEffect(() => {
		return () => {
			setHasBeenDragged(false)
			setModalPosition({ x: 0, y: 0 })
		}
	}, [])

	const formatNumber = (num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	useEffect(() => {
		setItemData(data)
	}, [data])

	useEffect(() => {
		const defineItemTitle = () => {
			console.log('itemData', itemData)
			let title = ''
			if (itemData.contractType === 'single') {
				title = '[단기계약] ' + itemData.subject
			} else if (itemData.contractType === 'long_term') {
				title = '[장기계약] ' + itemData.subject
			} else if (itemData.contractType === 'year_first_half') {
				title = '[기간계약(상반기)] ' + itemData.subject
			} else if (itemData.contractType === 'year_second_half') {
				title = '[기간계약(하반기)] ' + itemData.subject
			} else if (itemData.contractType === 'both') {
				title = '[기간계약(상반기/하반기)] ' + itemData.subject
			}
			setItemTitle(title)
			console.log('title', title)
		}
		defineItemTitle()
	}, [])

	useEffect(() => {
		const calculateTimePassed = () => {
			const now = new Date()
			const createdAt = new Date(itemData.createdAt)
			const timeDiff = now.getTime() - createdAt.getTime()

			const minutes = Math.floor(timeDiff / (1000 * 60))
			const hours = Math.floor(timeDiff / (1000 * 60 * 60))
			const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
			const weeks = Math.floor(days / 7)
			const months = Math.floor(days / 30)

			let timeString = ''

			if (minutes < 60) {
				timeString = `${minutes}분 전`
			} else if (hours < 24) {
				timeString = `${hours}시간 전`
			} else if (days < 7) {
				timeString = `${days}일 전`
			} else if (weeks < 4) {
				timeString = `${weeks}주 전`
			} else {
				timeString = `${months}개월 전`
			}

			setTimePassed(timeString)
		}

		if (itemData.createdAt) {
			calculateTimePassed()
		}
	}, [itemData.createdAt])

	const handleDeleteConfirm = async () => {
		console.log('deleteConfirm')
		try {
			const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
			const response = await axios.delete(`${API_ENDPOINT}/job-post/${itemData.id}`, {
				headers: {
					Authorization: 'Bearer ' + JSON.parse(localStorage.getItem('token')),
				},
			})
			console.log('response: ', response)
			if (response.status >= 200 && response.status < 300) {
				setIsDeleteConfirmModalOpen(false)
				// 삭제 성공 시 콜백 함수 호출
				if (onDelete) {
					onDelete(itemData.id)
				} else {
					// 콜백이 없으면 기존처럼 새로고침
					navigate(0)
				}
			} else {
				alert('공고 삭제에 실패했습니다.')
			}
		} catch (error) {
			console.error('Error deleting job post:', error)
		}
	}

	const renderDisplayIcon = () => {
		const isTerm = itemData.termContract !== null
		const isDomestic = itemData.domesticContract !== null
		const isOverseas = itemData.overseasContract !== null

		if (itemData.contractType === 'single') {
			return (
				<>
					<span className={styles.displayIcon}>단기계약</span>
					{isDomestic && (
						<span className={styles.displayIcon}>
							{itemData.domesticContract.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{itemData.overseasContract.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{isDomestic && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData.domesticContract.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData.domesticContract.weeklySalaryCutFail)}원
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData.overseasContract.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData.overseasContract.weeklySalaryCutFail)}원
						</span>
					)}
				</>
			)
		} else if (itemData.contractType === 'long_term') {
			return (
				<>
					<span className={styles.displayIcon}>장기계약</span>
					{isDomestic && (
						<span className={styles.displayIcon}>
							{itemData.domesticContract.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{itemData.overseasContract.payRollCycles === 'weekly'
								? '주급'
								: '일시불제'}
						</span>
					)}
					{isDomestic && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData.domesticContract.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData.domesticContract.weeklySalaryCutFail)}원
						</span>
					)}
					{!isDomestic && isOverseas && (
						<span className={styles.displayIcon}>
							{formatNumber(itemData.overseasContract.weeklySalaryCutThrough)}원 /{' '}
							{formatNumber(itemData.overseasContract.weeklySalaryCutFail)}원
						</span>
					)}
				</>
			)
		} else if (itemData.contractType === 'year_first_half') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (상반기)</span>
					<span className={styles.displayIcon}>
						{itemData.termContract.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData.termContract.salaryAmountForPeriod)}원
					</span>
				</>
			)
		} else if (itemData.contractType === 'year_second_half') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (하반기)</span>
					<span className={styles.displayIcon}>
						{itemData.termContract.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData.termContract.salaryAmountForPeriod)}원
					</span>
				</>
			)
		} else if (itemData.contractType === 'both') {
			return (
				<>
					<span className={styles.displayIcon}>기간계약 (상반기/하반기)</span>
					<span className={styles.displayIcon}>
						{itemData.termContract.payRollCycles === 'weekly' ? '주급' : '일시불제'}
					</span>
					<span className={styles.displayIcon}>
						{formatNumber(itemData.termContract.salaryAmountForPeriod)}원
					</span>
				</>
			)
		}
	}

	return (
		<>
			{isDeleteConfirmModalOpen && (
				<div className={styles.deleteConfirmModal}>
					<div className={styles.deleteConfirmModalTitle}>공고를 삭제하시겠어요?</div>
					<div className={styles.deleteConfirmModalButtons}>
						<button
							className={styles.deleteCancelButton}
							onClick={() => setIsDeleteConfirmModalOpen(false)}>
							취소
						</button>
						<button
							className={styles.deleteConfirmButton}
							onClick={() => handleDeleteConfirm()}>
							삭제
						</button>
					</div>
				</div>
			)}
			<div className={styles.postItemContainer} onClick={() => setIsOpen(true)}>
				<div className={styles.postItemFirstClassContainer}>
					<div
						className={`${styles.postItemFirstClassTitle} ${
							status === 'closed' ? styles.closedPostTitle : ''
						}`}>
						{itemTitle}
					</div>
					<div className={styles.dropdownContainer} ref={dropdownRef}>
						<EllipsisVerticalIcon
							className={styles.threeDots}
							onClick={handleDropDown}
						/>
						{isDropdownOpen && (
							<div className={styles.dropdownMenu}>
								<div
									className={`${styles.dropdownItem} ${
										status === 'closed' ? styles.closedDropdownItem : ''
									}`}
									onClick={(e) => handleDropdownAction('edit', e)}>
									수정
								</div>
								<div
									className={`${styles.dropdownItem} ${
										status === 'closed' ? styles.closedDropdownItem : ''
									}`}
									onClick={(e) => handleDropdownAction('close', e)}>
									마감
								</div>
								<div
									className={`${styles.dropdownItem} ${styles.deleteItem}`}
									onClick={(e) => handleDropdownAction('delete', e)}>
									삭제
								</div>
							</div>
						)}
					</div>
				</div>
				<div className={styles.postItemSecondClassContainer}>{renderDisplayIcon()}</div>
				<div className={styles.postItemThirdClassContainer}>
					<div className={styles.timePassed}>{timePassed}</div>
				</div>
			</div>
			{isOpen && (
				<div
					ref={modalRef}
					style={{
						position: 'fixed',
						top: 0,
						left: 0,
						zIndex: 1000,
						// cursor: isDragging ? 'grabbing' : 'grab',
						cursor: 'default',
					}}
					onMouseDown={handleMouseDown}
					onClick={(e) => e.stopPropagation()}>
					<PreviewModal
						isOpen={isOpen}
						onClose={() => setIsOpen(false)}
						writtenData={{
							jobPostTitle: itemData.subject,
							jobPostBrief: itemData.content,
						}}
						data={itemData}
						timePassed={timePassed}
					/>
				</div>
			)}
		</>
	)
}

export default PostItem
