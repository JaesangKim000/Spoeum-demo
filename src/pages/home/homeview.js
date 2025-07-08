import React from 'react'
import './homeview.scss'
import { useNavigate } from 'react-router-dom'
import { formattingPrice, useAuthStatus } from '../../utils'
import { Calendar, Collapse } from '../../components'

export const homeview = ({ API_ENDPOINT, ...props }) => {
	return (
		<div className="homeview-wrapper">
			<div className="schedule-management">
				<div className="title-box">
					<span className="title">홈</span>
					<span className="subtitle">내 일정을 관리해보세요!</span>
				</div>
			</div>
		</div>
	)
}
