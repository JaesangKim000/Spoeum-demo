import { useEffect, useRef, useState } from 'react'
import { CDN_ENDPOINT } from '@env'

import { useRouter } from 'next/router'
import Link from 'next/link'
import classNames from 'classnames'

export const Header = ({ auth, ...props }) => {
	const router = useRouter()
	const mobileSideMenuOuterRef = useRef()
	const mobileSideMenuRef = useRef()
	const [mobileSideMenuOuter, setMobileSideMenuOuter] = useState(null)
	const [mobileSideMenu, setMobileSideMenu] = useState(null)

	const [isTopAlertEsc, setTopAlertEsc] = useState(false)

	useEffect(() => {
		setMobileSideMenuOuter(mobileSideMenuOuterRef.current)
		setMobileSideMenu(mobileSideMenuRef.current)
	}, [])

	const showMSM = () => {
		document.querySelector('body').classList.add('stopScrolling')
		mobileSideMenuOuter.classList.add('actived')
		mobileSideMenu.classList.add('actived')

		if (mobileSideMenu.classList.contains('actived')) {
			mobileSideMenuOuter.addEventListener('onClick', (e) => {
				e.preventDefault()
				e.stopPropagation()
			})
		}
	}

	const closeMSM = () => {
		document.querySelector('body').classList.remove('stopScrolling')
		mobileSideMenuOuter.classList.remove('actived')
		mobileSideMenu.classList.remove('actived')
	}

	const onClickTopAlertEsc = () => setTopAlertEsc(true)

	return (
		<header>
			{/*TOP menu*/}
			<nav className="navbar navbar-expand-lg navbar-light bg-light">
				<div className="container-fluid">
					<Link href="/" as="/">
						<a className="navbar-brand">
							<img
								src={`${CDN_ENDPOINT}/static/images/main_001_toplogo.png`}
								alt="SPOEUM"
								className="main_001_toplogo"
							/>
						</a>
					</Link>

					{/*<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">*/}
					<button className="navbar-toggler" type="button" onClick={showMSM}>
						<span className="navbar-toggler-icon"></span>
					</button>
					<div className="collapse navbar-collapse" id="navbarNavAltMarkup">
						<div className="navbar-nav">
							{/*<a className="nav-link active" aria-current="page" href="#">회사소개</a>*/}
							<Link href="/about" as="/about">
								<a className="nav-link">스포이음 소개</a>
							</Link>
							<Link href="/matching-agency" as="/matching-agency">
								<a className="nav-link">매칭 서비스</a>
							</Link>
							<Link href="/traniing-program" as="/traning-program">
								<a className="nav-link">
									투어캐디
									<br />
									아카데미
								</a>
							</Link>
							<Link href="/matching-agency" as="/matching-agency">
								<a className="nav-link">구인/구인 공고</a>
							</Link>
							<Link href="/faq" as="/faq">
								<a className="nav-link">자주 묻는 질문</a>
							</Link>
							<Link href="/notice" as="/notice">
								<a className="nav-link">공지사항</a>
							</Link>
						</div>
						<div className="nav-buttonBox">
							<Link href="/register" as="/register">
								<a className="btn btn-lg btn-outline-warning">회원가입</a>
							</Link>
							<Link href="/login" as="/login">
								<a className="btn btn-lg btn-warning">로그인</a>
							</Link>
						</div>
					</div>
				</div>
			</nav>

			{/*top alert*/}
			{!!auth && (
				<div className={`topAlert ${isTopAlertEsc ? 'closed' : ''}`}>
					<a href="contract_001.php">
						<div className="topAlertTextBox">
							<p className="text-white">미확인 계약 일정이 있습니다.</p>
							<div className="btn btn-light rounded-pill" id="topAlertCount">
								1
							</div>
						</div>
					</a>
					<img
						src={`${CDN_ENDPOINT}/static/images/esc_white.png`}
						alt="esc"
						id="topAlertEscButton"
						onClick={onClickTopAlertEsc}
					/>
				</div>
			)}

			{/*right gnb*/}
			<div className="menu_area">
				<div className="pc_menu">
					{!!auth ? (
						<div className="rightFloatingMenu">
							<div className="rfm_topBox">
								<div className="rfm_topMenuBox">
									<p className="text-center">
										M<br />E<br />N<br />U
									</p>
								</div>
								<div className="rfm_topWelcomingBox">
									<img
										src={`${CDN_ENDPOINT}/static/images/login-welcomeimg.png`}
										alt="welcoming"
									/>

									<p className="rfm_welcomingText">
										안녕하세요.
										<br />
										<span className="rfm_userName">스포이음</span> 고객님!
									</p>
								</div>
							</div>
							<div className="rfm_menuBox">
								<div className="rfm_mainMenuBox">
									<div className="rfm_menuItem">
										<p>내 정보</p>
										<div className="rfm_subMenu">
											<Link href={'/mypages/info'}>
												<div className="rfm_subMenuItem">
													<p>정보 수정</p>
												</div>
											</Link>

											<Link href={'/mypages/contract'}>
												<div className="rfm_subMenuItem">
													<p>계약 정보 수정</p>
												</div>
											</Link>

											<Link href={'/mypages/account'}>
												<div className="rfm_subMenuItem">
													<p>계좌 관리</p>
												</div>
											</Link>

											<Link href={'/mypages/payment'}>
												<div className="rfm_subMenuItem">
													<p>결제 내역</p>
												</div>
											</Link>

											<Link href={'/mypages/human-resource'}>
												<div className="rfm_subMenuItem">
													<p className="border-0">관심 인재</p>
												</div>
											</Link>
										</div>
									</div>
									<div className="rfm_menuItem">
										<p>계약 관리</p>
										<div className="rfm_subMenu">
											<a href="contract_001.php">
												<div className="rfm_subMenuItem">
													<p>계약 알림</p>
												</div>
											</a>

											<Link href={'/mypages/proposals'}>
												<div className="rfm_subMenuItem">
													<p>내 제안 / 회신 내역</p>
												</div>
											</Link>

											<Link href={'/mypages/offers'}>
												<div className="rfm_subMenuItem">
													<p>내 구인 / 신청 내역</p>
												</div>
											</Link>

											<a href="agency_edit.php">
												<div className="rfm_subMenuItem">
													<p>소속 프로 관리</p>
												</div>
											</a>
											<a href="agency_edit.php">
												<div className="rfm_subMenuItem">
													<p>에이전시 계약관리</p>
												</div>
											</a>
											<a href="contracting_001.php">
												<div className="rfm_subMenuItem">
													<p className="border-0">계약 진행 상황</p>
												</div>
											</a>
										</div>
									</div>
									<a href="calendar_001.php">
										<div className="rfm_menuItem">
											<p>일정 관리</p>
										</div>
									</a>
									<a href="javascript:void(0);">
										<div className="rfm_menuItem">
											<p>1:1 문의</p>
										</div>
									</a>
								</div>
							</div>
						</div>
					) : (
						<div className="rightFloatingMenu">
							<div className="rfm_topBox">
								<div className="rfm_topMenuBox">
									<p className="text-center">
										M<br />E<br />N<br />U
									</p>
								</div>
								<div className="rfm_topWelcomingBox">
									<img
										src={`${CDN_ENDPOINT}/static/images/login-welcomeimg.png`}
										alt="welcoming"
									/>
									<Link href={'/login'}>
										<a>
											<p className="rfm_welcomingText">
												로그인이 필요 합니다
											</p>
										</a>
									</Link>
								</div>
							</div>
							<div className="rfm_menuBox"></div>
						</div>
					)}
				</div>
				<div className="m_menu">
					<div ref={mobileSideMenuOuterRef} className="mobileSideMenuOuter"></div>
					{!!auth ? (
						<div ref={mobileSideMenuRef} className="mobileSideMenu">
							<div className="msm_closedButton" onClick={closeMSM}>
								<img
									src={`${CDN_ENDPOINT}/static/images/esc_white.png`}
									alt="esc"
								/>
							</div>
							<div className="msm_topBox">
								<div className="msm_topWelcomingBox">
									<img
										src={`${CDN_ENDPOINT}/static/images/login-welcomeimg.png`}
										alt="welcoming"
									/>
									<p className="msm_welcomingText">
										안녕하세요.
										<br />
										<span className="msm_userName"></span> 고객님!
									</p>
									<a href="pointCharge.php">
										<p className="onlyMobile msm_alertText text-nowrap mb-2">
											<span>나의 잔여 포인트 :</span> <span>0 P</span>
										</p>
									</a>

									<a href="./common/auth/logout.php">
										<p className="onlyMobile mblogoutF">로그아웃</p>
									</a>
								</div>
							</div>
							<div className="msm_menuBox">
								<div className="msm_mainMenuBox">
									<div className="msm_menuItem">
										<a
											href="#msm_subMenu_001"
											data-bs-toggle="collapse"
											role="button"
											aria-expanded="false"
											aria_controls="msm_subMenu_001">
											내 정보
										</a>
										<div className="msm_subMenu collapse" id="msm_subMenu_001">
											<Link href={'/mypages/info'}>
												<div className="msm_subMenuItem">
													<p>정보 수정</p>
												</div>
											</Link>

											<Link href={'/mypages/contract'}>
												<div className="msm_subMenuItem">
													<p>계약 정보 수정</p>
												</div>
											</Link>

											<Link href={'/mypages/account'}>
												<div className="msm_subMenuItem">
													<p>계좌 관리</p>
												</div>
											</Link>

											<Link href={'/mypages/payment'}>
												<div className="msm_subMenuItem">
													<p>결제 내역</p>
												</div>
											</Link>

											<Link href={'/mypages/human-resource'}>
												<div className="msm_subMenuItem">
													<p>관심 인재</p>
												</div>
											</Link>
										</div>
									</div>
									<div className="msm_menuItem">
										<a
											href="#msm_subMenu_003"
											data-bs-toggle="collapse"
											role="button"
											aria-expanded="false"
											aria_controls="msm_subMenu_003">
											계약 관리
										</a>
										<div className="msm_subMenu collapse" id="msm_subMenu_003">
											<a href="contract_001.php">
												<div className="msm_subMenuItem">
													<p>계약 알림</p>
												</div>
											</a>

											<Link href={'/mypages/proposals'}>
												<div className="msm_subMenuItem">
													<p>내 제안 / 회신 내역</p>
												</div>
											</Link>

											<Link href={'/mypages/offers'}>
												<div className="msm_subMenuItem">
													<p>내 구인 / 신청 내역</p>
												</div>
											</Link>

											<a href="agency_edit.php">
												<div className="msm_subMenuItem">
													<p>소속 프로 관리</p>
												</div>
											</a>
											<a href="agency_edit.php">
												<div className="msm_subMenuItem">
													<p>에이전시 계약관리</p>
												</div>
											</a>
											<a href="contracting_001.php">
												<div className="msm_subMenuItem">
													<p>계약 진행 상황</p>
												</div>
											</a>
										</div>
									</div>
									<a href="calendar_001.php">
										<div className="msm_menuItem">
											<p>일정 관리</p>
										</div>
									</a>
									<a href="calendar_001.php">
										<div className="msm_menuItem">
											<p>1:1 문의</p>
										</div>
									</a>
								</div>
							</div>
						</div>
					) : (
						<div ref={mobileSideMenuRef} className="mobileSideMenu">
							<div className="msm_closedButton" onClick={closeMSM}>
								<img
									src={`${CDN_ENDPOINT}/static/images/esc_white.png`}
									alt="esc"
								/>
							</div>
							<div className="msm_topBox">
								<div className="msm_topWelcomingBox">
									<img
										src={`${CDN_ENDPOINT}/static/images/login-welcomeimg.png`}
										alt="welcoming"
									/>
									<Link href={'/login'}>
										<a>
											<p className="rfm_welcomingText">
												로그인이 필요 합니다
											</p>
										</a>
									</Link>
								</div>
							</div>
							<div className="msm_menuBox"></div>
						</div>
					)}
				</div>
			</div>
		</header>
	)
}
