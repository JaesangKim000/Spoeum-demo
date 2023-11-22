import React from 'react'

export const ContractAlarmListView = ({ API_ENDPOINT, ...props }) => {
	return (
		<div className="wrap form_page pro_form">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row cmb-30">
						<div className="col-auto col-md-6">
							<div className="col-auto cmb-10 contract_topTitleText">계약알림</div>
							<div className="col-auto contract_topSubTitleText">
								계약 상태 변경 등 알림을 전달드립니다.
							</div>
						</div>
						<div className="col-12 col-md-6 d-flex align-items-end cmb-10 mb_btn_size">
							<button
								onClick="allCheck()"
								className="btn btn-white-three"
								style={{ width: '60%', height: '60%' }}>
								모두 읽음 상태로 표시
							</button>
						</div>
					</div>
					{/*여기서 반복문이 한번 더 돌아야 될듯*/}
					<p className="cmb-30 contract_contentTopTime">2023.10.04</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2202, 'notice2', '135')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 10. 04 11:41:53</p>
									</div>
									<p className="contract_contentText">
										<b>[이챔프]</b>님을 선택하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2023.10.02</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2200, 'notice', '135')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 10. 02 16:27:50</p>
									</div>
									<p className="contract_contentText">
										작성한 구인 공고에 지원이 들어왔습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2023.07.15</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2198, 'offer', '455')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 07. 15 07:53:00</p>
									</div>
									<p className="contract_contentText">
										이경호 님으로부터 새 계약 제안이 도착했습니다
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2023.07.12</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2197, 'notice2', '134')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 07. 12 17:46:08</p>
									</div>
									<p className="contract_contentText">
										<b>[현주영]</b>님이 당신을 선택하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2023.04.11</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2192, 'offer', '452')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 04. 11 20:03:30</p>
									</div>
									<p className="contract_contentText">
										<b>[정재곤]</b>님으로부터 새 계약 제안이 도착했습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2023.04.04</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2187, 'offer', '450')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2023. 04. 04 09:48:42</p>
									</div>
									<p className="contract_contentText">
										<b>[이진영]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.08.10</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2164, 'offer', '437')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 08. 10 13:33:23</p>
									</div>
									<p className="contract_contentText">
										<b>[서길용]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.07.08</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2154, 'offer', '431')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 07. 08 12:04:33</p>
									</div>
									<p className="contract_contentText">
										<b>[서길용]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.06.15</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2127, 'offer', '421')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 06. 15 18:11:24</p>
									</div>
									<p className="contract_contentText">
										<b>[서길용]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.05.17</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2073, 'offer', '397')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 05. 17 19:05:29</p>
									</div>
									<p className="contract_contentText">
										<b>[강정훈]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.04.07</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2024, 'offer', '371')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 04. 07 21:19:43</p>
									</div>
									<p className="contract_contentText">
										<b>[조재만]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2021, 'offer', '370')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 04. 07 21:13:49</p>
									</div>
									<p className="contract_contentText">
										<b>[조재만]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2018, 'offer', '369')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 04. 07 21:04:46</p>
									</div>
									<p className="contract_contentText">
										<b>[조재만]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2015, 'offer', '368')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 04. 07 20:57:39</p>
									</div>
									<p className="contract_contentText">
										<b>[조재만]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
					<p className="cmb-30 contract_contentTopTime">2022.04.05</p>
					<div className="row align-items-center cmb-30">
						<div
							className="row cmb-30 pointer gray"
							onClick="checkThis(2012, 'offer', '367')">
							{/*글 별로 간격지정*/}
							<div className="col">
								<div className="cmb-30">
									{/*글의 구분선과 간격지정*/}
									<div className="d-flex">
										<div className=""></div>
										<p className="contract_subtime">2022. 04. 05 21:04:56</p>
									</div>
									<p className="contract_contentText">
										<b>[조재만]</b>님이 제안을 수락 하였습니다.
									</p>
								</div>
								<div className="border-bottom w-100"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
