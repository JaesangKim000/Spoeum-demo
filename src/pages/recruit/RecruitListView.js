import { useState } from 'react'
import { Link } from 'react-router-dom'
import moment from 'moment'

export const RecruitListView = ({ API_ENDPOINT, ...props }) => {
	const [jobPosts, setJobPosts] = useState([])

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="row cmb-20">
							<div className="col-auto col-md-6">
								<div className="col-auto display-5 cmb-10 contract_topTitleText">
									구인공고 전체 목록
								</div>
								<div className="col-auto contract_topSubTitleText">
									0건의 공고가 당신을 찾고 있습니다.
								</div>
							</div>
							<div className="col-12 col-md-6 align-self-end cmb-10">
								<Link
									to={'/recruits/create/contract-type'}
									className="btn btn-spruce fontSize-20 font-L00 w-100 pb-4 pt-4">
									공고 등록 바로가기 &gt;
								</Link>
							</div>
						</div>
						<div className="col-auto cmb-30">
							<select
								className="form-select rounded-pill"
								style={{ width: '7rem', height: '45px' }}
								aria-label="Default select example">
								<option selected="">전체</option>
								<option value="1">단기 대회</option>
								<option value="2">장기 대회</option>
							</select>
						</div>
						{/*[D] 공고가 없는 경우*/}
						<div className="card">
							{jobPosts.length > 0 ? (
								jobPosts.map((post) => (
									<div className="card-body">
										<a href="./post_apply.html">
											<div className="row cmb-10">
												<div className="col-12 col-md-8 cmb-10">
													<p className="fontSize-14 font-R00 color-greyish-two">
														{moment(post.createdAt).format(
															'YYYY - MM- DD',
														)}{' '}
														{post.author}
													</p>
													<p className="fontSize-16 font-M00">
														{post.title}
													</p>
													<p className="fontSize-14 font-R00 color-greyish-two">
														{post.challenge}
													</p>
												</div>
												<div className="col-12 col-md-4 d-flex justify-content-end align-items-center cmb-10 cumbjc">
													<p className="fontSize-20 font-M00 color-greyish-two">
														{post.paymentType}
														<span className="fontSize-20 font-SB00 color-warm-pink">
															{post.contractPay}
														</span>
													</p>
												</div>
												<div className="w-100 border-bottom cmb-10"></div>
											</div>
										</a>
									</div>
								))
							) : (
								<div className="card-body">
									<div>공고가 없습니다.</div>
								</div>
							)}
						</div>
						{/*[D] 공고가 있는 경우*/}
						{/*<div className="card">*/}

						{/*</div>*/}
					</div>
				</div>
			</div>
		</div>
	)
}
