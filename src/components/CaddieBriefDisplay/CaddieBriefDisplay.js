import React from 'react'
import styles from './CaddieBriefDisplay.module.scss'

const CaddieBriefDisplay = (data) => {
	const profileDetail = `투어 / ${data.caddieName} / 30년 / 소속의 이름이 긴 소속의 소속의 소속의 소속의 엄청나게 길어지게 되더라도 이렇게 길어질 수 있음의 예시`

	return (
		<div className={styles.caddieBriefDisplayContainer}>
			<div className={styles.profileDetail}>프로필 상세</div>
			<div className={styles.mainArea}>
				<div className={styles.profileImageArea}>
					<img src={'/images/caddieImage1.png'} alt="caddie profile" />
				</div>
				<div className={styles.profileDetailArea}>{profileDetail}</div>
			</div>
		</div>
	)
}

export default CaddieBriefDisplay
