import { useState, useEffect } from 'react'
import styles from './CaddieProfile.module.scss'

export const CaddieProfile = ({ caddieID }) => {
	const [showDetail, setShowdetail] = useState(false)
	const [caddie, setCaddie] = useState([])
	useEffect(() => {
		setCaddie({
			type: '투어',
			name: '박캐디',
			year: '20',
			company: '소속이름',
			salarytype: 'weekly',
			price: '12345',
		})
	}, [])
	return (
		<div className={styles.profileWrapper}>
			<div className={styles.shownArea}>
				<div className={styles.titleBox}>
					<span className={styles.leftTitle}>가능대회목록</span>
					<span className={styles.rightTitle}>
						<span className={styles.goToDetail}>프로필 상세</span>
						<img src="/public/images/star.png" />
					</span>
				</div>
				<div className={styles.basicProfile}>
					<div className={styles.infoWithImage}>
						<img src="/public/images/star.png" />
						<div className={styles.caddieInfo}>
							{caddie.type} / {caddie.name} / {caddie.year}${'년'} /{' '}
							{caddie.company}{' '}
						</div>
						<div className={styles.availableTour}>투어</div>
					</div>
					<div>
						<span className={styles.salary}>
							{caddie.salarytype === 'weekly' ? '주급' : '건당'}
						</span>
						<span className={styles.salary}>
							{caddie.price}${'원'}
						</span>
					</div>
				</div>
			</div>
			<div className={styles.detailProfile}></div>
		</div>
	)
}
