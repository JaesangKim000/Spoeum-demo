import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MatchingListMyInfo, MatchingListAd, MatchingOfferList } from '../../components'
import {
	FETCH_HEADER_OPTIONS,
	getCurrentYear,
	getMatchTypeOptions,
	useAuthStatus,
	userTypes,
} from '../../utils'
import { Card } from 'react-bootstrap'

export const MatchingIndexView = ({ API_ENDPOINT, PROFILE_BUCKET, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [user, setUser] = useState(null)
	const [players, setPlayers] = useState([])
	const [caddies, setCaddies] = useState([])
	const [favoredUserIds, setFavoredUserIds] = useState([])
	const [tours, setTours] = useState([])
	const [offers, setOffers] = useState([])

	const [searchKeyword, setSearchKeyword] = useState('')

	useEffect(() => {
		fetchUserInfo()

		if (['tourPro', 'agency'].includes(auth?.user?.userType)) fetchTourCaddies()
		if (['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType)) fetchPlayers()

		Promise.all([fetchFavoredUserIds(), fetchTours(), fetchOffers()])
	}, [auth])

	const fetchUserInfo = async () => {
		return await fetch(`${API_ENDPOINT}/users/my-page/${auth?.user?.id}`)
			.then(async (response) => {
				const result = await response.json()

				setUser(result)
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const fetchPlayers = async () => {
		await fetch(`${API_ENDPOINT}/users/player`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setPlayers(result)
			})
			.catch((errors) => setPlayers([]))
	}

	const fetchTourCaddies = async () => {
		await fetch(`${API_ENDPOINT}/users/tourcaddie`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setCaddies(result)
			})
			.catch((errors) => setCaddies([]))
	}

	const searchPlayers = async (keyword) => {
		await fetch(`${API_ENDPOINT}/users/user/pro/search/${keyword}`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setPlayers(result)
			})
			.catch((errors) => setPlayers([]))
	}

	const searchCaddies = async (keyword) => {
		await fetch(`${API_ENDPOINT}/users/user/caddie/search/${keyword}`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				setCaddies(result)
			})
			.catch((errors) => setCaddies([]))
	}

	const fetchFavoredUserIds = async () => {
		await fetch(`${API_ENDPOINT}/users/my-page/${auth?.user?.id}/favored`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				const ids = result.map((item) => item.favored_id)

				setFavoredUserIds(ids)
			})
			.catch((errors) => setFavoredUserIds([]))
	}

	const fetchTours = async () =>
		await fetch(`${API_ENDPOINT}/admin/db-manage/tours`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error(result.message)
				}

				const color = (type) => {
					if (type === 'KPGA') return '#6495ed'
					else if (type === 'KLPGA') return '#ecdae3'
				}

				const tours = result.map((item) => {
					return {
						id: item.id,
						seq: item.id,
						title: item.name,
						start: item.startedAt,
						end: item.endedAt,
						color: color(item.type),
					}
				})
				setTours(tours)
			})
			.catch((errors) => console.log(errors))

	const fetchOffers = async (contractType = 'ALL') => {
		await fetch(`${API_ENDPOINT}/contract/offer/list`)
			.then(async (response) => {
				const result = await response.json()

				setOffers(result)
			})
			.catch((errors) => {
				console.log(errors)
				setOffers([])
			})
	}

	const searchUser = () => {
		if (['tourPro', 'agency'].includes(auth?.user?.userType)) searchCaddies(searchKeyword)
		if (['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType))
			searchPlayers(searchKeyword)
	}

	const onChangeKeyword = async (event) => {
		const keyword = event.target.value

		setSearchKeyword(keyword)
	}

	const onClickFavored = (favoredUserId) => async (event) => {
		await fetch(`${API_ENDPOINT}/users/my-page/${user.id}/favored`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify({ favoredUserId: favoredUserId }),
		})
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error('관심인재 등록 실패')
				}
			})
			.catch((errors) => {
				console.log(errors)
			})
	}

	const currentYear = getCurrentYear()

	return (
		<div className="wrap matching form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row align-items-stretch">
						<div className="col-12 col-md-6 cmb-40">
							<MatchingListMyInfo PROFILE_BUCKET={PROFILE_BUCKET} user={user} />
						</div>

						<div className="col-12 col-md-6 cmb-40">
							{/*full calendar*/}
							<div className="card card-boxShadow h-100">
								<div className="card-body">
									<Calendar events={tours} />
								</div>
							</div>
						</div>
					</div>

					{/* 검색창 */}
					<div className="row cmb-40">
						<div className="col-12">
							<div className="card py-0">
								<div className="card-body">
									<div className="row align-items-center">
										<div className="col">
											<input
												type="text"
												name=""
												id="pm001_input_searchPeople"
												className="border-0 p-0 w-100"
												placeholder="찾고 싶은 사람을 키워드로 검색해 보세요."
												onChange={onChangeKeyword}
											/>
										</div>
										<div className="col-auto">
											<i
												className="fas fa-search color-white-three"
												aria-hidden="true"
												onClick={searchUser}
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<Card className="card-link">
								<Card.Body>
									<div className="row justify-content-center align-items-center">
										<div className="col-auto">
											<div className="iconBox_circle">
												<img
													src={`/images/pro_main_001_bticn01.png`}
													alt="인재검색"
												/>
											</div>
										</div>
										<div className="col-auto me-4">
											<p className="neoSB00_20_greyish-brown mb-2">
												{['tourPro', 'agency'].includes(
													auth?.user?.userType,
												) && '캐디'}
												{['tourCaddie', 'houseCaddie'].includes(
													auth?.user?.userType,
												) && '프로'}
												검색
											</p>
											<p className="neoL00_18_greyish-brown mb-2">
												딱 맞는 파트너를
												<br />
												찾는 최고의 방법
											</p>
										</div>
										<div className="col-auto ms-4">
											<a href="#matching-list">
												<button
													type="button"
													className="btn btn-sm btn-dark form_titleSubButton px-4">
													바로가기 &gt;
												</button>
											</a>
										</div>
									</div>
								</Card.Body>
							</Card>
						</div>
						<div className="col-12 col-md-6 cmb-10">
							<Card className="card-link">
								<Card.Body>
									<div className="row align-items-center">
										<div className="row justify-content-center align-items-center">
											<div className="col-auto">
												<div className="iconBox_circle">
													<img
														src={`/images/pro_main_001_bticn02.png`}
														alt="구인공고"
													/>
												</div>
											</div>
											<div className="col-auto me-4">
												<p className="neoSB00_20_greyish-brown mb-2">
													구인공고
												</p>
												<p className="neoL00_18_greyish-brown mb-2">
													역제안 방식으로
													<br />
													합리적인 계약
												</p>
											</div>
											<div className="col-auto ms-4">
												<Link to={'/recruits'}>
													<button
														type="button"
														className="btn btn-sm btn-dark form_titleSubButton px-4">
														바로가기 &gt;
													</button>
												</Link>
											</div>
										</div>
									</div>
								</Card.Body>
							</Card>
						</div>
					</div>

					{/* 광고 */}
					<MatchingListAd />

					<div id="matching-list" className="row align-items-center cmb-10">
						<div className="col-12 col-md">
							<p className="neoM00_25_greyish-brown">
								아직{' '}
								{['tourPro', 'agency'].includes(auth?.user?.userType) && '캐디'}
								{['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType) &&
									'프로'}
								를 구하지 못했다면?{' '}
								<span className="neoR00_18_rouge mobiletxt">지금 계약 가능!</span>
							</p>
						</div>
					</div>

					<div className="row align-items-center cmb-30" id="caddieList">
						{['tourPro', 'agency'].includes(auth?.user?.userType) &&
							(caddies.length > 0 ? (
								caddies.map((caddie) => (
									<React.Fragment>
										<div className="col-12 col-md-6 cmb-10 onlyPc">
											<Link to={`/matching/${caddie?.user_id}`}>
												<div
													className="card"
													data-id={caddie.user.email}
													style={{ cursor: 'pointer' }}>
													<div className="d-flex">
														<div className="cardImage_caddie">
															<img
																src={
																	caddie.user.profile_type
																		? PROFILE_BUCKET +
																		  caddie.user.id +
																		  '.' +
																		  caddie.user.profile_type
																		: `/images/noImg.png`
																}
																alt={caddie.user.name}
															/>
														</div>
														<div className="card-body mobile-card-body">
															<div className="d-flex justify-content-between">
																<div>
																	<p className="font-R00 fontSize-13 color-greyish-two mb-1">
																		{
																			getMatchTypeOptions(
																				userTypes,
																				caddie.user
																					.user_type,
																			).label
																		}
																	</p>
																	<p className="font-SB00 fontSize-17 color-black mb-2">
																		{caddie.user.name}
																	</p>
																</div>
																<div>
																	<img
																		src={`/images/${
																			favoredUserIds.includes(
																				caddie.user_id,
																			)
																				? 'pro-main-001-like-02.png'
																				: 'pro-main-001-like-01.png'
																		}`}
																		alt="thumbup"
																		className="button_thumup"
																		id="thumb-130"
																		onClick={onClickFavored(
																			caddie.user_id,
																		)}
																	/>
																</div>
															</div>
															<p className="font-L00 fontSize-15 color-greyish-two">
																경력
																<span className="color-greyish-brown ms-2 me-3">
																	{currentYear -
																		caddie.employment_year +
																		1}{' '}
																	년차
																</span>
															</p>
															<p className="font-L00 fontSize-15 color-greyish-two cmb-10">
																구단
																<span className="color-greyish-brown ms-2">
																	{caddie.club || '없음'}
																</span>
															</p>
															{/*<p className="font-L00 fontSize-15 color-greyish-two">*/}
															{/*	TOP10*/}
															{/*	<span className="color-greyish-brown ms-2 me-3">*/}
															{/*		{caddie.preferred_incentive_1}{' '}*/}
															{/*		회*/}
															{/*	</span>{' '}*/}
															{/*	/{' '}*/}
															{/*	<span className="font-L00 fontSize-15 color-greyish-two">*/}
															{/*		CUT통과*/}
															{/*		<span className="color-greyish-brown ms-2 me-3">*/}
															{/*			{*/}
															{/*				caddie.preferred_incentive_2*/}
															{/*			}*/}
															{/*			%{' '}*/}
															{/*		</span>{' '}*/}
															{/*	</span>*/}
															{/*</p>*/}
															{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">33% </span></p>*/}
															{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
															<button className="btn btn-light form_titleSubButton radius-5">
																KPGA /{' '}
																{caddie.weekly_salary_for_KPGA} 원
															</button>{' '}
															<button className="btn btn-light form_titleSubButton radius-5">
																KLPGA /{' '}
																{caddie.weekly_salary_for_KLPGA} 원
															</button>
														</div>
													</div>
													{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
												</div>
											</Link>
										</div>
										<div className="col-12 col-md-6 cmb-10 onlyMobile">
											{/*<div className="card" data-id="tahgon@naver.com" onClick="modalOpen(this,'suggest')">*/}
											<Link to={`/matching/${caddie?.user_id}`}>
												<div
													className="card"
													data-id={caddie.user.email}
													style={{ cursor: 'pointer' }}>
													<div className="d-flex">
														<div className="cardImage_caddie_mb">
															<img
																src={
																	caddie.user.profile_type
																		? PROFILE_BUCKET +
																		  caddie.user.id +
																		  '.' +
																		  caddie.user.profile_type
																		: `/images/noImg.png`
																}
																alt={caddie.user.name}
															/>
														</div>
														<div className="card-body mobile-card-body">
															<div className="d-flex justify-content-between">
																<div>
																	<p className="font-R00 fontSize-13 color-greyish-two mb-1">
																		{
																			getMatchTypeOptions(
																				userTypes,
																				caddie.user
																					.user_type,
																			).label
																		}
																	</p>
																	<p className="font-SB00 fontSize-17 color-black mb-2">
																		{caddie.user.name}
																	</p>
																</div>
																<div>
																	<img
																		src={`/images/${
																			favoredUserIds.includes(
																				caddie.user_id,
																			)
																				? 'pro-main-001-like-02.png'
																				: 'pro-main-001-like-01.png'
																		}`}
																		alt="thumbup"
																		className="button_thumup"
																		id="thumb-130"
																		onClick={onClickFavored(
																			caddie.user_id,
																		)}
																	/>
																</div>
															</div>
															<p className="font-L00 fontSize-15 color-greyish-two">
																경력
																<span className="color-greyish-brown ms-2 me-3">
																	{currentYear -
																		caddie.employment_year +
																		1}{' '}
																	년차
																</span>
															</p>
															<p className="font-L00 fontSize-15 color-greyish-two">
																구단
																<span className="color-greyish-brown ms-2">
																	{caddie.club || '없음'}
																</span>
															</p>
															<p className="font-L00 fontSize-15 color-greyish-two">
																TOP10
																<span className="color-greyish-brown ms-2 me-3">
																	{caddie.preferred_incentive_1}{' '}
																	회
																</span>{' '}
																/{' '}
																<span className="font-L00 fontSize-15 color-greyish-two">
																	CUT통과
																	<span className="color-greyish-brown ms-2 me-3">
																		{
																			caddie.preferred_incentive_2
																		}
																		%{' '}
																	</span>{' '}
																</span>
															</p>
															{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
															<button className="btn btn-light form_titleSubButton radius-5">
																KPGA /{' '}
																{caddie.weekly_salary_for_KPGA} 원
															</button>{' '}
															<button className="btn btn-light form_titleSubButton radius-5">
																KLPGA /{' '}
																{caddie.weekly_salary_for_KLPGA} 원
															</button>
														</div>
													</div>
													{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
												</div>
											</Link>
										</div>
									</React.Fragment>
								))
							) : (
								<div className="card cmb-30">
									<div className="card-body">
										<div className="text-center">캐디가 없습니다.</div>
									</div>
								</div>
							))}

						{['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType) &&
							(players.length > 0 ? (
								players.map((player) => (
									<React.Fragment>
										<div className="col-12 col-md-6 cmb-10 onlyPc">
											<Link to={`/matching/${player?.user_id}`}>
												<div
													className="card"
													data-id={player.user.email}
													style={{ cursor: 'pointer' }}>
													<div className="d-flex">
														<div className="cardImage_caddie">
															<img
																src={
																	player.user.profile_type
																		? PROFILE_BUCKET +
																		  player.user.id +
																		  '.' +
																		  player.user.profile_type
																		: `/images/noImg.png`
																}
																alt={player.user.name}
															/>
														</div>
														<div className="card-body mobile-card-body">
															<div className="d-flex justify-content-between">
																<div>
																	<p className="font-SB00 fontSize-17 color-black mb-2">
																		{player.user.name}
																	</p>
																</div>
																<div className="">
																	<img
																		src={`/images/${
																			favoredUserIds.includes(
																				player.user_id,
																			)
																				? 'pro-main-001-like-02.png'
																				: 'pro-main-001-like-01.png'
																		}`}
																		alt="thumbup"
																		className="button_thumup"
																		id="thumb-130"
																		onClick={onClickFavored(
																			player.user_id,
																		)}
																	/>
																</div>
															</div>
															<p className="font-L00 fontSize-15 color-greyish-two">
																에이전시
																<span className="color-greyish-brown ms-2">
																	{player.agency_name || '없음'}
																</span>
															</p>
															{/*<p className="font-L00 fontSize-15 color-greyish-two">*/}
															{/*	TOP10*/}
															{/*	<span className="color-greyish-brown ms-2 me-3">*/}
															{/*		{player.incentive_1} 회*/}
															{/*	</span>{' '}*/}
															{/*	/{' '}*/}
															{/*	<span className="font-L00 fontSize-15 color-greyish-two">*/}
															{/*		CUT통과*/}
															{/*		<span className="color-greyish-brown ms-2 me-3">*/}
															{/*			{player.incentive_2}%{' '}*/}
															{/*		</span>{' '}*/}
															{/*	</span>*/}
															{/*</p>*/}
															{/*<button className="btn btn-light form_titleSubButton radius-5">*/}
															{/*	공식경기 /{' '}*/}
															{/*	{*/}
															{/*		player.daily_salary_per_official_match*/}
															{/*	}{' '}*/}
															{/*	원*/}
															{/*</button>{' '}*/}
															{/*<button className="btn btn-light form_titleSubButton radius-5">*/}
															{/*	연습경기 /{' '}*/}
															{/*	{*/}
															{/*		player.daily_salary_per_practice_match*/}
															{/*	}{' '}*/}
															{/*	원*/}
															{/*</button>*/}
														</div>
													</div>
												</div>
											</Link>
										</div>

										<div className="col-12 col-md-6 cmb-10 onlyMobile">
											<Link to={`/matching/${player?.user_id}`}>
												<div
													className="card"
													data-id={player.user.email}
													style={{ cursor: 'pointer' }}>
													<div className="d-flex">
														<div className="cardImage_caddie_mb">
															<img
																src={
																	player.user.profile_type
																		? PROFILE_BUCKET +
																		  player.user.id +
																		  '.' +
																		  player.user.profile_type
																		: `/images/noImg.png`
																}
																alt={player.user.name}
															/>
														</div>
														<div className="card-body mobile-card-body">
															<div className="d-flex justify-content-between">
																<div>
																	<p className="font-SB00 fontSize-17 color-black mb-2">
																		{player.user.name}
																	</p>
																</div>
																<div className="">
																	<img
																		src={`/images/${
																			favoredUserIds.includes(
																				player.user_id,
																			)
																				? 'pro-main-001-like-02.png'
																				: 'pro-main-001-like-01.png'
																		}`}
																		alt="thumbup"
																		className="button_thumup"
																		id="thumb-130"
																		onClick={onClickFavored(
																			player.user_id,
																		)}
																	/>
																</div>
															</div>
															<p className="font-L00 fontSize-15 color-greyish-two">
																에이전시
																<span className="color-greyish-brown ms-2">
																	{player.agency_name || '없음'}
																</span>
															</p>
															<p className="font-L00 fontSize-15 color-greyish-two">
																TOP10
																<span className="color-greyish-brown ms-2 me-3">
																	{player.incentive_1} 회
																</span>{' '}
																/{' '}
																<span className="font-L00 fontSize-15 color-greyish-two">
																	CUT통과
																	<span className="color-greyish-brown ms-2 me-3">
																		{player.incentive_2}%{' '}
																	</span>{' '}
																</span>
															</p>
															<button className="btn btn-light form_titleSubButton radius-5">
																공식경기 /{' '}
																{
																	player.daily_salary_per_official_match
																}{' '}
																원
															</button>{' '}
															<button className="btn btn-light form_titleSubButton radius-5">
																연습경기 /{' '}
																{
																	player.daily_salary_per_practice_match
																}{' '}
																원
															</button>
														</div>
													</div>
												</div>
											</Link>
										</div>
									</React.Fragment>
								))
							) : (
								<div className="card cmb-30">
									<div className="card-body">
										<div className="text-center">프로가 없습니다.</div>
									</div>
								</div>
							))}
					</div>

					{/*<div className="d-flex justify-content-center cmb-30">*/}
					{/*	{['tourPro', 'agency'].includes(auth.auth?.user?.userType) && (*/}
					{/*		<Link*/}
					{/*			to="agency_caddie_list_001.php"*/}
					{/*			className="btn btn-dark border border-greyish-brown font-L00 pb-2 pt-2 fontSize-18 color-white w-100">*/}
					{/*			<span className="font-SB00">{caddies.length}명의 캐디</span>{' '}*/}
					{/*			전체보기*/}
					{/*		</Link>*/}
					{/*	)}*/}

					{/*	{['tourCaddie', 'houseCaddie'].includes(auth.auth?.user?.userType) && (*/}
					{/*		<Link*/}
					{/*			to="agency_caddie_list_001.php"*/}
					{/*			className="btn btn-dark border border-greyish-brown font-L00 pb-2 pt-2 fontSize-18 color-white w-100">*/}
					{/*			<span className="font-SB00">{players.length}명의 프로</span>{' '}*/}
					{/*			전체보기*/}
					{/*		</Link>*/}
					{/*	)}*/}
					{/*</div>*/}

					{/*구인공고 리스트*/}
					<MatchingOfferList offers={offers} />

					<div className="row cmb-30">
						<div className="col-12 col-md-6 cmb-10">
							<Link to={'/about'}>
								<div className="bannerWrap cmb-10">
									<img
										className="w-100"
										src={`/images/pro_main_001_banner01.png`}
										alt="pro_main_001_banner01"
									/>
								</div>
							</Link>
						</div>
						<div className="col-12 col-md-6 cmb-10">
							<Link to={'/about'}>
								<div className="bannerWrap cmb-10">
									<img
										className="w-100"
										src={`/images/pro_main_001_banner02.png`}
										alt="pro_main_001_banner02"
									/>
								</div>
							</Link>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
