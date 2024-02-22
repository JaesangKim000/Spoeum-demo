import React, { useState } from 'react'
import {BasicContractInfoForm} from "../../components";

export const ContractBasicInfoFormView = ({ ...props }) => {


	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<p className="form_topTitle">구인 내용 작성</p>
						<p className="form_progressTitle cmt-30">
							다음 내용으로 공고가 등록됩니다. 3/3
						</p>
						<div className="progress">
							<div
								className="progress-bar"
								role="progressbar"
								style={{ width: '100%' }}
								aria-valuenow="100"
								aria-valuemin="0"
								aria-valuemax="100"></div>
						</div>
						<BasicContractInfoForm />
					</div>
				</div>
			</div>
		</div>
	)
}
