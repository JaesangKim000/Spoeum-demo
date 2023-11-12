import { useForm } from 'react-hook-form'
import { changeStyleColor } from '../../utils'

export const RegisterTourProView = ({ API_ENDPOINT, CDN_ENDPOINT, ...props }) => {
	const {
		register,
		watch,
		getValues,
		setValue,
		setError,
		handleSubmit,
		formState: { isSubmitting, isSubmitted, errors },
	} = useForm({ mode: 'onBlur' })

	const onSubmit = async (data) => {
		// input format
		// {
		// 	"name": "string",
		// 	"firstName": "string",
		// 	"lastName": "string",
		// 	"email": "string",
		// 	"password": "string",
		// 	"phone": "string",
		// 	"notification": true,
		// 	"userType": "tourPro",
		// 	"tourType": "KPGA",
		// 	"fullMembershipNumber": "string",
		// 	"mainSponsor": "string",
		// 	"agency": "string",
		// 	"businessLicense": {}
		// }
		console.log(data)

		const basicInfo = JSON.parse(localStorage.getItem('basicInfo'))
		const input = { userType: 'tourPro', ...basicInfo }

		// TODO: create player
		await fetch(`${API_ENDPOINT}/users/player`, {
			method: 'POST',
			headers: {
				contentType: 'application/json',
			},
			body: JSON.stringify(input),
		})
			.then((response) => {})
			.catch((errors) => {})
	}

	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap rg002_bgWrap">
					<form
						className="needs-validation"
						id="register002"
						noValidate
						onSubmit={handleSubmit(onSubmit)}>
						<div
							className="container register002 registerPro002"
							id="rgPro002Container"
							style={{ display: 'block' }}>
							<p className="form_topTitle">회원가입</p>
							<div className="card">
								<div className="card-body">
									<p className="rgPro002_title">*투어 선택</p>
									<div className="row rgProCheckTourBox">
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="rgPro002_radio"
												id="rgPro002_radio1"
												value="KPGA"
												autoComplete="off"
												required
												{...register('tourType', {
													required: true,
												})}
											/>
											<label
												className="rgPro002_radio"
												htmlFor="rgPro002_radio1"
												data-bs-toggle="modal"
												data-bs-target="#checkUserNumberModal"
												style={{
													borderColor:
														getValues('tourType') === 'KPGA'
															? 'var(--spruce)'
															: 'var(--white-four)',
												}}>
												<img
													src={`${CDN_ENDPOINT}/static/images/register-pro-002-kpgalogo.png`}
													alt="KPGA"
												/>
											</label>
										</div>
										<div className="col">
											<input
												type="radio"
												className="btn-check"
												name="rgPro002_radio"
												id="rgPro002_radio2"
												value="KLPGA"
												autoComplete="off"
												required
												{...register('tourType', {
													required: true,
												})}
											/>
											<label
												className="rgPro002_radio"
												htmlFor="rgPro002_radio2"
												data-bs-toggle="modal"
												data-bs-target="#checkUserNumberModal"
												style={{
													borderColor:
														getValues('tourType') === 'KLPGA'
															? 'var(--spruce)'
															: 'var(--white-four)',
												}}>
												<img
													src={`${CDN_ENDPOINT}/static/images/register-pro-002-klpgalogo.png`}
													alt="KLPGA"
												/>
											</label>
										</div>
									</div>
									<p className="rgPro002_title">*정회원 번호</p>
									<input
										type="text"
										className="form-control underbarInput mb-4"
										id="rgPro002_userNumber"
										name="userNumber"
										placeholder="투어를 선택하면 자동 입력됩니다."
										readOnly
										required
										{...register('userNumber', { required: true })}
									/>

									<div className="row mb-4">
										<div className="col-12 col-md-6">
											<p>메인스폰서</p>
											<select
												className="form-select underbarSelect"
												id="rgPro002_mainSponsor"
												name="mainSponsor"
												{...register('mainSponsor', {
													onChange:
														changeStyleColor('var(--greyish-brown)'),
												})}>
												<option value="0" selected="" disabled="">
													선택해 주세요.
												</option>
												<option
													value="골든블루"
													className="text-greyish-brown">
													골든블루
												</option>
												<option value="교촌" className="text-greyish-brown">
													교촌
												</option>
												<option
													value="나이키"
													className="text-greyish-brown">
													나이키
												</option>
												<option
													value="넥시스"
													className="text-greyish-brown">
													넥시스
												</option>
												<option
													value="노그노플렉스"
													className="text-greyish-brown">
													노그노플렉스
												</option>
												<option
													value="대방건설"
													className="text-greyish-brown">
													대방건설
												</option>
												<option
													value="대열보일러"
													className="text-greyish-brown">
													대열보일러
												</option>
												<option
													value="대우산업개발"
													className="text-greyish-brown">
													대우산업개발
												</option>
												<option
													value="도휘에드가"
													className="text-greyish-brown">
													도휘에드가
												</option>
												<option
													value="동부건설"
													className="text-greyish-brown">
													동부건설
												</option>
												<option value="롯데" className="text-greyish-brown">
													롯데
												</option>
												<option
													value="메디힐"
													className="text-greyish-brown">
													메디힐
												</option>
												<option
													value="문영그룹"
													className="text-greyish-brown">
													문영그룹
												</option>
												<option
													value="미래에셋"
													className="text-greyish-brown">
													미래에셋
												</option>
												<option
													value="미코-엠씨스퀘어"
													className="text-greyish-brown">
													미코-엠씨스퀘어
												</option>
												<option
													value="범한퓨어셀"
													className="text-greyish-brown">
													범한퓨어셀
												</option>
												<option
													value="삼일제약"
													className="text-greyish-brown">
													삼일제약
												</option>
												<option
													value="요진건설"
													className="text-greyish-brown">
													요진건설
												</option>
												<option
													value="우리금융그룹"
													className="text-greyish-brown">
													우리금융그룹
												</option>
												<option
													value="일화 맥콜"
													className="text-greyish-brown">
													일화 맥콜
												</option>
												<option
													value="참좋은여행"
													className="text-greyish-brown">
													참좋은여행
												</option>
												<option
													value="카카오 VX"
													className="text-greyish-brown">
													카카오 VX
												</option>
												<option
													value="코리아 드라이브"
													className="text-greyish-brown">
													코리아 드라이브
												</option>
												<option
													value="큐캐피탈 파트너스"
													className="text-greyish-brown">
													큐캐피탈 파트너스
												</option>
												<option
													value="팀 볼빅"
													className="text-greyish-brown">
													팀 볼빅
												</option>
												<option
													value="한화큐셀"
													className="text-greyish-brown">
													한화큐셀
												</option>
												<option
													value="휴온스"
													className="text-greyish-brown">
													휴온스
												</option>
												<option
													value="BC카드"
													className="text-greyish-brown">
													BC카드
												</option>
												<option value="BNK" className="text-greyish-brown">
													BNK
												</option>
												<option
													value="CJ 오쇼핑"
													className="text-greyish-brown">
													CJ 오쇼핑
												</option>
												<option
													value="DB손해보험"
													className="text-greyish-brown">
													DB손해보험
												</option>
												<option
													value="DS이엘씨"
													className="text-greyish-brown">
													DS이엘씨
												</option>
												<option
													value="KB금융그룹"
													className="text-greyish-brown">
													KB금융그룹
												</option>
												<option
													value="MG새마을금고"
													className="text-greyish-brown">
													MG새마을금고
												</option>
												<option
													value="NH투자증권"
													className="text-greyish-brown">
													NH투자증권
												</option>
												<option
													value="SBI저축은행"
													className="text-greyish-brown">
													SBI저축은행
												</option>
												<option
													value="SK네트웍스"
													className="text-greyish-brown">
													SK네트웍스
												</option>
												<option
													value="유영제약"
													className="text-greyish-brown">
													유영제약
												</option>
												<option
													value="샴발라골프앤리조트"
													className="text-greyish-brown">
													샴발라골프앤리조트
												</option>
												<option
													value="봄소와"
													className="text-greyish-brown">
													봄소와
												</option>
												<option
													value="박승철헤어스튜디오"
													className="text-greyish-brown">
													박승철헤어스튜디오
												</option>
												<option
													value="골프존"
													className="text-greyish-brown">
													골프존
												</option>
												<option value="다누" className="text-greyish-brown">
													다누
												</option>
												<option value="없음" className="text-greyish-brown">
													없음
												</option>
												<option
													value="노랑통닭"
													className="text-greyish-brown">
													노랑통닭
												</option>
												<option
													value="금강주택"
													className="text-greyish-brown">
													금강주택
												</option>
												<option
													value="무궁화신탁"
													className="text-greyish-brown">
													무궁화신탁
												</option>
												<option
													value="대보건설"
													className="text-greyish-brown">
													대보건설
												</option>
												<option value="BHC" className="text-greyish-brown">
													BHC
												</option>
												<option
													value="WEMADE"
													className="text-greyish-brown">
													WEMADE
												</option>
												<option
													value="한국토지신탁"
													className="text-greyish-brown">
													한국토지신탁
												</option>
												<option
													value="웹캐시"
													className="text-greyish-brown">
													웹캐시
												</option>
											</select>
										</div>
										<div className="col-12 col-md-6">
											<p>에이전시</p>
											<select
												className="form-select underbarSelect"
												id="rgPro002_agency"
												name="agency"
												{...register('agency')}
												onChange={changeStyleColor('var(--greyish-brown)')}>
												<option value="0" selected="" disabled="">
													선택해 주세요.
												</option>
												<option
													value="스포츠인텔리전스그룹"
													className="text-greyish-brown">
													스포츠인텔리전스그룹
												</option>
												<option
													value="갤럭시아 SM"
													className="text-greyish-brown">
													갤럭시아 SM
												</option>
												<option
													value="스포티즌"
													className="text-greyish-brown">
													스포티즌
												</option>
												<option
													value="크라우닝"
													className="text-greyish-brown">
													크라우닝
												</option>
												<option
													value="세마스포츠"
													className="text-greyish-brown">
													세마스포츠
												</option>
												<option
													value="브라보앤뉴"
													className="text-greyish-brown">
													브라보앤뉴
												</option>
												<option value="없음" className="text-greyish-brown">
													없음
												</option>
											</select>
										</div>
									</div>
									<div className="rgPro002_title d-flex align-items-center">
										사업자 등록증
										<button
											type="button"
											className="btn btn-light rgPro002_addCBPR"
											id="rgPro002_addCBPR"
											data-bs-toggle="modal"
											data-bs-target="#addSBPRModal">
											등록하기
										</button>
										<input
											type="hidden"
											name="rgPro002_file_SBPR"
											{...register('fileSBPR')}
										/>
									</div>
									<input
										type="text"
										className="form-control underbarInput w-100 mb-5"
										id="rgPro002_ceoName"
										name="ceoName"
										{...register('ceoName')}
										placeholder="대표자 이름을 입력해 주세요."
									/>
									<div className="col-12">
										<button
											type="button"
											className="btn btn-dark registerNextButton"
											id="rgPro002_nextButton">
											다음 단계로
										</button>
									</div>
								</div>
							</div>
						</div>

						{/*<div*/}
						{/*	className="container register002 registerPro003"*/}
						{/*	id="rgPro003Container"*/}
						{/*	style={{ display: 'none' }}>*/}
						{/*	<p className="form_topTitle">회원가입</p>*/}
						{/*	<div className="card">*/}
						{/*		<div className="card-body">*/}
						{/*			<p className="rgPro003_topInfoText">*/}
						{/*				※ 매칭 서비스 이용에 필요한 부가 정보입니다.*/}
						{/*				<br />*/}
						{/*				바로 회원가입 버튼을 누르시면 생략 가능하며, 서비스 이용 때*/}
						{/*				다시 입력할 수 있습니다.*/}
						{/*			</p>*/}
						{/*			<p className="rgPro003_title">*/}
						{/*				임금 세금포함 여부*/}
						{/*				<span className="rgPro003_titleInfoText">*/}
						{/*					원천징수 3.3%*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioTax"*/}
						{/*						id="rgPro003_radioTax1"*/}
						{/*						autoComplete="off"*/}
						{/*						value="세전"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioTax1">*/}
						{/*						세전*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioTax"*/}
						{/*						id="rgPro003_radioTax2"*/}
						{/*						autoComplete="off"*/}
						{/*						value="세후"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioTax2">*/}
						{/*						세후*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_title">임금 지급 방식</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioPayment"*/}
						{/*						id="rgPro003_radioPayment1"*/}
						{/*						autoComplete="off"*/}
						{/*						value="주급"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioPayment1">*/}
						{/*						주급*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioPayment"*/}
						{/*						id="rgPro003_radioPayment2"*/}
						{/*						autoComplete="off"*/}
						{/*						value="연봉"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioPayment2">*/}
						{/*						연봉*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioPayment"*/}
						{/*						id="rgPro003_radioPayment3"*/}
						{/*						autoComplete="off"*/}
						{/*						value="경기당"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioPayment3">*/}
						{/*						경기당*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<div className="row justify-content-end cmb-30">*/}
						{/*				<div className="col"></div>*/}
						{/*				<div className="col"></div>*/}
						{/*				<div*/}
						{/*					className="col-12 col-md text-end mt-2"*/}
						{/*					id="rgPro003_paymentGameBox">*/}
						{/*					<div className="underbarInput">*/}
						{/*						<div className="row">*/}
						{/*							<div className="col pe-0">*/}
						{/*								<input*/}
						{/*									type="text"*/}
						{/*									name="paymentGame"*/}
						{/*									id="rgPro003_paymentGame"*/}
						{/*									className="rgPro003_noBorderInput text-end"*/}
						{/*									placeholder="경기수를 입력하세요."*/}
						{/*									onKeyUp="getNumber(this)"*/}
						{/*								/>*/}
						{/*							</div>*/}
						{/*							<div className="col-auto ps-0">경기</div>*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_title">투어 캐디 임금 (주급)</p>*/}
						{/*			<div className="underbarInput d-flex justify-content-end align-items-center cmb-30">*/}
						{/*				<input*/}
						{/*					type="text"*/}
						{/*					className="rgPro003_noBorderInput"*/}
						{/*					id="rgPro003_paymentWeekly"*/}
						{/*					name="paymentWeekly"*/}
						{/*					placeholder="지급 가능 액수를 입력해 주세요."*/}
						{/*					onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"*/}
						{/*					required=""*/}
						{/*				/>*/}
						{/*				<div className="rgPro003_inputInnerText">원</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_title">*/}
						{/*				하우스 캐디 임금*/}
						{/*				<span className="rgPro003_titleInfoText">*/}
						{/*					※ 하우스 캐디의 임금은 모든 선수에게 동일한 금액으로*/}
						{/*					고정됩니다.*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col-12 col-md-6 cmb-30">*/}
						{/*					<div className="row align-items-center">*/}
						{/*						<div className="col-auto">*/}
						{/*							<label*/}
						{/*								htmlFor="rgP003_paymentDaily"*/}
						{/*								className="rgPro003_labelBox">*/}
						{/*								<div className="d-flex justify-content-between">*/}
						{/*									<div className="rgPro003_label">일</div>*/}
						{/*									<div className="rgPro003_label">급</div>*/}
						{/*								</div>*/}
						{/*							</label>*/}
						{/*						</div>*/}
						{/*						<div className="col">*/}
						{/*							<div className="underbarInput w-100">*/}
						{/*								<div className="d-flex justify-content-end align-items-center">*/}
						{/*									<div className="text-danger rgPro003_inputInnerText">*/}
						{/*										(고정)*/}
						{/*									</div>*/}
						{/*									<input*/}
						{/*										type="text"*/}
						{/*										name="paymentDaily"*/}
						{/*										id="rgPro003_paymentDaily"*/}
						{/*										className="rgPro003_noBorderInput"*/}
						{/*										onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"*/}
						{/*										value="300,000"*/}
						{/*										readOnly=""*/}
						{/*									/>*/}
						{/*									<div className="rgPro003_inputInnerText">*/}
						{/*										원*/}
						{/*									</div>*/}
						{/*								</div>*/}
						{/*							</div>*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}
						{/*				<div className="col-12 col-md-6 cmb-30">*/}
						{/*					<div className="row align-items-center">*/}
						{/*						<div className="col-auto">*/}
						{/*							<label*/}
						{/*								htmlFor="rgP003_paymentTraining"*/}
						{/*								className="rgPro003_labelBox">*/}
						{/*								<div className="d-flex justify-content-between">*/}
						{/*									<div className="rgPro003_label">공</div>*/}
						{/*									<div className="rgPro003_label">식</div>*/}
						{/*									<div className="rgPro003_label">연</div>*/}
						{/*									<div className="rgPro003_label">습</div>*/}
						{/*								</div>*/}
						{/*							</label>*/}
						{/*						</div>*/}
						{/*						<div className="col">*/}
						{/*							<div className="underbarInput w-100">*/}
						{/*								<div className="d-flex justify-content-end align-items-center">*/}
						{/*									<div className="text-danger rgPro003_inputInnerText">*/}
						{/*										(고정)*/}
						{/*									</div>*/}
						{/*									<input*/}
						{/*										type="text"*/}
						{/*										name="paymentTraining"*/}
						{/*										id="rgPro003_paymentTraining"*/}
						{/*										className="rgPro003_noBorderInput"*/}
						{/*										onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"*/}
						{/*										value="200,000"*/}
						{/*										readOnly=""*/}
						{/*									/>*/}
						{/*									<div className="rgPro003_inputInnerText">*/}
						{/*										원*/}
						{/*									</div>*/}
						{/*								</div>*/}
						{/*							</div>*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_title">*/}
						{/*				인센티브 세금포함 여부*/}
						{/*				<span className="rgPro003_titleInfoText">*/}
						{/*					원천징수 3.3% , 협회별 특별회비 ( KLPGA : 6%, KPGA :*/}
						{/*					6.7%)*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioTax2"*/}
						{/*						id="rgPro003_radioTax2_1"*/}
						{/*						autoComplete="off"*/}
						{/*						value="세전"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioTax2_1">*/}
						{/*						세전*/}
						{/*						<p>(상금 표시액)</p>*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						name="radioTax2"*/}
						{/*						id="rgPro003_radioTax2_2"*/}
						{/*						autoComplete="off"*/}
						{/*						value="세후"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_radioTax2_2">*/}
						{/*						세후*/}
						{/*						<p>(실 수령액)</p>*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_title">인센티브</p>*/}
						{/*			<div className="row" id="incenBox">*/}
						{/*				<div className="col-12 cmb-10">*/}
						{/*					<div className="row flex-nowrap align-items-center">*/}
						{/*						<div className="col-1 fontSize-16 font-SB00 text-end incenNum">*/}
						{/*							1*/}
						{/*						</div>*/}
						{/*						<div className="col fontSize-16 font-SB00 text-end">*/}
						{/*							<input*/}
						{/*								type="hidden"*/}
						{/*								name="incentiveType_[]"*/}
						{/*								value="우승"*/}
						{/*							/>*/}
						{/*							우승*/}
						{/*						</div>*/}
						{/*						<div className="col-md-4 col-3 d-flex">*/}
						{/*							<div className="incentiveItemInput underbarInput">*/}
						{/*								<input*/}
						{/*									type="text"*/}
						{/*									maxLength="2"*/}
						{/*									name="incentive_[]"*/}
						{/*									id="incen_win"*/}
						{/*									className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"*/}
						{/*									placeholder="0"*/}
						{/*									onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"*/}
						{/*									required=""*/}
						{/*								/>*/}
						{/*								%*/}
						{/*							</div>*/}
						{/*						</div>*/}

						{/*						<div className="col-auto ps-0">*/}
						{/*							<button*/}
						{/*								type="button"*/}
						{/*								className="btn btn-danger mb-2 onlyPc"*/}
						{/*								style={{ visibility: 'hidden' }}>*/}
						{/*								삭제*/}
						{/*							</button>*/}
						{/*							<button*/}
						{/*								type="button"*/}
						{/*								className="btn btn-danger mb-2 onlyMobile"*/}
						{/*								style={{*/}
						{/*									padding: '0.4rem',*/}
						{/*									lineHeight: '0.8',*/}
						{/*									visibility: 'hidden',*/}
						{/*								}}>*/}
						{/*								X*/}
						{/*							</button>*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}

						{/*				<div className="col-12 cmb-10" id="incencutBox">*/}
						{/*					<div className="row flex-nowrap align-items-center">*/}
						{/*						<div className="col-1 fontSize-16 font-SB00 text-end incenNum">*/}
						{/*							2*/}
						{/*						</div>*/}
						{/*						<div className="col fontSize-16 font-SB00 text-end">*/}
						{/*							<input*/}
						{/*								type="hidden"*/}
						{/*								name="incentiveType_[]"*/}
						{/*								value="CUT 통과"*/}
						{/*							/>*/}
						{/*							CUT통과*/}
						{/*						</div>*/}
						{/*						<div className="col-md-4 col-3 d-flex">*/}
						{/*							<div className="incentiveItemInput underbarInput">*/}
						{/*								<input*/}
						{/*									type="text"*/}
						{/*									maxLength="2"*/}
						{/*									name="incentive_[]"*/}
						{/*									id="incen_cut"*/}
						{/*									className="rgPro003_noBorderInput rgPro003_incentiveInput p-right"*/}
						{/*									placeholder="0"*/}
						{/*									onKeyUp="getNumber(this); input_validation(this, `closest('.underbarInput')`);"*/}
						{/*									required=""*/}
						{/*								/>*/}
						{/*								%*/}
						{/*							</div>*/}
						{/*						</div>*/}
						{/*						<div className="col-auto ps-0">*/}
						{/*							<button*/}
						{/*								type="button"*/}
						{/*								className="btn btn-danger mb-2 onlyPc"*/}
						{/*								style={{ visibility: 'hidden' }}>*/}
						{/*								삭제*/}
						{/*							</button>*/}
						{/*							<button*/}
						{/*								type="button"*/}
						{/*								className="btn btn-danger mb-2 onlyMobile"*/}
						{/*								style={{*/}
						{/*									padding: '0.4rem',*/}
						{/*									lineHeight: '0.8',*/}
						{/*									visibility: 'hidden',*/}
						{/*								}}>*/}
						{/*								X*/}
						{/*							</button>*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<button*/}
						{/*				type="button"*/}
						{/*				className="btn btn-light rgPro003_addIncentive"*/}
						{/*				onClick="incenPlus()">*/}
						{/*				+ 추가하기*/}
						{/*			</button>*/}

						{/*			<p className="rgPro003_title">업무 외 비용</p>*/}
						{/*			<div className="row align-items-center cmb-10">*/}
						{/*				<div className="col-auto rgPro003_label text-end">*/}
						{/*					제주대회 출전 시*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<div className="d-flex justify-content-end">*/}
						{/*						<div*/}
						{/*							className="col justify-content-end regUnderbarInput"*/}
						{/*							id="hopePriceText">*/}
						{/*							<input*/}
						{/*								type="text"*/}
						{/*								className="border-0 no-focus text-end"*/}
						{/*								id="hopePrice"*/}
						{/*								name="hopePrice"*/}
						{/*								placeholder="희망 금액을 입력해 주세요."*/}
						{/*								onKeyUp="getNumber(this); input_validation(this, `closest('.regUnderbarInput')`);"*/}
						{/*							/>*/}
						{/*							원*/}
						{/*						</div>*/}
						{/*					</div>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<div className="row cmb-30">*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						name="takeCap"*/}
						{/*						id="rgTour_takeCap_1"*/}
						{/*						autoComplete="off"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow"*/}
						{/*						htmlFor="rgTour_takeCap_1">*/}
						{/*						지원*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						name="takeCap"*/}
						{/*						id="rgTour_takeCap_2"*/}
						{/*						autoComplete="off"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow"*/}
						{/*						htmlFor="rgTour_takeCap_2">*/}
						{/*						미지원*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="rgPro003_label cmb-10">*/}
						{/*				해외 출전 시*/}
						{/*				<span className="form_titleInfo">복수선택가능</span>*/}
						{/*			</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="checkbox"*/}
						{/*						className="btn-check rgPro003_checkbox"*/}
						{/*						id="rgPro003_airfare"*/}
						{/*						name="airfare"*/}
						{/*						autoComplete="off"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_checkboxLabel"*/}
						{/*						htmlFor="rgPro003_airfare">*/}
						{/*						항공료*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="checkbox"*/}
						{/*						className="btn-check rgPro003_checkbox"*/}
						{/*						id="rgPro003_roomCharge"*/}
						{/*						name="roomCharge"*/}
						{/*						autoComplete="off"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_checkboxLabel"*/}
						{/*						htmlFor="rgPro003_roomCharge">*/}
						{/*						숙박비*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="form_title cmb-10">*/}
						{/*				미팅 희망 시간*/}
						{/*				<span className="rgPro003_titleInfoText">*/}
						{/*					티타임 전 기준*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<div className="row">*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						id="rgPro003_meetingTime_30"*/}
						{/*						name="meetingTime"*/}
						{/*						autoComplete="off"*/}
						{/*						value="30"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_meetingTime_30">*/}
						{/*						30분*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						id="rgPro003_meetingTime_60"*/}
						{/*						name="meetingTime"*/}
						{/*						autoComplete="off"*/}
						{/*						value="60"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_meetingTime_60">*/}
						{/*						60분*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col cmb-30">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check rgPro003_radio"*/}
						{/*						id="rgPro003_meetingTime_90"*/}
						{/*						name="meetingTime"*/}
						{/*						autoComplete="off"*/}
						{/*						value="90"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light rgPro003_radioLabel"*/}
						{/*						htmlFor="rgPro003_meetingTime_90">*/}
						{/*						90분*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="form_title cmb-10">미팅 희망 장소</p>*/}
						{/*			<div className="row align-items-stretch cmb-30">*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						id="rgTour_clubHouse"*/}
						{/*						name="meetingPlace"*/}
						{/*						autoComplete="off"*/}
						{/*						value="클럽하우스"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow h-100"*/}
						{/*						htmlFor="rgTour_clubHouse">*/}
						{/*						<div*/}
						{/*							className="d-flex justify-content-center align-items-center h-100"*/}
						{/*							style={{ wordBreak: 'keep-all' }}>*/}
						{/*							클럽 하우스*/}
						{/*						</div>*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						id="rgTour_practiceGreen"*/}
						{/*						name="meetingPlace"*/}
						{/*						autoComplete="off"*/}
						{/*						value="연습그린"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow h-100"*/}
						{/*						htmlFor="rgTour_practiceGreen">*/}
						{/*						<div*/}
						{/*							className="d-flex justify-content-center align-items-center h-100"*/}
						{/*							style={{ wordBreak: 'keep-all' }}>*/}
						{/*							연습그린*/}
						{/*						</div>*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check text-end"*/}
						{/*						id="rgTour_golfDrivingRange"*/}
						{/*						name="meetingPlace"*/}
						{/*						autoComplete="off"*/}
						{/*						value="골프연습장"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow h-100"*/}
						{/*						htmlFor="rgTour_golfDrivingRange">*/}
						{/*						<div*/}
						{/*							className="d-flex justify-content-center align-items-center h-100"*/}
						{/*							style={{ wordBreak: 'keep-all' }}>*/}
						{/*							골프 연습장*/}
						{/*						</div>*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="form_title cmb-10">입회년도</p>*/}
						{/*			<input*/}
						{/*				type="text"*/}
						{/*				name="joinDate"*/}
						{/*				id="rgPro003_addYear"*/}
						{/*				className="underbarInput w-100 cmb-30 pe-none"*/}
						{/*				readonly=""*/}
						{/*			/>*/}
						{/*			<p className="form_title cmb-10">*/}
						{/*				선수 스폰서 모자 착용 가능 여부*/}
						{/*			</p>*/}
						{/*			<div className="row cmb-30">*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						name="wearStatus"*/}
						{/*						id="rgTour_wearing"*/}
						{/*						autoComplete="off"*/}
						{/*						value="착용"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow"*/}
						{/*						htmlFor="rgTour_wearing">*/}
						{/*						착용*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*				<div className="col">*/}
						{/*					<input*/}
						{/*						type="radio"*/}
						{/*						className="btn-check"*/}
						{/*						name="wearStatus"*/}
						{/*						id="rgTour_notWorn"*/}
						{/*						autoComplete="off"*/}
						{/*						value="미착용"*/}
						{/*					/>*/}
						{/*					<label*/}
						{/*						className="btn btn-light btn-whiteShadow"*/}
						{/*						htmlFor="rgTour_notWorn">*/}
						{/*						미착용*/}
						{/*					</label>*/}
						{/*				</div>*/}
						{/*			</div>*/}
						{/*			<p className="form_title cmb-10">*/}
						{/*				경력*/}
						{/*				<br />*/}
						{/*				<span className="rgPro003_titleInfoText ms-0">*/}
						{/*					※ 경력은 가입 정보에 기반하여 자동 입력됩니다. 이상이*/}
						{/*					있을 경우, 관리자에게 문의해주세요.*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<button*/}
						{/*				className="btn btn-light btn-white cmb-30"*/}
						{/*				id="rgPro003_checkProfile"*/}
						{/*				type="button"*/}
						{/*				data-bs-toggle="modal"*/}
						{/*				data-bs-target="#checkCareerModal">*/}
						{/*				경력 확인*/}
						{/*			</button>*/}
						{/*			<p className="form_title cmb-10">*/}
						{/*				현재 계약 정보*/}
						{/*				<br />*/}
						{/*				<span className="rgPro003_titleInfoText ms-0">*/}
						{/*					현재 계약 중인 내용이 있다면 종료일을 입력해주세요. 계약*/}
						{/*					종료 후 매칭 대상이 됩니다.*/}
						{/*				</span>*/}
						{/*			</p>*/}
						{/*			<input type="date" name="endDate" id="rgPro003_endDate" />*/}

						{/*			<button*/}
						{/*				type="submit"*/}
						{/*				className="btn btn-dark registerNextButton">*/}
						{/*				회원가입*/}
						{/*			</button>*/}
						{/*		</div>*/}
						{/*	</div>*/}
						{/*</div>*/}
					</form>
				</div>
			</div>

			<ModalCheckUserNumber API_ENDPOINT={API_ENDPOINT} setUserNumber={setValue} />

			<ModalAddSBPR API_ENDPOINT={API_ENDPOINT} setSBPR={setValue} />
		</div>
	)
}

