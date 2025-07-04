import React from 'react'
import styles from './IncentiveModal.module.scss'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import { useState, useEffect } from 'react'
import SettingPercentage from './SettingPercentage'
import { PlusIcon } from '@heroicons/react/24/solid'
import { ExclamationCircleIcon } from '@heroicons/react/24/solid'

const IncentiveModal = ({ isModalOpen, onFinish, onReturn }) => {
	const [isAlertMessageVisible, setIsAlertMessageVisible] = useState(false)
	const [isPreTaxPrize, setIsPreTaxPrize] = useState(true)
	const [incentiveSettings, setIncentiveSettings] = useState([
		{ id: 1, start: 1, end: 1, percentage: null },
	])
	useEffect(() => {
		let timer // 타이머 ID를 저장할 변수

		// isAlertModalOpened가 true일 때만 타이머를 설정합니다.
		if (isAlertMessageVisible) {
			timer = setTimeout(() => {
				setIsAlertMessageVisible(false) // 3초 (3000ms) 후에 isAlertModalOpened를 false로 변경하여 모달을 닫습니다.
			}, 3000) // 3000 밀리초 = 3초
		}

		// 클린업 함수:
		// 컴포넌트가 언마운트되거나, isAlertModalOpened 상태가 다시 변경되어
		// useEffect가 재실행될 때, 이전 타이머가 남아있다면 이를 제거합니다.
		// 이는 메모리 누수를 방지하고, 여러 개의 타이머가 동시에 실행되는 것을 막습니다.
		return () => {
			clearTimeout(timer) // 설정된 타이머를 취소합니다.
		}
	}, [isAlertMessageVisible]) // 의존성 배열: isAlertModalOpened 상태가 변경될 때마다 이 useEffect가 다시 실행됩니다.

	const processPercentageInput = (inputVal, currentPercentage) => {
		let processedValue

		if (inputVal !== '' && !/^\d+$/.test(inputVal)) {
			return currentPercentage // 유효하지 않으면 현재 값 유지
		}

		if (inputVal === '') {
			processedValue = null // 빈 문자열은 null로 처리
		} else {
			processedValue = Number(inputVal)

			// 1~100 범위 제한
			if (processedValue > 100) {
				processedValue = 100
			} else if (processedValue < 1) {
				processedValue = 1
			}
		}
		return processedValue
	}

	const handleFirstPrizePercentageChange = (e) => {
		const firstPrizeSetting = incentiveSettings.find((s) => s.id === 1) // id 1인 "우승" 항목 찾기
		if (!firstPrizeSetting) return // 혹시 항목이 없으면 바로 종료

		const currentPercentage = firstPrizeSetting.percentage // 현재 "우승" 항목의 percentage 값
		const processedValue = processPercentageInput(e.target.value, currentPercentage)

		// processedValue가 현재 값과 다르고, 특정 경계값(1 또는 100)으로 조정되었다면 blur 처리
		if (
			processedValue !== currentPercentage &&
			(processedValue === 100 || processedValue === 1)
		) {
			e.target.blur()
		}

		// 유효성 검사와 조정이 완료된 값을 부모 상태로 업데이트
		updateSettingPercentage(firstPrizeSetting.id, processedValue)
	}

	if (isModalOpen === false) {
		return null
	}

	const incentiveOption = [
		{ label: '상금 표기액', value: true },
		{ label: '상금 실수령액', value: false },
	]

	const updateSettingPercentage = (idToUpdate, newPercentage) => {
		setIncentiveSettings((prevSettings) => {
			return prevSettings.map((setting) => {
				if (setting.id === idToUpdate) {
					return { ...setting, percentage: newPercentage }
				}
				return setting
			})
		})
	}

	const updateSettingRank = (idToUpdate, newRank) => {
		setIncentiveSettings((prevSettings) => {
			return prevSettings.map((setting) => {
				if (setting.id === idToUpdate) {
					return { ...setting, end: newRank }
				}
				return setting
			})
		})
	}

	const handleAddSettings = () => {
		const lastSetting = incentiveSettings[incentiveSettings.length - 1]

		// 1. 유효성 검사 먼저 수행 (setIncentiveSettings 호출 전에)
		if (lastSetting.end === null || lastSetting.percentage === null) {
			setIsAlertMessageVisible(true) // 경고 토스트 메시지 열기
			return // <--- 유효성 검사 실패 시 여기서 함수 실행을 완전히 중지합니다.
		}

		setIncentiveSettings((prevSettings) => {
			// prevSettings는 이 시점에서 유효한 배열임이 보장됩니다.
			const newId =
				prevSettings.length > 0
					? Math.max(...prevSettings.map((setting) => setting.id)) + 1
					: 1

			const newSetting = {
				id: newId,
				start: lastSetting.end + 1,
				end: null, // 새로운 항목은 사용자가 입력하도록 null
				percentage: null, // 새로운 항목은 사용자가 입력하도록 null
			}

			return [...prevSettings, newSetting] // 새로운 배열을 반환합니다.
		})
	}
	const handleDeleteSetting = (idToDelete) => {
		setIncentiveSettings((prevSettings) => {
			const indexToDelete = prevSettings.findIndex((s) => s.id === idToDelete)

			// 삭제할 항목이 없거나, 첫 번째 '우승' 항목인 경우 (삭제 불가)
			if (indexToDelete === -1 || prevSettings[indexToDelete].id === 1) {
				// 필요하다면 여기에 경고 메시지 로직을 추가할 수 있습니다.
				return prevSettings
			}

			const updatedSettings = prevSettings.filter((s) => s.id !== idToDelete)

			// 삭제된 항목이 중간에 있는 경우 (마지막 항목이 아닌 경우)
			// (indexToDelete는 삭제 전의 인덱스이므로, 마지막 항목이면 prevSettings.length - 1과 같음)
			if (indexToDelete < prevSettings.length - 1) {
				// 삭제된 항목의 다음 항목 (updatedSettings에서는 indexToDelete에 위치하게 됨)
				// 이 항목의 start를 삭제된 항목의 start로 업데이트
				const deletedSettingStart = prevSettings[indexToDelete].start

				if (updatedSettings[indexToDelete]) {
					// 다음 항목이 존재하는지 확인
					updatedSettings[indexToDelete] = {
						...updatedSettings[indexToDelete],
						start: deletedSettingStart, // 삭제된 항목의 start로 변경
					}
				}
				// 만약 다음 항목이 없을 경우, (예: 마지막에서 두번째 항목을 지워서 마지막 항목이 된 경우)
				// 굳이 start를 변경할 필요는 없습니다.
			}

			// 만약 삭제 후, 첫 번째 항목 (id:1)이 아닌 다른 항목이 하나만 남게 되는 경우,
			// 그 항목이 첫 번째 항목의 end + 1로 start가 되어야 합니다. (추가하기 로직에서 이미 적용됨)

			return updatedSettings
		})
	}

	const isAddButtonVisible = incentiveSettings[incentiveSettings.length - 1]?.end !== 'CUT'

	return (
		<div className={styles.modalOverlay}>
			<div className={styles.modalContainer}>
				<ToggleButtonGroup
					toggleFieldLabel="인센티브"
					toggleFieldVariable={isPreTaxPrize}
					toggleOption={incentiveOption}
					onChange={setIsPreTaxPrize}
					styleMode={styles}></ToggleButtonGroup>
				<div className={styles.prizeSettingContainer}>
					{incentiveSettings.map((setting) => {
						if (setting.id === 1) {
							return (
								<div className={styles.firstPrizeSetting} key={setting.id}>
									<div className={styles.settingsBox}>
										우승
										<div className={styles.inputWrapper}>
											<input
												type="text"
												onChange={handleFirstPrizePercentageChange}
												value={
													setting.percentage !== null
														? setting.percentage
														: ''
												}></input>
											<div className={styles.suffix}>%</div>
										</div>
									</div>
								</div>
							)
						} else {
							return (
								<SettingPercentage
									key={setting.id}
									id={setting.id}
									start={setting.start}
									end={setting.end}
									percentage={setting.percentage}
									onPercentageChange={updateSettingPercentage}
									onRankChange={updateSettingRank}
									onDelete={handleDeleteSetting}></SettingPercentage>
							)
						}
					})}
					{/* <SettingPercentage></SettingPercentage> */}
				</div>
				{isAddButtonVisible && (
					<div className={styles.addSettings} onClick={handleAddSettings}>
						<PlusIcon className={styles.plusIcon}></PlusIcon>
						<div className={styles.addComment}>추가하기</div>
					</div>
				)}
			</div>
			{isAlertMessageVisible && (
				<div className={styles.alertMessageBox}>
					<ExclamationCircleIcon className={styles.warningIcon}></ExclamationCircleIcon>
					<p>필수 항목이 누락되었어요.</p>
					<p>다시 입력해주세요.</p>
				</div>
			)}
		</div>
	)
}

export default IncentiveModal
