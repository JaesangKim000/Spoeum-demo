import { useState } from 'react'
import styles from './CaddyProfile.module.scss'

export const CaddieProfile = ({ caddieID }) => {
	const [showDetail, setShowdetail] = useState(false)
	return (
		<div className="profile-wrapper">
			<div className="shown-area">
				<div className="title-box">
					<span className="left-title">가능대회목록</span>
					<span className="right-title">
						<span className="go-detail">프로필 상세</span>
						<img src="/public/images/star.png" />
					</span>
				</div>
				<div className="basic-profile">
					<div className="info-with-image">
						<img src="/public/images/star.png" />
						<div className="caddie-info">
							{' '}
							{/*{caddie.type} / {caddie.name} / {caddie.year} / {caddie.company}*/}{' '}
						</div>
						<div className="available-tour">투어</div>
					</div>
					<div>
						<span className="salary">
							{/*{caddie.salarytype === week ? 주급 : 건당}*/}
						</span>
						<span className="salary">{/*{caddie.price}*/}</span>
					</div>
				</div>
			</div>
			<div className="detail-profile"></div>
		</div>
	)
}
