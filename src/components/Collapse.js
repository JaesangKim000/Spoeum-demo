import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export const Collapse = ({ isLogin, dataSource, ...props }) => {
	return (
		<div className="pboard" id="pboard">
			<CollapseItem
				data={{
					title: '회원 가입시 핸드폰 번호 입력',
					createdAt: '2021. 06. 01',
				}}
			/>
			<div className="pboard-item" onClick="updown(this)">
				<div className="item-left">
					<p className="title">회원 가입</p>
					<p className="subtitle">2021. 05. 25</p>
				</div>
				<div className="item-right">
					<button className="updownbtn">
						<img className="up" alt="down icon" src={`/images/down.png`} />
					</button>
				</div>
				<div className="pboard-subitem">
					<p>
						<Link to={'/login'}>
							<a>상세 내용확인은 로그인이 필요합니다</a>
						</Link>
					</p>
				</div>
			</div>
			<div className="pboard-item" onClick="updown(this)">
				<div className="item-left">
					<p className="title">구인 / 구직 공고 리스트</p>
					<p className="subtitle">2021. 05. 13</p>
				</div>
				<div className="item-right">
					<button className="updownbtn">
						<img className="up" alt="down icon" src={`/images/down.png`} />
					</button>
				</div>
				<div className="pboard-subitem">
					<p>
						<Link to={'/login'}>
							<a>상세 내용확인은 로그인이 필요합니다</a>
						</Link>
					</p>
				</div>
			</div>
			<div className="pboard-item" onClick="updown(this)">
				<div className="item-left">
					<p className="title">계약 파기에 따른 취소 정책</p>
					<p className="subtitle">2021. 05. 13</p>
				</div>
				<div className="item-right">
					<button className="updownbtn">
						<img className="up" alt="down icon" src={`/images/down.png`} />
					</button>
				</div>
				<div className="pboard-subitem">
					<p>
						<Link to={'/login'}>
							<a>상세 내용확인은 로그인이 필요합니다</a>
						</Link>
					</p>
				</div>
			</div>
			<div className="pboard-item" onClick="updown(this)">
				<div className="item-left">
					<p className="title">
						회원 가입 시 계약이 되어 있는 투어프로 및 투어캐디 설정 방법
					</p>
					<p className="subtitle">2021. 04. 28</p>
				</div>
				<div className="item-right">
					<button className="updownbtn">
						<img className="up" alt="down icon" src={`/images/down.png`} />
					</button>
				</div>
				<div className="pboard-subitem">
					<p>
						<Link to={'/login'}>
							<a>상세 내용확인은 로그인이 필요합니다</a>
						</Link>
					</p>
				</div>
			</div>
		</div>
	)
}

const CollapseItem = ({ isLogin, data, ...props }) => {
	useEffect(() => {
		const onClickPboardItem = (event) => {
			const img = event.target.querySelector('img')

			img.classList.toggle('up')
			img.classList.toggle('down')
			event.target.querySelector('.pboard-subitem').classList.toggle('itemnone')
		}

		window.addEventListener('click', onClickPboardItem)

		return () => {
			window.removeEventListener('click', onClickPboardItem)
		}
	}, [])

	return (
		<div className="pboard-item">
			<div className="item-left">
				<p className="title">{data?.title}</p>
				<p className="subtitle">{data?.info}</p>
			</div>
			<div className="item-right">
				<button className="updownbtn">
					<img className="up" alt="down icon" src={`/images/down.png`} />
				</button>
			</div>
			<div className="pboard-subitem">
				<p>
					{!isLogin ? (
						<Link to={'/login'}>
							<a>상세 내용확인은 로그인이 필요합니다</a>
						</Link>
					) : (
						data?.content
					)}
				</p>
			</div>
		</div>
	)
}
