export const FaqListView = ({cdnEndpoint, ...props}) => {
    return (
		<div className="wrap notice_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="cmb-30" style={{ fontSize: '3rem' }}>
						FAQ
					</div>

					<div className="row cmb-30">
						<div className="col-12">
							<div className="card py-0">
								<div className="card-body" style={{ padding: '1rem' }}>
									<div className="row align-items-center">
										<div className="col">
											<input
												type="text"
												name=""
												id="pm001_input_searchcaddie"
												className="border-0 p-0 w-100"
												placeholder="검색어를 입력해 주세요."
											/>
										</div>
										<div className="col-auto" onClick="getBoardPc(1);">
											<i
												className="fas fa-search color-white-three"
												aria-hidden="true"></i>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<p className="fontSize-16 color-greyish-two font-M00 cmb-30">
						FAQ <span id="faqcnt">5</span>개
					</p>

					<div className="pboard" id="pboard">
						<div className="pboard-item" onClick="updown(this)">
							<div className="item-left">
								<p className="title">캐디 용역비 지급 및 스포이음 수수료 결제</p>
								<p className="subtitle">2021. 05. 28</p>
							</div>
							<div className="item-right">
								<button className="updownbtn">
									<img className="up" src={`${cdnEndpoint}/static/images/down.png`} />
								</button>
							</div>
							<div className="pboard-subitem">
								<p></p>
								<p>안녕하세요. 스포이음 입니다.</p>
								<p>
									캐디의 용역비 및 스포이음 수수료 결제 관련 아래와 같이 공지
									드립니다.
								</p>
								<p>
									<br />
								</p>
								<p>[스포이음 수수료]</p>
								<p>
									1. 매칭 수수료 : 계약이 이루어진 후 홈페이지상에서 매칭 수수료
									결제
								</p>
								<p>
									2. 인센티브 수수료 : 계약이 이루어진 후
									<span style={{fontSize: '0.875rem'}}>
										&nbsp;성적에 따라 홈페이지상에서 인센티브 수수료 결제
									</span>
									<span style={{fontSize: '0.875rem'}}>&nbsp;</span>
								</p>
								<p>
									<br />
								</p>
								<p>[캐디 용역비]</p>
								<p>
									1. 용역비 : 캐디와의 계약 조건에 따라 시합 종료 후 캐디에게 직접
									지급
								</p>
								<p>
									2. 인센티브 :&nbsp; 캐
									<span style={{fontSize: '0.875rem'}}>
										디와의 계약 조건에 따라 시합 종료 후 캐디에게 직접 지급
									</span>
								</p>
								<p>
									<br />
								</p>
								<p>위와 같이 운영이 되고 있습니다.</p>
								<p>
									<br />
								</p>
								<p>참고 부탁드립니다.</p>
								<p>
									<br />
								</p>
								<p>감사합니다.</p>
								<p></p>
							</div>
						</div>
						<div className="pboard-item" onClick="updown(this)">
							<div className="item-left">
								<p className="title">결제 후 포인트 지급</p>
								<p className="subtitle">2021. 05. 13</p>
							</div>
							<div className="item-right">
								<button className="updownbtn">
									<img className="up" src={`${cdnEndpoint}/static/images/down.png`} />
								</button>
							</div>
							<div className="pboard-subitem">
								<p></p>
								<p>안녕하세요. (주) 스포이음 입니다.</p>
								<p>간혹, 결제 후 포인트가 자동 충전이 안되는 경우가 있습니다.</p>
								<p>
									자동 충전이 안되는 경우에는 master@spoeum.com&nbsp; 또는
									031-791-0720 으로 전화 주시면 감사하겠습니다.
								</p>
								<p>감사합니다.</p>
								<p></p>
							</div>
						</div>
						<div className="pboard-item" onClick="updown(this)">
							<div className="item-left">
								<p className="title">계약 체결시 자동 취소 사항</p>
								<p className="subtitle">2021. 04. 28</p>
							</div>
							<div className="item-right">
								<button className="updownbtn">
									<img className="up" src={`${cdnEndpoint}/static/images/down.png`} />
								</button>
							</div>
							<div className="pboard-subitem">
								<p></p>
								<p>안녕하세요. (주) 스포이음 입니다.</p>
								<p>
									투어프로님과 캐디님의 상호간의 계약 조건이 조율이 완료가 되면
									3일 이내에 상호간에 수수료 결제가 완료가 되어야 최종 계약이
									완료가 됩니다.
								</p>
								<p>
									3일이내에 상호간의 수수료 미 결제시 해당 계약은 취소가 되며 기존
									해당 캐디는 새롭게 계약이 가능합니다.
								</p>
								<p>
									또한, 투어프로 및 캐디님중 3일이내에 한 분만 결제를 하셨어도
									자동 취소가 되며 기존에 결제하셨던 수수료는 자동 환불이 됩니다.
								</p>
								<p>참고 부탁드립니다.</p>
								<p>감사합니다.</p>
								<p>
									<br />
								</p>
								<p></p>
							</div>
						</div>
						<div className="pboard-item" onClick="updown(this)">
							<div className="item-left">
								<p className="title">계약 취소는 어떻게 하나요?</p>
								<p className="subtitle">2021. 04. 27</p>
							</div>
							<div className="item-right">
								<button className="updownbtn">
									<img className="up" src={`${cdnEndpoint}/static/images/down.png`} />
								</button>
							</div>
							<div className="pboard-subitem">
								<p></p>
								<p>[프로세스]</p>
								<p>
									메뉴 -&gt; 일정관리 -&gt; 취소를 원하는 일정 클릭 -&gt; 취소
									요청
								</p>
								<p>
									<br />
								</p>
								<p>
									ex) A와 B가 총 5게임 협상 및 계약 완료 시 2게임 후 3게임을
									취소를 원하는 경우 상호간의 승인이 있어야 최종 취소 가능
								</p>
								<p>
									&nbsp; &nbsp; &nbsp; 본인의 일정 관리에 들어가서 취소를 원하는
									해당 대회를 클릭하면 해당 대회에 계약 된 캐디 및 계약 내용이
									노출이 됩니다.
								</p>
								<p>
									&nbsp; &nbsp; &nbsp; 해당 정보 하단에 계약 취소 버튼을 클릭 시
									상대방에게 해당 이슈가 전달이 되며 상대방의 최종 취소 버튼을
									클릭해야 계약 취소가 완료 됩니다.
								</p>
								<p>
									<br />
								</p>
								<p>
									계약 취소 시 상호간의 협의를 마친 후 계약 취소 요청을 하실 것을
									권장드리며, 취소 대회의 스포이음 수수료는 환불이 안되오니 신중한
									결정 부탁드립니다.
								</p>
								<p>
									<br />
								</p>
								<p>감사합니다.</p>
								<p>
									<br />
								</p>
								<p></p>
							</div>
						</div>
						<div className="pboard-item" onclick="updown(this)">
							<div className="item-left">
								<p className="title">결제는 어디서 해야 하나요?</p>
								<p className="subtitle">2021. 03. 16</p>
							</div>
							<div className="item-right">
								<button className="updownbtn">
									<img className="up" src={`${cdnEndpoint}/static/images/down.png`} />
								</button>
							</div>
							<div className="pboard-subitem">
								<p></p>
								<p>결제 방식은 아래와 같습니다.</p>
								<p>
									<br />
								</p>
								<p>[결제 방법]</p>
								<p>1. 로그인 (아이디 및 비밀번호 입력)</p>
								<p>
									2. 메인페이지 -&gt; Menu 클릭 -&gt; 계약관리 -&gt; 계약 진행
									상황
								</p>
								<p>
									<br />
								</p>
								<p>위의 순서로 진행을 하시면 결제가 가능합니다.</p>
								<p>감사합니다.</p>
								<p></p>
							</div>
						</div>
					</div>
					<div className="pboardcount" id="pboardcount">
						<a href="javascript: void(0)" className="selected">
							1
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
