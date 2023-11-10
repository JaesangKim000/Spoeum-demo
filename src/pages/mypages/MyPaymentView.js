export const MyPaymentView = ({ cndEndPoint, ...props }) => {
	return (
		<div className="wrap pro_form form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30 pro_my_title_text">결제/포인트 이용 내역</div>

					{/*검색 기능*/}
					{/*<div className="row cmb-30">*/}
					{/*    <div className="col-12">*/}
					{/*        <div className="card py-0">*/}
					{/*            <div className="card-body" style="padding:1rem">*/}
					{/*                <div className="row align-items-center">*/}
					{/*                    <div className="col">*/}
					{/*                        <input type="text" name="" id="pm001_input_searchcaddie" className="border-0 p-0 w-100" placeholder="검색어를 넣어주세요.">*/}
					{/*                    </div>*/}
					{/*                    <div className="col-auto" onClick='getPoint();'>*/}
					{/*                        <i className="fas fa-search color-white-three"></i>*/}
					{/*                    </div>*/}
					{/*                </div>*/}
					{/*            </div>*/}
					{/*        </div>*/}
					{/*    </div>*/}
					{/*</div>*/}

					<div className="row cmb-30 align-items-end">
						<div className="col-auto cmb-10">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem', textAlignLast: 'center' }}
								aria-label="Default select example"
								id="filter1"
								onChange="getList();">
								<option value="0" selected="">
									전체
								</option>
								<option value="1">공고수수료</option>
								<option value="2">포인트구매</option>
								<option value="3">포인트소모</option>
							</select>
						</div>

						<div className="col-auto cmb-10">
							<button
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								name="point"
								id="pointcheck"
								onClick="getpointList();">
								기간설정
							</button>
						</div>
						<div className="col-auto cmb-10" style={{ paddingBottom: '0.3rem' }}>
							<input
								type="date"
								className="underbarInput"
								id="start"
								min=" 2021-01-01"
							/>
							<span>~</span>
							<input
								type="date"
								className="underbarInput"
								id="end"
								min="2021-01-01"
							/>
						</div>

						<div className="col-auto cmb-10">
							<button
								className="d-flex justify-content-center btn btn-light btn-whiteShadow rounded-pill"
								style={{
									width: '7rem',
									height: '38px',
									alignItems: 'center',
									padding: 'unset',
								}}
								name="exceldownload"
								id="exceldownload"
								onClick="downExcel()">
								엑셀 다운로드
							</button>
						</div>
					</div>

					<div style={{ width: '100%', float: 'right', display: 'block' }}></div>
					<div className="row align-items-center cmb-30">
						<table className="table table-hover text-center" id="zero-config">
							<thead>
								<tr>
									<th>유형</th>
									<th>날짜</th>
									<th>계약내용</th>
									<th>사유</th>
									<th>계약상대</th>
									<th>금액</th>
								</tr>
							</thead>
							<tbody id="pointTableBody">
								<tr>
									<td>공고 수수료</td>
									<td>2023-10-06 18:42:55</td>
									<td>공고작성 수수료</td>
									<td>33 포인트 소모</td>
									<td>스포이음</td>
									<td>33 P</td>
								</tr>

								<tr>
									<td>공고 수수료</td>
									<td>2023-10-06 16:39:00</td>
									<td>공고작성 수수료</td>
									<td>33 포인트 소모</td>
									<td>스포이음</td>
									<td>33 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2023-10-04 11:54:21</td>
									<td>관리자에게 확인요청</td>
									<td>110 포인트 소모</td>
									<td>없음</td>
									<td>110 P</td>
								</tr>

								<tr>
									<td>공고 수수료</td>
									<td>2023-10-02 16:11:39</td>
									<td>공고작성 수수료</td>
									<td>33 포인트 소모</td>
									<td>스포이음</td>
									<td>33 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2023-04-04 11:20:54</td>
									<td>이진영님과 장기계약체결</td>
									<td>403 포인트 소모</td>
									<td>이진영</td>
									<td>403 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2022-08-10 18:10:32</td>
									<td>서길용님과 장기계약체결</td>
									<td>297 포인트 소모</td>
									<td>서길용</td>
									<td>297 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2022-07-08 12:05:51</td>
									<td>서길용님과 단일계약체결</td>
									<td>99 포인트 소모</td>
									<td>서길용</td>
									<td>99 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2022-06-15 18:12:38</td>
									<td>서길용님과 단일계약체결</td>
									<td>99 포인트 소모</td>
									<td>서길용</td>
									<td>99 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2022-05-18 18:32:45</td>
									<td>강정훈님과 단일계약체결</td>
									<td>99 포인트 소모</td>
									<td>강정훈</td>
									<td>99 P</td>
								</tr>

								<tr>
									<td>스포이음 계약수수료</td>
									<td>2022-04-07 21:20:04</td>
									<td>님과 단일계약체결</td>
									<td>99 포인트 소모</td>
									<td></td>
									<td>99 P</td>
								</tr>
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	)
}
