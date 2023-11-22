import { useState } from 'react'
import { Link } from 'react-router-dom'
import sanitizeHtml from 'sanitize-html'

export const Collapse = ({ isLogin, dataSource, ...props }) => {
	return (
		<div className="pboard" id="pboard">
			<CollapseItem
				data={{
					id: 1,
					subject: '회원 가입시 핸드폰 번호 입력',
					createdAt: '2021. 06. 01',
				}}
			/>
			<CollapseItem
				data={{
					id: 2,
					subject: '회원 가입',
					createdAt: '2021. 05. 25',
				}}
			/>
			<CollapseItem
				data={{
					id: 3,
					subject: '구인 / 구직 공고 리스트',
					createdAt: '2021. 05. 13',
				}}
			/>
			<CollapseItem
				data={{
					id: 4,
					subject: '계약 파기에 따른 취소 정책',
					createdAt: '2021. 05. 13',
				}}
			/>
			<CollapseItem
				data={{
					id: 5,
					subject: '회원 가입 시 계약이 되어 있는 투어프로 및 투어캐디 설정 방법',
					createdAt: '2021. 04. 28',
				}}
			/>
		</div>
	)
}

const CollapseItem = ({ isLogin, data, ...props }) => {
	const [toggle, setToggle] = useState(false)

	const handleToggle = (event) => {
		setToggle(!toggle)
	}

	return (
		<div className="pboard-item" onClick={handleToggle}>
			<div className="item-left">
				<p className="title">{data?.subject}</p>
				<p className="subtitle">{data?.createdAt}</p>
			</div>
			<div className="item-right">
				<button className="updownbtn">
					<img
						className={toggle ? 'down' : 'up'}
						alt="down icon"
						src={`/images/down.png`}
					/>
				</button>
			</div>
			<div className={toggle ? `pboard-subitem itemnone` : `pboard-subitem`}>
				<p>
					{!isLogin ? (
						<Link to={'/login'}>상세 내용확인은 로그인이 필요합니다</Link>
					) : (
						<div dangerouslySetInnerHTML={{ __html: sanitizeHtml(data?.content) }} />
					)}
				</p>
			</div>
		</div>
	)
}
