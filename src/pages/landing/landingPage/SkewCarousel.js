import React from 'react'
import styles from './SkewCarousel.module.scss'
import reviewData from './reviewValue.json'

const SkewCarousel = () => {
	return (
		<div className={styles.skewCarouselContainer}>
			{reviewData.map((item) => {
				const { id, header, body, name, where } = item
				if (id === 1) {
					return (
						<div key={id} className={styles.left1}>
							<span className={styles.reviewHeader}>{header}</span>
							<div className={styles.reviewBody}>{body}</div>
							<div className={styles.reviewBottom}>
								<span>{name}</span>
								<span>{where}</span>
							</div>
						</div>
					)
				} else if (id === 2) {
					return (
						<div key={id} className={styles.left2}>
							<span className={styles.reviewHeader}>{header}</span>
							<div className={styles.reviewBody}>{body}</div>
							<div className={styles.reviewBottom}>
								<span>{name}</span>
								<span>{where}</span>
							</div>
						</div>
					)
				} else if (id === 3) {
					return (
						<div key={id} className={styles.center}>
							<span className={styles.reviewHeader}>{header}</span>
							<div className={styles.reviewBody}>{body}</div>
							<div className={styles.reviewBottom}>
								<span>{name}</span>
								<span>{where}</span>
							</div>
						</div>
					)
				} else if (id === 4) {
					return (
						<div key={id} className={styles.right2}>
							<span className={styles.reviewHeader}>{header}</span>
							<div className={styles.reviewBody}>{body}</div>
							<div className={styles.reviewBottom}>
								<span>{name}</span>
								<span>{where}</span>
							</div>
						</div>
					)
				} else if (id === 5) {
					return (
						<div key={id} className={styles.right1}>
							<span className={styles.reviewHeader}>{header}</span>
							<div className={styles.reviewBody}>{body}</div>
							<div className={styles.reviewBottom}>
								<span>{name}</span>
								<span>{where}</span>
							</div>
						</div>
					)
				}
			})}
		</div>
	)
}

export default SkewCarousel
