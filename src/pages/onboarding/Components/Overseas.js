import React from 'react'
import styles from './Overseas.module.scss'
import { useState } from 'react'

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
			setSupportAbroad((prevState) => ({
				...prevState,
				etc: {
					...prevState.etc,
					isEtc: !prevState.etc.isEtc,
				},
			}))
		} else {
			setSupportAbroad((prevState) => ({
				...prevState,
				[item]: !prevState[item],
			}))
		}
	}

	return (
		<div>
			<div>해외대회 지원 항목</div>
			<div className={styles.btnContainer1}>
				<button
					onClick={() => handleClick('airplane')}
					className={supportAbroad.airplane ? styles.active : ''}>
					항공료
				</button>
				<button
					onClick={() => handleClick('accomodation')}
					className={supportAbroad.accomodation ? styles.active : ''}>
					숙박료
				</button>
				<button
					onClick={() => handleClick('food')}
					className={supportAbroad.food ? styles.active : ''}>
					식비
				</button>
			</div>
			<div className={styles.btnContainer2}>
				<button
					onClick={() => handleClick('insurance')}
					className={supportAbroad.insurance ? styles.active : ''}>
					여행자 보험
				</button>
				<button
					onClick={() => handleClick('etc')}
					className={supportAbroad.etc.isEtc ? styles.active : ''}>
					기타
				</button>
			</div>
		</div>
	)
}

export default Overseas
