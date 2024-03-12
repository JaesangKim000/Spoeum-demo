import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar } from '../../components'
import { Accordion } from 'react-bootstrap'
import {
	contractTypes,
	FETCH_HEADER_OPTIONS,
	formattingPrice,
	getMatchTypeOptions,
	useAuthStatus,
	userTypes,
} from '../../utils'
import moment from 'moment'

export const MatchingIndexView = ({ API_ENDPOINT, PROFILE_BUCKET, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()
	const [user, setUser] = useState(null)
	const [players, setPlayers] = useState([])
	const [caddies, setCaddies] = useState([])
	const [favoredUserIds, setFavoredUserIds] = useState([])
	const [tours, setTours] = useState([])
	const [offers, setOffers] = useState([])

	useEffect(() => {
		fetchUserInfo()

		if (['tourPro', 'agency'].includes(auth?.user?.userType)) fetchTourCaddies()
		if (['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType)) fetchPlayers()

		Promise.all([fetchFavoredUserIds(), fetchTours(), fetchOffers()])
	}, [])

	const fetchUserInfo = async () => {
		return await fetch(`${API_ENDPOINT}/users/my-page/${auth?.user?.id}`)
			.then(async (response) => {
				const result = await response.json()

				console.log(result)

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

				if (result.success === false) throw new Error(result.massage)

				const offers =
					contractType === 'ALL'
						? result
						: result?.filter((item) => item?.contract_type === contractType)

				setOffers(offers)
			})
			.catch((errors) => {
				console.log(errors)
				setOffers([])
			})
	}

	const searchUser = () => {}

	const onChangeKeyword = async (event) => {
		const keyword = event.target.value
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

	const currentYear = new Date().getFullYear()

	return (
		<div className="wrap matching form_page">
			<div className="content_area">
				<div className="container mainWrap">
					<div className="row align-items-stretch">
						<div className="col-12 col-md-6 cmb-40">
							<MyInfo PROFILE_BUCKET={PROFILE_BUCKET} user={user} />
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

					{['tourPro', 'agency'].includes(auth?.user?.userType) && (
						<div className="row cmb-30">
							<div className="col-12 col-md-6 cmb-10">
								<div className="card card-link">
									<div className="card-body">
										<div className="row align-items-center">
											<div className="col-auto">
												<div className="iconBox_circle">
													<img
														src={`/images/pro_main_001_bticn01.png`}
														alt="인재검색"
													/>
												</div>
											</div>
											<div className="col">
												<p className="neoSB00_20_greyish-brown mb-2">
													캐디검색
												</p>
												<p className="neoL00_18_greyish-brown mb-2">
													딱 맞는 파트너를 찾는
													<br />
													최고의 방법
												</p>
												<Link to={''}>
													<button
														type="button"
														className="btn btn-sm btn-dark form_titleSubButton px-4">
														바로가기 &gt;
													</button>
												</Link>
											</div>
										</div>
									</div>
								</div>
							</div>

							<div className="col-12 col-md-6 cmb-10">
								<div className="card card-link">
									<div className="card-body">
										<div className="row align-items-center">
											<div className="col-auto">
												<div className="iconBox_circle">
													<img
														src={`/images/pro_main_001_bticn02.png`}
														alt="구인공고"
													/>
												</div>
											</div>
											<div className="col">
												<p className="neoSB00_20_greyish-brown mb-2">
													구인공고
												</p>
												<p className="neoL00_18_greyish-brown mb-2">
													역제안 방식으로
													<br />
													합리적인 계약
												</p>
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
								</div>
							</div>
						</div>
					)}

					{['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType) && (
						<div className="row cmb-30">
							<div className="col-12 col-md-6 cmb-10">
								<div className="card card-link">
									<div className="card-body">
										<div className="row justify-content-center align-items-center">
											<div className="col-auto">
												<div className="iconBox_circle">
													<i
														className="fas fa-search"
														aria-hidden="true"></i>
												</div>
											</div>
											<div className="col-auto me-4">
												<p className="neoSB00_20_greyish-brown mb-2">
													프로검색
												</p>
												<p className="neoL00_18_greyish-brown mb-2">
													딱 맞는 파트너를
													<br />
													찾는 최고의 방법
												</p>
											</div>
											<div className="col-auto ms-4">
												<Link to={''}>바로가기 &gt;</Link>
											</div>
										</div>
									</div>
								</div>
							</div>

							<div className="col-12 col-md-6 cmb-10">
								<div className="card card-link">
									<div className="card-body">
										<div className="row justify-content-center align-items-center">
											<div className="col-auto">
												<div className="iconBox_circle">
													<i
														className="fas fa-search"
														aria-hidden="true"></i>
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
												<Link
													to="/recruits"
													className="btn btn-sm btn-dark pb-3 pt-3 form_titleSubButton px-4">
													바로가기 &gt;
												</Link>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}

					{/*광고*/}
					<div
						id="slidebanner"
						className="carousel slide cmb-50 onlyPc"
						data-bs-ride="carousel">
						<div className="carousel-inner">
							<div className="carousel-item">
								<img src={`/images/ti.png`} className="d-block w-100" alt="img01" />
							</div>
							<div className="carousel-item active">
								<img
									src={`/images/ti02.jpg`}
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
									src={`/images/ti.png`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img01"
								/>
							</div>
							<div className="carousel-item">
								<img
									src={`/images/ti02.jpg`}
									className="d-block w-100"
									style={{ height: '110px' }}
									alt="img02"
								/>
							</div>
						</div>
					</div>
					{/*광고끝*/}

					<div className="row align-items-center cmb-30">
						<div className="col-12 col-md">
							<p className="neoR00_18_rouge">
								이달의 추천{' '}
								{['tourPro', 'agency'].includes(auth?.user?.userType) && '캐디'}
								{['tourCaddie', 'houseCaddie'].includes(auth?.user?.userType) &&
									'프로'}
							</p>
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
																			caddie.user.user_type,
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
																{caddie.preferred_incentive_1} 회
															</span>{' '}
															/{' '}
															<span className="font-L00 fontSize-15 color-greyish-two">
																CUT통과
																<span className="color-greyish-brown ms-2 me-3">
																	{caddie.preferred_incentive_2}%{' '}
																</span>{' '}
															</span>
														</p>
														{/*<p className="font-L00 fontSize-15 color-greyish-two">CUT통과<span className="color-greyish-brown ms-2 me-3">33% </span></p>*/}
														{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
														<button className="btn btn-light form_titleSubButton radius-5">
															KPGA / {caddie.weekly_salary_for_KPGA}{' '}
															원
														</button>{' '}
														<button className="btn btn-light form_titleSubButton radius-5">
															KLPGA / {caddie.weekly_salary_for_KLPGA}{' '}
															원
														</button>
													</div>
												</div>
												{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
											</div>
										</div>
										<div className="col-12 col-md-6 cmb-10 onlyMobile">
											{/*<div className="card" data-id="tahgon@naver.com" onClick="modalOpen(this,'suggest')">*/}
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
																			caddie.user.user_type,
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
																{caddie.preferred_incentive_1} 회
															</span>{' '}
															/{' '}
															<span className="font-L00 fontSize-15 color-greyish-two">
																CUT통과
																<span className="color-greyish-brown ms-2 me-3">
																	{caddie.preferred_incentive_2}%{' '}
																</span>{' '}
															</span>
														</p>
														{/*<p className="font-L00 fontSize-15 color-greyish-two mb-2">CUT통과<span className="color-greyish-brown">95%</span></p>*/}
														<button className="btn btn-light form_titleSubButton radius-5">
															KPGA / {caddie.weekly_salary_for_KPGA}{' '}
															원
														</button>{' '}
														<button className="btn btn-light form_titleSubButton radius-5">
															KLPGA / {caddie.weekly_salary_for_KLPGA}{' '}
															원
														</button>
													</div>
												</div>
												{/*<a href="caddie_request_detail_001_01.php?id=tahgon@naver.com" className="stretched-link"></a>*/}
											</div>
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
															{player.daily_salary_per_official_match}{' '}
															원
														</button>{' '}
														<button className="btn btn-light form_titleSubButton radius-5">
															연습경기 /{' '}
															{player.daily_salary_per_practice_match}{' '}
															원
														</button>
													</div>
												</div>
											</div>
										</div>

										<div className="col-12 col-md-6 cmb-10 onlyMobile">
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
															{player.daily_salary_per_official_match}{' '}
															원
														</button>{' '}
														<button className="btn btn-light form_titleSubButton radius-5">
															연습경기 /{' '}
															{player.daily_salary_per_practice_match}{' '}
															원
														</button>
													</div>
												</div>
											</div>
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
					<p className="indexScheduleTitle">구인공고 리스트</p>
					<div className="card cmb-30">
						<div className="card-body">
							{offers?.length > 0 ? (
								offers?.map((offer) => (
									<Link to={`/recruits/${offer?.id}`} key={offer?.id}>
										<div className="row cmb-10">
											<div className="col-12 col-md-8 cmb-10">
												<p className="fontSize-14 font-R00 color-greyish-two">
													{moment(offer?.created_at).format('YYYY-MM-DD')}{' '}
													{offer?.user?.name}
												</p>
												<p className="fontSize-16 font-M00">
													{offer?.post_title}
												</p>
												<p className="fontSize-14 font-R00 color-greyish-two">
													메뉴톡 KPGA 오픈
												</p>
											</div>
											<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">
												<p className="fontSize-20 font-M00 color-greyish-two">
													{getMatchTypeOptions(
														contractTypes,
														offer?.contract_type,
													)}{' '}
													<span className="fontSize-20 font-SB00 color-warm-pink">
														{['single', 'long_term'].includes(
															offer?.contract_type,
														) && (
															<React.Fragment>
																컷통과{' '}
																{formattingPrice(
																	offer?.weekly_salary,
																)}{' '}
																원
																<br />
																컷탈락{' '}
																{formattingPrice(
																	offer?.weekly_salary_f,
																)}{' '}
																원
															</React.Fragment>
														)}

														{[
															'year_first_half',
															'year_second_half',
														].includes(offer?.contract_type) &&
															`${formattingPrice(
																offer?.weekly_salary,
															)} 원`}
													</span>
												</p>
											</div>

											<div className="w-100 border-bottom"></div>
										</div>
									</Link>
								))
							) : (
								<div className="text-center">공고가 없습니다.</div>
							)}
						</div>
					</div>

					{/*[D] 공고내용 있는 경우*/}
					{/*<div className="card cmb-30">*/}
					{/*	<div className="card-body">*/}
					{/*		<a href="./post_apply.html">*/}
					{/*			<div className="row cmb-10">*/}
					{/*				<div className="col-12 col-md-8 cmb-10">*/}
					{/*					<p className="fontSize-14 font-R00 color-greyish-two">*/}
					{/*						2023-10-06 김진성*/}
					{/*					</p>*/}
					{/*					<p className="fontSize-16 font-M00">testset</p>*/}
					{/*					<p className="fontSize-14 font-R00 color-greyish-two">*/}
					{/*						메뉴톡 KPGA 오픈*/}
					{/*					</p>*/}
					{/*				</div>*/}
					{/*				<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">*/}
					{/*					<p className="fontSize-20 font-M00 color-greyish-two">*/}
					{/*						경기당{' '}*/}
					{/*						<span className="fontSize-20 font-SB00 color-warm-pink">*/}
					{/*							900,000*/}
					{/*						</span>*/}
					{/*					</p>*/}
					{/*				</div>*/}

					{/*				<div className="w-100 border-bottom"></div>*/}
					{/*			</div>*/}
					{/*		</a>*/}
					{/*		<a href="./post_apply.html">*/}
					{/*			<div className="row cmb-10">*/}
					{/*				<div className="col-12 col-md-8 cmb-10">*/}
					{/*					<p className="fontSize-14 font-R00 color-greyish-two">*/}
					{/*						2023-10-06 김진성*/}
					{/*					</p>*/}
					{/*					<p className="fontSize-16 font-M00">test_list_02</p>*/}
					{/*					<p className="fontSize-14 font-R00 color-greyish-two">*/}
					{/*						메뉴톡 KPGA 오픈*/}
					{/*					</p>*/}
					{/*				</div>*/}
					{/*				<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">*/}
					{/*					<p className="fontSize-20 font-M00 color-greyish-two">*/}
					{/*						경기당{' '}*/}
					{/*						<span className="fontSize-20 font-SB00 color-warm-pink">*/}
					{/*							900,000*/}
					{/*						</span>*/}
					{/*					</p>*/}
					{/*				</div>*/}

					{/*				<div className="w-100 border-bottom"></div>*/}
					{/*			</div>*/}
					{/*		</a>*/}
					{/*	</div>*/}
					{/*</div>*/}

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

const MyInfo = ({ PROFILE_BUCKET, user, ...props }) => {
	const currentYear = new Date().getFullYear()

	const infoColumns = (userType) => {
		switch (userType) {
			case 'tourPro':
				return (
					<React.Fragment>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">메인스폰서</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_pro?.main_sponsor}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">에이전시</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_pro?.agency_name}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">TOP10</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_pro?.incentive_1}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">CUT통과</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_pro?.incentive_21}
							</p>
						</div>
					</React.Fragment>
				)
			case 'tourCaddie':
				return (
					<React.Fragment>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">경력</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{currentYear - user?.user_tour_caddie?.employment_year + 1 || 0}{' '}
								년차
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">소속</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_caddie?.club}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">TOP10</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_caddie?.preferred_incentive_1}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">CUT통과</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_tour_caddie?.preferred_incentive_2}
							</p>
						</div>
					</React.Fragment>
				)
			case 'houseCaddie':
				return (
					<React.Fragment>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">소속</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_house_caddie?.club}
							</p>
						</div>
					</React.Fragment>
				)
			case 'agency':
				return (
					<React.Fragment>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">법인명</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_agency?.corporate_name}
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">현재 소속 프로</p>
							<p className="neoM00_16_greyish-brown ms-4">
								{user?.user_agency?.players?.length}명
							</p>
						</div>
						<div className="d-flex align-items-start cmb-15">
							<p className="neoL00_16_greyish-two">계약 취소 요청</p>
							<p className="neoM00_16_greyish-brown ms-4">-건</p>
						</div>
					</React.Fragment>
				)
			default:
				return
		}
	}

	const contractInfo = (userTypes) => {
		const titles = {
			tourPro: '계약된 캐디 정보',
			tourCaddie: '계약된 프로 정보',
			houseCaddie: '계약된 프로 정보',
			agency: '등록된 선수 계약 정보',
		}
		return (
			<Accordion id="accordion_contractedcaddie" defaultActiveKey={'0'}>
				<Accordion.Item eventKey="0" className="mb-3">
					<Accordion.Header id="head_accordion_contractedcaddie_1">
						{titles[userTypes]}
					</Accordion.Header>

					<Accordion.Body id="collapse_contractedcaddie_1" className="border-0">
						{/*계약된 캐디가 없을 시*/}
						<p className="neoM00_16_greyish-brown text-center">계약 정보가 없습니다.</p>
						{/*계약된 캐디가 있을 시*/}
						{/*<div className="row">*/}
						{/*    <div className="col-12 col-md-auto cmb-10" onClick="modalOpen(this,'mycaddie')">*/}
						{/*        <div className="pfBox_imageOuter">*/}
						{/*            <div className="pfBox_imageCircle">*/}
						{/*                <img src="/images/noImg.png" alt="pfImage">*/}
						{/*            </div>*/}
						{/*        </div>*/}
						{/*    </div>*/}
						{/*    <div className="col-12 col-md cmb-10">*/}
						{/*        <p className="neoM00_20_greyish-brown mb-4" onClick="modalOpen(this,'mycaddie')">김프로<span className="neoL00_16_greyish-two"> / 12345678</span> ~ 김캐디<span className="neoL00_16_greyish-two"> / 6년</span></p>*/}
						{/*        <div className="d-flex align-items-start cmb-15">*/}
						{/*            <p className="neoL00_16_greyish-two">*/}
						{/*                지급예정 임금*/}
						{/*            </p>*/}
						{/*            <a href="javascript::void(0)" className="neoM00_16_greyish-brown color-camel text-decoration-underline ms-4">123,123,123 원 (매달 31일)</a>*/}
						{/*        </div>*/}
						{/*        <div className="d-flex align-items-start">*/}
						{/*            <p className="neoL00_16_greyish-two text-nowrap">*/}
						{/*                계약정보*/}
						{/*            </p>*/}
						{/*            <p className="neoM00_16_greyish-brown ms-4">*/}
						{/*                제 21회 KPGA 윈터 다이아몬드컵 외 2<br>*/}
						{/*                2020.12.22~2020.12.25*/}
						{/*            </p>*/}
						{/*        </div>*/}
						{/*    </div>*/}
						{/*</div>*/}
					</Accordion.Body>
				</Accordion.Item>
			</Accordion>
		)
	}

	return (
		<div className="card h-100">
			<div className="card-body">
				<div className="row">
					<div className="col-auto cmb-30">
						<div className="pfBox_imageOuter">
							<div className="pfBox_imageSquare mb-3">
								<img
									src={
										!!user?.profile_type
											? PROFILE_BUCKET + user?.id + '.' + user?.profile_type
											: `/images/noImg.png`
									}
									alt="pfImage"
								/>
							</div>
						</div>
						<Link to="/mypages/info">
							<button className="btn btn-sm btn-light w-100 border neoR00_14_greyish-brown-two">
								내정보 수정
							</button>
						</Link>
					</div>

					{/*에이전시 일 경우*/}
					<div className="col cmb-30">
						<p className="neoM00_20_greyish-brown mb-4">{user?.name}</p>

						{infoColumns(user?.user_type)}
					</div>
				</div>

				<div className="w-100 border-bottom cmb-30" />

				{contractInfo(user?.user_type)}
			</div>
		</div>
	)
}
