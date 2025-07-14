import './searchBar.scss'
import '../../home/Home.scss'
import React from 'react'

export const searchBar = () => {
	return (
		<div className="search-box">
			<div className="title-box">
				<div className="box-label">인재찾기</div>
				<div className="subtitle">우승을 앞당기는 대회 메이트 찾기</div>
			</div>
			<div className="search-btn">검색</div>
		</div>
	)
}
