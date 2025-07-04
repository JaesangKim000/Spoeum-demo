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
	percentage,
	onPercentageChange,
	onRankChange,
	onDelete,
}) => {
	const [isDropDownOpened, setIsDropDownOpened] = useState(false)
	const [selectedRank, setSelectedRank] = useState(null)
	const dropDownRef = useRef(null)

	const toggleDropDown = () => {
		setIsDropDownOpened((prev) => !prev)
	}
	const dropDownNumbers = createNumberRange(start > 3 ? start : 3)

	const handleItemSelect = (number) => {
		setSelectedRank(number)
		onRankChange(id, number)
		setIsDropDownOpened(false)
	}

	const handlePercentageInputChange = (e) => {
		const inputVal = e.target.value
		const currentPropPercentage = percentage

		let processedValue

		if (inputVal !== '' && !/^\d+$/.test(inputVal)) {
			// 이 경우, `value={percentage !== null ? percentage : ''}` 때문에
			// input 필드는 자동으로 이전 유효한 값으로 되돌아갑니다.
			// 함수는 여기서 종료하여 상태 업데이트를 막습니다.
			return
		}

		// 2. 입력값이 빈 문자열인 경우
		if (inputVal === '') {
			processedValue = null // null로 처리하여 '입력 없음' 상태를 나타냄
		}
		// 3. 입력값이 숫자로만 구성된 경우
		else {
			processedValue = Number(inputVal)

			// 100 초과 또는 1 미만일 경우 값 조정 및 focus out 처리
			if (processedValue > 100) {
				processedValue = 100
				// 이전 prop percentage가 100이 아니었다면 blur (불필요한 blur 방지)
				if (currentPropPercentage !== 100) {
					e.target.blur()
				}
			} else if (processedValue < 1) {
				// 빈 문자열이 아닌 경우에만 1 미만 처리
				processedValue = 1
				// 이전 prop percentage가 1이 아니었다면 blur
				if (currentPropPercentage !== 1) {
					e.target.blur()
				}
			}
		}

		// 최종적으로 유효성 검사와 값 조정이 완료된 `processedValue`를 부모에게 전달합니다.
		// `onPercentageChange`는 부모로부터 받은 콜백 함수입니다.
		// 자신의 `id`와 함께 전달하여 부모가 어떤 항목을 업데이트할지 알 수 있도록 합니다.
		onPercentageChange(id, processedValue)
	}

	useEffect(() => {
		const handleClickOutside = (event) => {
			// dropdownRef.current가 존재하고, 클릭된 요소가 드롭다운 영역 안에 포함되지 않으면
			if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
				setIsDropDownOpened(false) // 드롭다운 닫기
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
	}, [isDropDownOpened]) // isDropDownOpened 상태가 변경될 때마다 이 useEffect 실행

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
									onClick={() => handleItemSelect('CUT')}>
									CUT
								</li>
								{dropDownNumbers.map((number) => (
									<li
										key={number}
										className={styles.dropDownListItem}
										onClick={() => handleItemSelect(number)}>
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
