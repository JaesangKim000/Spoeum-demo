import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { MessageModal } from '../../components'
import { encryptAES, getCardOption, REG_EMAIL, SETTLE_PG } from '../../utils'
import moment from 'moment'
import { Link } from 'react-router-dom'

export const PaymentCompletedView = ({ API_ENDPOINT, CDN_ENDPOINT, ...props }) => {
	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div style={{ width: '662px' }}>
						<div className="container">
							<div className="card">
								<div className="card-body">
									<div className="fontSize-25 font-M00 color-greyish-brown cmb-30 text-center">
										<span>결제를 완료했습니다.</span>
									</div>
									<div className="border-bottom border-d8d8d8 w-100 cmb-30"></div>

									<p className="fontSize-18 font-M00 color-greyish-brown-two cmt-30 cmb-30">
										상품명 : 투어캐디 아카데미
									</p>
									<p className="fontSize-18 font-M00 color-greyish-brown-two cmt-30 cmb-30">
										결제 금액 : 2,200,000원
									</p>

									<Link to={'/'}>
										<button className="btn btn-dark nextPageButton">
											홈으로 이동
										</button>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
