import React from 'react'
import './UpcomingList.scss'
export const UpcomingList = ({ tours }) => {
	return (
		<div className="upcoming-list-box">
			<ul className="tournament-list">
				{tours.map((t, i) => (
					<li className="tournament-item" key={t.id}>
						<div className={`dot ${i === 0 ? 'active' : ''}`} />
						<div className="tournament-content">
							<div className="tournament-name">{t.name}</div>
							<div className="tournament-date">
								{t.date} / {t.location}
							</div>
						</div>
						<div className="action">
							<button className={`status ${t.status}`}>{t.label}</button>
						</div>
					</li>
				))}
			</ul>
		</div>
	)
}
