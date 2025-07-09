import { useState, useEffect } from 'react'
import './Home.scss'
import { useNavigate } from 'react-router-dom'
import { formattingPrice, useAuthStatus } from '../../utils'
import { Calendar } from '../../components/Calendar'
import ToggleButtonGroup from '../../components/ToggleButtonGroup/ToggleButtonGroup'
import axios from 'axios'

export const Home = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [selectedMenu, setSelectedMenu] = useState('전체')
	const numberOfContractWaiting = axios.get('/api/schedule')
	const numberOfPaymentWaiting = axios.get('/api/schedule')
	const [tours, setTours] = useState([])

	useEffect(() => {
		Promise.all([fetchTours(), fetchNotices()]) //투어 일정과 공지사항 데이터를 서버에서 불러오겠다!

		if (auth?.isAuthentication) {
			//로그인 되어있으면
			fetchPaymentTotal() //미결제 금액을 불러온다!(이번엔 미결제 건수를 불러와야겠지?)
		}
	}, [auth]) //auth값이 바뀔때마다 위 코드를 실행

	return (
		<div className="homeview-wrapper">
			<div className="upper-box">
				<div className="title-box">
					<span className="title">홈</span>
					<span className="subtitle">내 일정을 관리해보세요!</span>
				</div>
				<div className="button-box">
					<ToggleButtonGroup
						toggleFieldLabel=" "
						toggleFieldVariable={selectedMenu}
						toggleOption={[
							{ label: '계약대기', value: '계약대기' },
							{ label: '입금대기', value: '입금대기' },
							{ label: '관심인재', value: '관심인재' },
						]}
						onChange={setSelectedMenu}
					/>
				</div>
			</div>
			<div classname="schdule-box">
				<div>계약된 일정</div>
				<Calendar events={tours} />
			</div>
			<div classname="upcomming-box">다가오는 대회</div>
		</div>
	)
}
