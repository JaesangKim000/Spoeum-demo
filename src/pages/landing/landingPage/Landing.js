import React from 'react'

import styles from './Landing.module.scss'
import MultiCarousel from './MultiCarousel'
import TestCaroucel from './TestCaroucel'

const Landing = () => {
	return (
		<div className={styles.mainFrame}>
			<div className={styles.upScreenFirstContainer}>
				<div className={styles.mainWordBox}>
					<div className={styles.bigWord}>
						능력있는 캐디에게, 실력있는 프로에게 <br />
						먼저 제안을 보내보세요.
					</div>
					<div className={styles.smallWord}>
						경기의 완성은 믿을 수 있는 동행에서 시작됩니다. <br />
						프로와 캐디,그 만남이 곧 결과를 바꿉니다. 쉽고 간편하게 원하는 인재를
						구해보세요!
					</div>
				</div>
			</div>
			<MultiCarousel />
			{/* <TestCaroucel /> */}
		</div>
	)
}

export default Landing
