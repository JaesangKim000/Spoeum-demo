import React from 'react'
import styles from './JobBoard.module.scss'

export const JobBoard = () => {
	return (
		<div className={styles.jobBoardWrapper}>
			<div className={styles.jobBoardPanel}>
				<img
					className={styles.jobBoardImage}
					src="/images/jobboard.png"
					alt="채용공고 배너"
				/>
				<div className={styles.jobBoardPremium}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_premium_icon.png"
							alt="프리미엄 채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>
							단기간 고수익을 보장하는 프리미엄 공고
						</span>
					</div>
					<div className={styles.jobBoardUtils}>여러가지 유틸리티</div>
					<div className={styles.jobBoardList}>공고가 아직 없어요</div>
				</div>
				<div className={styles.jobBoardAll}>
					<div className={styles.jobBoardLabel}>
						<img
							className={styles.jobBoardIcon}
							src="/images/jobboard_all_icon.png"
							alt="채용공고 아이콘"
						/>
						<span className={styles.jobBoardTitle}>전체 공고</span>
					</div>
					<div className={styles.jobBoardUtils}>여러가지 유틸리티</div>
					<div className={styles.jobBoardList}>공고가 아직 없어요</div>
				</div>
			</div>
		</div>
	)
}
