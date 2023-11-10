import { CDN_ENDPOINT } from '@env'

export const Footer = ({ ...props }) => {
	return (
		<footer className="footer">
			<section className="container">
				<div className="row footerRow1">
					<div className="col-12 col-md-10 order-2 order-md-2 onlyPc">
						<div className="d-flex align-items-center">
							<div className="footerLogoBox">
								<img
									src={`${CDN_ENDPOINT}/static/images/main_001_bottomlogo.png`}
									alt="SPOEUM"
								/>
							</div>
							<div>
								<p>
									경기도 하남시 미사강변동로 72,SB비즈타워 909호 (주)스포이음 |
									대표이사 : 민관홍 | 개인정보보호 책임자 : 민관홍
									(master@spoeum.com)
								</p>
								<p>
									사업자등록번호 : 112-87-01910 | 통신판매업 : 제
									2020-경기하남-1814호 | 유료직업소개사업등록번호 : (국내) 제
									2020-4040228-14-5-0007 호
								</p>
								<p>
									Tel : 031-791-0720 | Fax : 031-8028-0788 | E-Mail :
									master@spoeum.com
								</p>
								<p>Copyright ©Spoeum. 2021 ~ All rights reserved</p>
							</div>
						</div>
					</div>
					<div className="col-12 col-md-6 order-2 order-md-2 onlyMobile">
						<div className="d-flex align-items-center">
							<div className="footerLogoBox">
								<img
									src={`${CDN_ENDPOINT}/static/images/main_001_bottomlogo.png`}
									alt="SPOEUM"
								/>
							</div>
							<div>
								<p className="fontSize-12">
									경기도 하남시 미사강변동로 72,SB비즈타워 909호 (주)스포이음
								</p>
								<p className="fontSize-12">대표이사 : 민관홍</p>
								<p className="fontSize-12">
									개인정보보호 책임자 : 민관홍 (master@spoeum.com)
								</p>
								<p className="fontSize-12">사업자등록번호 : 112-87-01910</p>
								<p className="fontSize-12">통신판매업 : 제 2020-경기하남-1814호</p>
								<p className="fontSize-12">
									유료직업소개사업등록번호 : (국내) 제 2020-4040228-14-5-0007 호
								</p>
								<p className="fontSize-12">Tel : 031-791-0720</p>
								<p className="fontSize-12">Fax : 031-8028-0788</p>
								<p className="fontSize-12">E-Mail : master@spoeum.com</p>
								<p className="fontSize-12">
									Copyright ©Spoeum. 2021 ~ All rights reserved
								</p>
							</div>
						</div>
					</div>
					<div className="col-12 col-md-2 order-1 order-md-2 mb-4">
						<div className="footerIconBox">
							<a target="_blank" href="https://www.instagram.com/spoeum_official/">
								<img
									src={`${CDN_ENDPOINT}/static/images/instagram_icn_1.png`}
									alt="instagram"
									className="footerIconInstagram"
								/>
							</a>
							<a
								target="_blank"
								href="https://www.facebook.com/Spoeum-103402884963555">
								<img
									src={`${CDN_ENDPOINT}/static/images/facebook_icn_1.png`}
									alt="facebook"
									className="footerIconFacebook"
								/>
							</a>
						</div>
					</div>
				</div>
				<div className="row footerRow2">
					<div className="col-auto">
						<button
							type="button"
							className="btn btn-link"
							data-bs-toggle="modal"
							data-bs-target="#termModal">
							<u>이용약관</u>
						</button>
					</div>
					<div className="col-auto">
						<button
							type="button"
							className="btn btn-link"
							data-bs-toggle="modal"
							data-bs-target="#ppModal">
							<u>개인정보처리방침</u>
						</button>
					</div>
				</div>
			</section>
		</footer>
	)
	// @@include('./modal.html')
}
