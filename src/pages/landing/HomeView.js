import Link from 'next/link'
import { Calendar } from '../../components'

export const HomeView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap index_page notice_page">
			<div className="visual_area">
				<div
					id="carousel_1"
					className="carousel slide carousel-fade"
					data-bs-ride="carousel">
					<div className="carousel-inner">
						<div className="carousel-item" id="carousel_1_1"></div>
						<div className="carousel-item active" id="carousel_1_2"></div>
						<div className="carousel-item" id="carousel_1_3"></div>
						<div className="carousel-item" id="carousel_1_4"></div>
					</div>
					<div className="carousel_1Container">
						<div className="container">
							<div>
								<ol className="carousel-indicators">
									<div
										data-bs-target="#carousel_1"
										data-bs-slide-to="0"
										className="">
										<div
											className="carousel-caption"
											data-bs-target="#carousel_1"
											data-bs-slide-to="0">
											<p className="carousel_1Caption_1">
												스포이음은 대한민국 단 하나의
											</p>
											<p className="carousel_1Caption_2">
												프로골프 투어에 필요한 전문인력 매칭 플랫폼입니다.
											</p>
											<Link href="/register" as="/register">
												<a className="btn btn-dark goToRegister">
													스포이음 가입 바로가기
												</a>
											</Link>
										</div>
									</div>
									<div
										data-bs-target="#carousel_1"
										data-bs-slide-to="1"
										className="active">
										<div
											className="carousel-caption"
											data-bs-target="#carousel_1"
											data-bs-slide-to="1">
											<p className="carousel_1Caption_1">
												구인 · 구직 ONE-STOP
											</p>
											<p className="carousel_1Caption_2">
												서비스를 제공합니다.
											</p>
											<Link href="/register" as="/register">
												<a className="btn btn-dark goToRegister">
													스포이음 가입 바로가기
												</a>
											</Link>
										</div>
									</div>
									<div data-bs-target="#carousel_1" data-bs-slide-to="2">
										<div
											className="carousel-caption"
											data-bs-target="#carousel_1"
											data-bs-slide-to="2">
											<p className="carousel_1Caption_1">
												국내 유일 투어 캐디
											</p>
											<p className="carousel_1Caption_2">양성 프로그램</p>
											<Link href="/register" as="/register">
												<a className="btn btn-dark goToRegister">
													스포이음 가입 바로가기
												</a>
											</Link>
										</div>
									</div>
									<div data-bs-target="#carousel_1" data-bs-slide-to="3">
										<div
											className="carousel-caption"
											data-bs-target="#carousel_1"
											data-bs-slide-to="3">
											<p className="carousel_1Caption_1">2021년 투어 캐디</p>
											<p className="carousel_1Caption_2">
												스포이음 1기 신입생 모집
											</p>
											<Link href="/register" as="/register">
												<a className="btn btn-dark goToRegister">
													스포이음 가입 바로가기
												</a>
											</Link>
										</div>
									</div>
								</ol>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="content_area">
				<section className="container indexScheduleBox">
					<div className="row indexScheduleCardRow">
						<div className="col-12 col-md-6">
							<p className="indexScheduleTitle">KLPGA / KPGA 일정</p>
							<div className="card card-boxShadow h-100">
								<div className="card-body">
									<Calendar events={[]} />
								</div>
							</div>
						</div>
						<div className="col-12 col-md-6">
							<p className="indexScheduleTitle">공지사항</p>
							<div className="col" style={{ display: 'none' }}>
								<input
									type="text"
									name=""
									id="pm001_input_searchcaddie"
									className="border-0 p-0 w-100"
									placeholder="검색어를 입력해 주세요."
								/>
							</div>
							<div
								className="col-auto"
								onClick="getBoardPc(1);"
								style={{ display: 'none' }}>
								<i
									className="fas fa-search color-white-three"
									aria-hidden="true"></i>
							</div>
							<p className="fontSize-16 color-greyish-two font-M00 cmb-30">
								공지사항 <span id="noticecnt">5</span>개
							</p>

							<div className="pboard" id="pboard">
								<div className="pboard-item" onClick="updown(this)">
									<div className="item-left">
										<p className="title">회원 가입시 핸드폰 번호 입력</p>
										<p className="subtitle">2021. 06. 01</p>
									</div>
									<div className="item-right">
										<button className="updownbtn">
											<img
												className="up"
												alt="down icon"
												src={`${cdnEndpoint}/static/images/down.png`}
											/>
										</button>
									</div>
									<div className="pboard-subitem">
										<p>
											<Link href={'/login'}>
												<a>상세 내용확인은 로그인이 필요합니다</a>
											</Link>
										</p>
									</div>
								</div>
								<div className="pboard-item" onClick="updown(this)">
									<div className="item-left">
										<p className="title">회원 가입</p>
										<p className="subtitle">2021. 05. 25</p>
									</div>
									<div className="item-right">
										<button className="updownbtn">
											<img
												className="up"
												alt="down icon"
												src={`${cdnEndpoint}/static/images/down.png`}
											/>
										</button>
									</div>
									<div className="pboard-subitem">
										<p>
											<Link href={'/login'}>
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
											<img
												className="up"
												alt="down icon"
												src={`${cdnEndpoint}/static/images/down.png`}
											/>
										</button>
									</div>
									<div className="pboard-subitem">
										<p>
											<Link href={'/login'}>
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
											<img
												className="up"
												alt="down icon"
												src={`${cdnEndpoint}/static/images/down.png`}
											/>
										</button>
									</div>
									<div className="pboard-subitem">
										<p>
											<Link href={'/login'}>
												<a>상세 내용확인은 로그인이 필요합니다</a>
											</Link>
										</p>
									</div>
								</div>
								<div className="pboard-item" onClick="updown(this)">
									<div className="item-left">
										<p className="title">
											회원 가입 시 계약이 되어 있는 투어프로 및 투어캐디 설정
											방법
										</p>
										<p className="subtitle">2021. 04. 28</p>
									</div>
									<div className="item-right">
										<button className="updownbtn">
											<img
												className="up"
												alt="down icon"
												src={`${cdnEndpoint}/static/images/down.png`}
											/>
										</button>
									</div>
									<div className="pboard-subitem">
										<p>
											<Link href={'/login'}>
												<a>상세 내용확인은 로그인이 필요합니다</a>
											</Link>
										</p>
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
				</section>
				<section className="container">
					{/*광고*/}
					<div
						id="slidebanner"
						className="carousel slide cmb-50 onlyPc"
						data-bs-ride="carousel">
						<div className="carousel-inner">
							<div className="carousel-item">
								<img
									src={`${cdnEndpoint}/static/images/ti.png`}
									className="d-block w-100"
									alt="img01"
								/>
							</div>
							<div className="carousel-item active">
								<img
									src={`${cdnEndpoint}/static/images/ti02.jpg`}
									className="d-block w-100"
									style={{ height: '162px' }}
									alt="img02"
								/>
							</div>
						</div>
					</div>

					<div
						id="slidebanner"
						className="carousel slide cmb-30 onlyMobile"
						data-bs-ride="carousel">
						<div className="carousel-inner">
							<div className="carousel-item active">
								<img
									src={`${cdnEndpoint}/static/images/ti.png`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img01"
								/>
							</div>
							<div className="carousel-item">
								<img
									src={`${cdnEndpoint}/static/images/ti02.jpg`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img02"
								/>
							</div>
						</div>
					</div>
					{/*광고끝*/}
				</section>
				<section className="indexBannerBox">
					<section className="container">
						<div className="d-flex justify-content-between flex-wrap">
							<div className="indexBannerItemBox">
								<div className="indexBannerItem">
									<img
										src={`${cdnEndpoint}/static/images/comp_info01.png`}
										alt="comp_info01"
									/>
								</div>
							</div>
							<div className="indexBannerItemBox">
								<div className="indexBannerItem">
									<img
										src={`${cdnEndpoint}/static/images/comp_info02.png`}
										alt="comp_info02"
									/>
								</div>
							</div>
							<div className="indexBannerItemBox">
								<div className="indexBannerItem">
									<img
										src={`${cdnEndpoint}/static/images/comp_info03.png`}
										alt="comp_info03"
									/>
								</div>
							</div>
						</div>
					</section>
				</section>
				<section className="indexAppStoreBox">
					<section className="container">
						<div className="row">
							<div className="col-12 col-md-6 order-md-2">
								<img
									src={`${cdnEndpoint}/static/images/main_mockup_01.png`}
									alt="img"
									className="indexAppStoreMockupImg"
								/>
							</div>
							<div className="col-12 col-md-6 order-md-1">
								<div className="d-flex align-items-center w-100 h-100">
									<div>
										<div className="row indexDownloadButtonBox">
											<div className="col">
												<a
													href="https://apps.apple.com/kr/app/%EC%8A%A4%ED%8F%AC%EC%9D%B4%EC%9D%8C/id1570740626"
													className="btn btn-light indexDownloadButton">
													<img
														src={`${cdnEndpoint}/static/images/main_001_appstore.png`}
														alt="appstore"
													/>
												</a>
											</div>
											<div className="col">
												<a
													href="https://play.google.com/store/apps/details?id=kr.app.lits21&amp;hl=ko"
													className="btn btn-light indexDownloadButton">
													<img
														src={`${cdnEndpoint}/static/images/main_001_googleplay.png`}
														alt="googleplay"
													/>
												</a>
											</div>
										</div>
										<p className="indexAppStoreTitle">
											골퍼를 위한 국내 유일 플랫폼
										</p>
										<p className="indexAppStoreSubtitle">
											선수들의 캐디 예약 부터 에이전시 까지,
											<br />
											골프 전문 매칭서비스 스포이음 입니다.
										</p>
									</div>
								</div>
							</div>
						</div>
					</section>
				</section>
			</div>
		</div>
	)
}
