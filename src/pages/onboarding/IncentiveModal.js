import React from 'react'
import styles from './IncentiveModal.module.scss'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import { useState } from 'react'

const IncentiveModal = ({ isModalOpen, onFinish, onReturn }) => {
	const [isPreTaxPrize, setIsPreTaxPrize] = useState(true)
	const [incentiveSettings, setIncentiveSettings] = useState([
		{ start: 1, end: 1, percentage: null },
	])
	if (isModalOpen === false) {
		return null
	}

	const incentiveOption = [
		{ label: '상금 표기액', value: true },
		{ label: '상금 실수령액', value: false },
	]

	const handleChange = (e) => {
		const newPercentage = e.target.value
		const updatedSettings = [...incentiveSettings]
		updatedSettings[0] = {
			...updatedSettings[0],
			percentage: newPercentage,
		}
		setIncentiveSettings(updatedSettings)
	}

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
					<div className={styles.firstPrizeSetting}>
						우승
						<div className={styles.inputBox}>
							<input
								type="text"
								value={incentiveSettings[0].percentage}
								onChange={(e) => handleChange(e)}></input>
							<div className={styles.suffix}>원</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default IncentiveModal