const ModalCheckUserNumber = ({ API_ENDPOINT, setUserNumber, ...props }) => {
	const {
		register,
		watch,
		getValues,
		setValue,
		setError,
		handleSubmit,
		formState: { isSubmitting, isSubmitted, errors },
	} = useForm({ mode: 'onBlur' })

	const onSubmit = (data) => {
		setUserNumber('rgPro002_file_SBPR', data.userNumber)

		// TODO: closeModal
	}

	const checkUserNumber = async () => {
		const userNumber = getValues('userNumber')

		// TODO: check user number api
		await fetch(`${API_ENDPOINT}/users/player/${userNumber}`, { method: 'GET' })
			.then((response) => {
				console.log(response)
				setValue('checkUserNumber', true)
			})
			.catch((errors) => console.log('errors', errors))
	}

	return (
		<div
			id="checkUserNumberModal"
			data-bs-backdrop="static"
			tabIndex={-1}
			aria-labelledby="checkUserNumberModalLabel"
			className="modal fade"
			style={{ display: 'none' }}
			aria-hidden="true">
			<div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
				<div className="modal-content">
					<div className="modal-header border-0">
						<p className="modal-title w-100" id="staticBackdropLabel">
							정회원 번호 확인
						</p>
						<button
							type="button"
							className="btn-close"
							data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>
					<div className="modal-body">
						<form onSubmit={handleSubmit(onSubmit)}>
							<p className="rgPro002_addSBPRLabel">정회원 번호</p>
							<div className="d-flex justify-content-between align-items-center mb-5">
								<input
									id="rgPro002_checkUserNumber"
									type="checkbox"
									className="d-none"
									{...register('checkUserNumber', {
										required: true,
									})}
								/>
								<input
									id="rgPro002_userNumberInput"
									type="text"
									className="form-control underbarInput"
									placeholder="정회원 번호를 입력해 주세요."
									{...register('userNumber', {
										required: true,
									})}
								/>
								<button
									className="btn btn-outline-dark rgPro002_checkUserNumberButton"
									type="button"
									onClick={checkUserNumber}>
									확인
								</button>
							</div>
							<button
								id="rgPro002_doneUserNumberButton"
								type="submit"
								className="btn btn-dark registerNextButton">
								적용하기
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}

const ModalAddSBPR = ({ API_ENDPOINT, setSBPR, ...props }) => {
	const {
		register,
		watch,
		getValues,
		setValue,
		setError,
		handleSubmit,
		formState: { isSubmitting, isSubmitted, errors },
	} = useForm({ mode: 'onBlur' })

	const onSubmit = (data) => {
		setSBPR('fileSBPR', data.userNumber)

		// TODO: closeModal
	}

	return (
		<div
			className="modal fade"
			id="addSBPRModal"
			data-bs-backdrop="static"
			tabIndex={-1}
			aria-labelledby="addSBPRModalLabel"
			aria-hidden="true">
			<div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
				<div className="modal-content">
					<div className="modal-header border-0">
						<p className="modal-title w-100" id="staticBackdropLabel">
							사업자 등록증 등록하기
						</p>
						<button
							type="button"
							className="btn-close"
							data-bs-dismiss="modal"
							aria-label="Close"></button>
					</div>
					<div className="modal-body">
						<form onSubmit={handleSubmit(onSubmit)}>
							<p className="rgPro002_addSBPRLabel">사업자 등록증</p>
							<div className="d-flex justify-content-between align-items-center mb-5">
								<input
									type="file"
									className="form-control d-none"
									id="rgPro002_uploadFileInput"
									{...register('fileSBPR', {
										required: true,
									})}
								/>
								<label
									className="form-label d-flex w-100"
									htmlFor="rgPro002_uploadFileInput">
									<input
										id="rgPro002_uploadTextInput"
										type="text"
										className="form-control underbarInput rgPro002_fileInput"
										placeholder="파일 찾아보기"
										readOnly
									/>
									<button
										type="button"
										className="btn btn-outline-dark rgPro002_uploadButton rgPro002_fileInput">
										업로드
									</button>
								</label>
							</div>
							<p className="rgPro002_doneUploadText">
								<u></u>가 등록되었습니다.
							</p>
							<div className="d-flex justify-content-center">
								<button className="btn btn-danger rgPro002_delButton">삭제</button>
							</div>
							<button
								id="rgPro002_addCBPRButton"
								type="submit"
								className="btn btn-dark registerNextButton">
								등록하기
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	)
}
