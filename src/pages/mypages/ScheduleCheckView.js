import React, { useState } from 'react'
import { Calendar } from '../../components'

import moment from 'moment'
import { isEmpty, useAuthStatus } from '../../utils'
import { ScheduleInfo } from '../../components/contract/ScheduleInfo'

export const ScheduleCheckView = ({ API_ENDPOINT, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const [contract, setContract] = useState(null)

	const cancelContract = () => {}

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="row cmb-20">
							<div className="col-auto col-md-6">
								<div className="col-auto fontSize-30 cmb-10">
									{auth?.user?.name || '-'} 님의 일정관리
								</div>
								<div className="col-auto fontSize-20 color-greyish-two cmb-10">
									{moment().format('YYYY-MM-DD')}
								</div>
							</div>
						</div>
						<div className="container indexScheduleBox">
							<div className="row indexScheduleCardRow">
								<div className="col-12 col-md-6">
									<div className="cmb-30 h-100">
										<div className="card card-boxShadow h-100">
											<div className="card-body">
												<Calendar id="scheduleCalendar" events={[]} />
											</div>
										</div>
									</div>

									{/*<div className="card ">*/}
									{/*    <div className="card-body">*/}
									{/*        <p className="color-greyish-two fontSize-25 font-L00">최근 나의 성적 | <span className="color-spruce text-nowrap">8차 카이도시리즈 카이도 투어챔피언십 with 솔모로 CC </span></p>*/}
									{/*    </div>*/}
									{/*</div>*/}
								</div>

								{/*대회 일정 박스 일정 눌렀을땐 감춰짐*/}
								{/*<div className="col-12 col-md-6"></div>*/}

								<div className="col-12 col-md-6" id="contractInfo">
									{isEmpty(contract) ? (
										<div className="card">
											<div className="card-body">
												<p className="fontSize-20 color-greyish-brown cmd-30">
													계약된 대회가 없습니다.
												</p>
											</div>
										</div>
									) : (
										<ScheduleInfo
											contract={contract}
											cancelContract={cancelContract}
										/>
									)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
