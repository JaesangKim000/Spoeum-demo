import React from 'react'
import styles from './Overseas.module.scss'
import { useState } from 'react'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
const Overseas = () => {
	const [supportAbroad, setSupportAbroad] = useState({
		airplane: false,
		accomodation: false,
		food: false,
		insurance: false,
		etc: { isEtc: false, value: '' },
	})

	const handleClick = (item) => {
		if (item === 'etc') {
			setSupportAbroad((prevState) => {
				const newIsEtc = !prevState.etc.isEtc
				return {
					...prevState,
					etc: {
						...prevState.etc,
						isEtc: newIsEtc,
						value: newIsEtc ? prevState.etc.value : '',
					},
				}
			})
		} else {
			setSupportAbroad((prevState) => ({
				...prevState,
				[item]: !prevState[item],
			}))
		}
	}

	const handleEtcInputChange = (e) => {
		setSupportAbroad((prevState) => ({
			...prevState,
			etc: {
				...prevState.etc,
				value: e.target.value,
			},
		}))
	}

	return (
		<div>
			<div className={styles.title}>해외대회 지원 항목</div>
			<div className={styles.btnContainer1}>
				<button
					onClick={() => handleClick('airplane')}
					className={supportAbroad.airplane ? styles.active : ''}>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${supportAbroad.airplane ? styles.checkIconActive : ''}`}></CheckCircleIcon>
					항공료
				</button>
				<button
					onClick={() => handleClick('accomodation')}
					className={supportAbroad.accomodation ? styles.active : ''}>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${supportAbroad.accomodation ? styles.checkIconActive : ''}`}></CheckCircleIcon>
					숙박료
				</button>
				<button
					onClick={() => handleClick('food')}
					className={supportAbroad.food ? styles.active : ''}>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${supportAbroad.food ? styles.checkIconActive : ''}`}></CheckCircleIcon>
					식비
				</button>
			</div>
			<div className={styles.btnContainer2}>
				<button
					onClick={() => handleClick('insurance')}
					className={supportAbroad.insurance ? styles.active : ''}>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${supportAbroad.insurance ? styles.checkIconActive : ''}`}></CheckCircleIcon>
					여행자 보험
				</button>
				<button
					onClick={() => handleClick('etc')}
					className={supportAbroad.etc.isEtc ? styles.active : ''}>
					<CheckCircleIcon
						className={`${styles.checkIcon} ${supportAbroad.etc.isEtc ? styles.checkIconActive : ''}`}></CheckCircleIcon>
					기타
				</button>
			</div>
			{supportAbroad.etc.isEtc && (
				<input
					type="text"
					placeholder="기타 지원 항목을 입력해주세요"
					value={supportAbroad.etc.value}
					onChange={handleEtcInputChange}
					className={styles.etcInput}
				/>
			)}
		</div>
	)
}

export default Overseas
