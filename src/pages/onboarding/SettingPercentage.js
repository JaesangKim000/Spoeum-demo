import React, { useEffect } from 'react'
import styles from './SettingPercentage.module.scss'
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useState, useRef } from 'react'
import { XMarkIcon } from '@heroicons/react/24/solid'

const createNumberRange = (start) => {
	return Array.from({ length: 70 - start + 1 }, (_, index) => start + index)
}

const SettingPercentage = ({
	id,
	start,
	end,
	percentage,
	onPercentageChange,
	onRankChange,
	onDelete,
}) => {
	const [isDropDownOpened, setIsDropDownOpened] = useState(false)
	const [selectedRank, setSelectedRank] = useState(end)
	const dropDownRef = useRef(null)

	const toggleDropDown = () => {
		setIsDropDownOpened((prev) => !prev)
	}
	const dropDownNumbers = createNumberRange(start > 3 ? start : 3)

	const handleItemSelect = (e, number) => {
		e.stopPropagation()
		setSelectedRank(number)
		onRankChange(id, number)
		setIsDropDownOpened(false)
	}

	const handlePercentageInputChange = (e) => {
		const inputVal = e.target.value
		const currentPropPercentage = percentage

		let processedValue

		if (inputVal !== '' && !/^\d+$/.test(inputVal)) {
			return
		}

		if (inputVal === '') {
			processedValue = null
		} else {
			processedValue = Number(inputVal)

			if (processedValue > 100) {
				processedValue = 100

				if (currentPropPercentage !== 100) {
					e.target.blur()
				}
			} else if (processedValue < 1) {
				processedValue = 1

				if (currentPropPercentage !== 1) {
					e.target.blur()
				}
			}
		}

		onPercentageChange(id, processedValue)
	}

	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
				setIsDropDownOpened(false)
			}
		}

		if (isDropDownOpened) {
			// 드롭다운이 열렸을 때만 이벤트 리스너 추가
			document.addEventListener('mousedown', handleClickOutside)
		}

		// 클린업 함수: 컴포넌트 언마운트 또는 isDropDownOpened가 false가 될 때 리스너 제거
		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isDropDownOpened])

	const isRankCut = selectedRank === 'CUT'

	return (
		<div className={styles.prizeSetting}>
			<div className={styles.settingsBox}>
				<div className={styles.settings_1}>
					<div className={styles.rankingDisplay}>
						{start}
						<div className={styles.between}>~</div>
					</div>
					<div
						className={`${styles.dropDownInput} ${isRankCut ? styles.dropDownInputCut : ''}`}
						ref={dropDownRef}
						onClick={toggleDropDown}
						role="button"
						aria-haspopup="listbox"
						aria-expanded={isDropDownOpened}>
						<div
							className={`${styles.numberDisplay} ${isRankCut ? styles.numberDisplayCut : ''}`}>
							{selectedRank !== null ? selectedRank : ''}
						</div>
						<div className={styles.dropDownIconBox}>
							<ChevronDownIcon className={styles.dropDownArrow}></ChevronDownIcon>
						</div>
						{isDropDownOpened && (
							<ul
								className={`${styles.dropDownList} ${isDropDownOpened ? styles.dropDownListOpened : styles.dropDownListClosed}`}>
								<li
									key="cut"
									className={styles.dropDownListItem}
									onClick={(e) => handleItemSelect(e, 'CUT')}>
									CUT
								</li>
								{dropDownNumbers.map((number) => (
									<li
										key={number}
										className={styles.dropDownListItem}
										onClick={(e) => handleItemSelect(e, number)}>
										{number}
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
				<div className={styles.inputWrapper}>
					<input
						type="text"
						onChange={handlePercentageInputChange}
						value={percentage !== null ? percentage : ''}></input>
					<div className={styles.suffix}>%</div>
				</div>
			</div>
			<div className={styles.delete} onClick={() => onDelete(id)}>
				<XMarkIcon className={styles.xMark}></XMarkIcon>
			</div>
		</div>
	)
}

export default SettingPercentage
