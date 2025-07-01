import React from 'react'
import styles from './Overseas.module.scss'

const Overseas = () => {
	return (
		<div>
			<div>해외대회 지원 항목</div>
			<div className={styles.btnContainer1}>
				<button>항공료</button>
				<button>숙박료</button>
				<button>식비</button>
			</div>
			<div className={styles.btnContainer2}>
				<button>여행자 보험</button>
				<button>기타</button>
			</div>
		</div>
	)
}

export default Overseas
