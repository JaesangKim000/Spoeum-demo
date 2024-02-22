import React, { useState } from 'react'
import {AnnualContractInfoForm} from "../../components";

export const AnnualContractInfoFormView = ({ ...props }) => {
	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container form_mw-662">
						<p className="form_topTitle fw-bold">
							계약 조건을{' '}
							<span className="text-nowrap" style={{ fontWeight: 'normal' }}>
								입력해 주세요.
							</span>
						</p>
						<p className="form_progressTitle cmt-30">
							항목을 선택하시면 제안서가 작성됩니다. 3/3
						</p>

						<AnnualContractInfoForm />
					</div>
				</div>
			</div>
		</div>
	)
}
