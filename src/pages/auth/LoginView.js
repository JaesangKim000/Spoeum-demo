import Link from 'next/link'

export const LoginView = ({ cdnEndpoint, ...props }) => {
	return (
		<div className="wrap login_page">
			<div className="content_area">
				<div className="bgWrap">
					<div className="container">
						<div className="loginLogoBox">
							<img
								src={`${cdnEndpoint}/static/images/splash_001_logo.png`}
								alt="SPOEUM"
							/>
						</div>
						<form action="common/auth/loginCheck.php" method="POST">
							<input type="hidden" name="myToken" id="myToken" />
							<div className="row justify-content-center">
								<div className="col-12">
									<label htmlFor="login_id" className="form-label">
										아이디
									</label>
									<input
										type="text"
										className="form-control underbarInput"
										id="login_id"
										name="login_id"
										placeholder="아이디를 입력해 주세요."
									/>
								</div>
								<div className="col-12">
									<label htmlFor="login_password" className="form-label">
										비밀번호
									</label>
									<input
										type="password"
										className="form-control underbarInput"
										id="login_password"
										name="login_password"
										placeholder="비밀번호를 입력해 주세요."
									/>
								</div>
							</div>
							<div className="d-flex justify-content-center">
								{/*<a href="./id_find_001.php" className="findLink"><u>아이디 찾기</u></a>*/}
								<Link href={'/find-id'} as={'/find-id'}>
									<a className="findLink">
										<u>아이디 / 비밀번호 찾기</u>
									</a>
								</Link>
							</div>
							<button className="btn btn-dark loginButton" id="loginBtn">
								스포이음 로그인
							</button>
							<div className="d-flex justify-content-center">
								<Link href={'/register'} as={'/register'}>
									<a className="makeAccountLink">
										<u>계정이 없으신가요?</u>
									</a>
								</Link>
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}
