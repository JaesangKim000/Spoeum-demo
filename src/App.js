import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { StateMachineProvider, createStore } from 'little-state-machine'
import { SpoeumLayout } from './layout'
import {
	HomeView,
	TraningProgramView,
	AboutView,
	LoginView,
	FindIdView,
	ResetPasswordView,
	RegisterHomeView,
	RegisterMainView,
	RegisterTourProView,
	RegisterTourCaddieView,
	RegisterHouseCaddieView,
	RegisterAgencyView,
	MyAccountView,
	MyInfoView,
	MyPaymentView,
	MyContractInfoView,
	ScheduleCheckView,
	RequesterDetailView,
	OfferListView,
	OfferDetailView,
	ProposalListView,
	ProposalDetailView,
	ProManagementView,
	OneInQuireListView,
	InterestedHumanResourcesView,
	AgencyManagementView,
	ContractProcessingDetailView,
	ContractProcessingView,
	ContractDetailView,
	TourRecruitInfoFormView,
	RecruitTourSelectView,
	RecruitTypeSelectView,
	RecruitListView,
	MatchingIndexView,
	MatchingHumanResourceDetailView,
	MatchingCompleteView,
	ProposalTourSelectView,
	ProposalTypeSelectView,
	ProposalAnnualTypeSelectView,
	TourProposalInfoFormView,
	AnnualProposalInfoFormView,
	PointChargeView,
	FixPaymentView,
	PaymentFailView,
	PaymentCompletedView,
	RecruitAnnualTypeSelectView,
	AnnualRecruitInfoFormView,
	SponsorshipListView,
	SponsorshipInquiryCreateView,
	SponsorshipInquiryDetailView,
	SponsorshipInquiryUpdateView,
	CompleteNiceView,
	PaymentView,
	OneInquiryDetailView,
	OnboardDefaultView,
	JobPostFirstPageView,
	JobPostSecondPageView,
	CaddyAcademy,
} from './pages'
import JobPostThirdPageView from './pages/jobpost/JobPostThirdPageView'
import JobPostFourthPageView from './pages/jobpost/JobPostFourthPageView'
import { FirstTourproSignup } from './pages/signup/FirstSignup/FirstTourproSignup/FirstTourproSignup'
import { RecruitDetailView } from './pages/recruit/RecruitDetailView'
import { formInitState, RequireAuth, ScrollToTop, useAuthStatus } from './utils'
import { NiceTestView } from './pages/NiceTestView'
import SignupVerificationForm from './pages/signup/SignupVerificationForm'
import CertifyComplete from './pages/signup/CertifyComplete'
import ChooseMemberType from './pages/signup/ChooseMemberType'
import OnboardingNext from './pages/onboarding/OnboardingNext'
import { Home } from './pages/home/Home'
import { SearchTalent } from './pages/searchtalent/SearchTalent'
import Landing from './pages/landing/landingPage/Landing'
import MockCaddie from './pages/offer/MockCaddie'
import OfferDefaultPage from './pages/offer/OfferDefaultPage'
import { OfferSecondPage } from './pages/offer/OfferSecondPage'
import OfferThirdPage from './pages/offer/OfferThirdPage'
import OfferFourthPage from './pages/offer/OfferFourthPage'
import CaddieDisplay from './components/CaddieDisplay/CaddieDisplay'
import { Login } from './pages/auth/Login'
import { SuggestManagementDefaultView } from './pages/suggestmanagement'
import { SuggestManagementDetailView } from './pages/suggestmanagement/SuggestManagementDetailView'
import ReNegotiationView from './pages/suggestmanagement/ReNegotiationView'
import { ContractManagementListView } from './pages/contractmanagement/ContractManagementListView'
import { ContractManagementDetailView } from './pages/contractmanagement'
import { FindCredentials } from './pages/auth/FindCredentials'
import { MyInfo } from './pages/myinfo/MyInfo'
import { BasicInfo } from './pages/myinfo/BasicInfo'
import { NoticeMain } from './pages/board/NoticeMain'
import PostManageDefaultView from './pages/postManage/postManageDefaultView'
import PostManageEdit from './pages/postManage/PostManageEdit'
import PaymentManageDefaultPage from './pages/paymentManage/PaymentManageDefaultPage'
import PaymentManageDetailPage from './pages/paymentManage/PaymentManageDetailPage'
import { JobBoard } from './pages/jobboard'
import { JobPostDetailView } from './pages/jobpostdetailview'

import SignupTourCaddieFirstPage from './pages/signup/tourCaddie/SignupTourCaddieFirstPage'
import SignupTourCaddieVerfication from './pages/signup/tourCaddie/SignupTourCaddieVerfication'
import { OnboardingCaddieDomestic } from './pages/onboarding/OnboardingCaddieDomestic'
import SearchPro from './pages/offerCaddie/SearchPro'
import OfferCaddieDefaultPage from './pages/offerCaddie/OfferCaddieDefaultPage'
import { OfferCaddieSecondPage } from './pages/offerCaddie/OfferCaddieSecondPage'
import OfferCaddieThirdPage from './pages/offerCaddie/OfferCaddieThirdPage'
import OfferCaddieFourthPage from './pages/offerCaddie/OfferCaddieFourthPage'
const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
const PROFILE_BUCKET = process.env.REACT_APP_S3_PROFILE_BUCKET
const BUSINESS_BUCKET = process.env.REACT_APP_S3_BUSINESS_BUCKET

// 인증 체크용 래퍼 컴포넌트
function PrivateRoute({ children }) {
	const [auth] = useAuthStatus()
	const token = localStorage.getItem('token')
	console.log('auth:', auth)
	return auth.isAuthentication && token ? children : <Login replace />
}

// form input state
createStore(formInitState)
// JaesangKim 주석 추가 1
function APP() {
	return (
		<SpoeumLayout API_ENDPOINT={API_ENDPOINT}>
			<StateMachineProvider>
				<ScrollToTop />
				<Routes>
					<Route path="/" element={<Landing />} />
					<Route path="/signup" element={<ChooseMemberType />} />
					<Route path="signup/tour-pro" element={<FirstTourproSignup />} />
					<Route path="signup/tour-caddie" element={<SignupTourCaddieFirstPage />} />
					<Route
						path="signup/tour-caddie/verification"
						element={<SignupTourCaddieVerfication />}
					/>
					{/* 온보딩 내 계약정보 입력 페이지 경로 예시 */}
					<Route
						path="/onboarding/caddie-domestic"
						element={<OnboardingCaddieDomestic API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/onboarding/select-tournament"
						element={
							<RequireAuth>
								<OnboardDefaultView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/onboarding/contract-info"
						element={
							<RequireAuth>
								<OnboardingNext />
							</RequireAuth>
						}
					/>
					<Route
						path="signup/tour-pro/verification"
						element={<SignupVerificationForm />}></Route>
					<Route path="/certify/complete" element={<CertifyComplete />} />
					<Route
						path="/nice"
						element={
							<NiceTestView API_ENDPOINT={API_ENDPOINT} CDN_ENDPOINT={CDN_ENDPOINT} />
						}
					/>
					<Route path="/login" element={<Login />} />
					<Route path="/test/find/credentials" element={<FindCredentials />} />
					<Route
						path="/home"
						element={
							<RequireAuth>
								<Home />
							</RequireAuth>
						}
					/>
					<Route path="/test/basicinfo" element={<BasicInfo />} />
					<Route
						path="/search/talent"
						element={
							<RequireAuth>
								<SearchTalent />
							</RequireAuth>
						}
					/>
					{/* <Route path="/" element={<HomeView API_ENDPOINT={API_ENDPOINT} />} /> */}
					<Route
						path="/test/JobPostFirstPageView"
						element={
							<RequireAuth>
								<JobPostFirstPageView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/JobPostSecondPageView"
						element={
							<RequireAuth>
								<JobPostSecondPageView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					{/* <Route path="/" element={<HomeView API_ENDPOINT={API_ENDPOINT} />} /> */}
					<Route
						path="/offer/OfferDefaultPage"
						element={
							<RequireAuth>
								<OfferDefaultPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/offer/OfferSecondPage"
						element={
							<RequireAuth>
								<OfferSecondPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/offer/OfferThirdPage"
						element={
							<RequireAuth>
								<OfferThirdPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/offer/OfferFourthPage"
						element={
							<RequireAuth>
								<OfferFourthPage />
							</RequireAuth>
						}
					/>

					<Route
						path="/offer/MockCaddie"
						element={
							<RequireAuth>
								<MockCaddie />
							</RequireAuth>
						}
					/>
					<Route
						path="/caddieView/offerCaddieDefaultPage"
						element={
							<RequireAuth>
								<OfferCaddieDefaultPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/caddieView/offerCaddieSecondPage"
						element={
							<RequireAuth>
								<OfferCaddieSecondPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/caddieView/offerCaddieThirdPage"
						element={
							<RequireAuth>
								<OfferCaddieThirdPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/caddieView/offerCaddieFourthPage"
						element={
							<RequireAuth>
								<OfferCaddieFourthPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/search/pro"
						element={
							<RequireAuth>
								<SearchPro />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/JobPostThirdPageView"
						element={
							<RequireAuth>
								<JobPostThirdPageView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/JobPostFourthPageView"
						element={
							<RequireAuth>
								<JobPostFourthPageView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/SuggestManagementDefaultView"
						element={
							<RequireAuth>
								<SuggestManagementDefaultView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/SuggestManagementDetailView"
						element={
							<RequireAuth>
								<SuggestManagementDetailView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/ReNegotiationView"
						element={
							<RequireAuth>
								<ReNegotiationView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/ContractManagementListView"
						element={
							<RequireAuth>
								<ContractManagementListView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/ContractManagementDetailView"
						element={
							<RequireAuth>
								<ContractManagementDetailView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/postManageDefaultView"
						element={
							<RequireAuth>
								<PostManageDefaultView />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/postManage/edit"
						element={
							<RequireAuth>
								<PostManageEdit />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/PaymentManageDefaultPage"
						element={
							<RequireAuth>
								<PaymentManageDefaultPage />
							</RequireAuth>
						}
					/>
					<Route
						path="/test/PaymentManageDetailPage"
						element={
							<RequireAuth>
								<PaymentManageDetailPage />
							</RequireAuth>
						}
					/>
					<Route path="/jobpost/detail" element={<JobPostDetailView testMode={true} />} />
					<Route path="/test/CaddyAcademy" element={<CaddyAcademy />} />

					<Route path="/about" element={<AboutView />} />
					<Route path="/training-program" element={<TraningProgramView />} />
					<Route
						path="/sponsorship"
						element={<SponsorshipListView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/sponsorship/:sponsorshipId"
						element={<SponsorshipInquiryDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/sponsorship/create"
						element={<SponsorshipInquiryCreateView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/sponsorship/update/:sponsorshipId"
						element={<SponsorshipInquiryUpdateView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route path="/old/login" element={<LoginView API_ENDPOINT={API_ENDPOINT} />} />
					<Route path="/find-id" element={<FindIdView API_ENDPOINT={API_ENDPOINT} />} />
					<Route
						path="/reset-password"
						element={<ResetPasswordView API_ENDPOINT={API_ENDPOINT} />}
					/>

					{/* <Route
						path="/certify/complete"
						element={<CompleteNiceView CDN_ENDPOINT={CDN_ENDPOINT} />}
					/> */}
					<Route path="/register" element={<RegisterHomeView />} />
					<Route
						path="/register/main"
						element={
							<RegisterMainView
								API_ENDPOINT={API_ENDPOINT}
								CDN_ENDPOINT={CDN_ENDPOINT}
							/>
						}
					/>
					<Route
						path="/register/tour-pro"
						element={<RegisterTourProView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/register/tour-caddie"
						element={<RegisterTourCaddieView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/register/house-caddie"
						element={<RegisterHouseCaddieView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/register/agency"
						element={<RegisterAgencyView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/test/myinfo"
						element={
							<RequireAuth>
								<MyInfo />
							</RequireAuth>
						}
					/>
					<Route
						path="/mypages/contract-info"
						element={
							<RequireAuth>
								<MyContractInfoView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/mypages/account"
						element={
							<RequireAuth>
								<MyAccountView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/mypages/points"
						element={
							<RequireAuth>
								<PointChargeView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/mypages/payment"
						element={
							<RequireAuth>
								<MyPaymentView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/interested-hr'}
						element={
							<RequireAuth>
								<InterestedHumanResourcesView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/proposals'}
						element={
							<RequireAuth>
								<ProposalListView
									API_ENDPOINT={API_ENDPOINT}
									PROFILE_BUCKET={PROFILE_BUCKET}
								/>
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/proposals/:proposalId'}
						element={
							<RequireAuth>
								<ProposalDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/offers'}
						element={<OfferListView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path={'/mypages/offers/:offerId'}
						element={<OfferDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path={'/mypages/offers/requester'}
						element={
							<RequireAuth>
								<RequesterDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/pro-management'}
						element={
							<RequireAuth>
								<ProManagementView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/agency-management'}
						element={
							<RequireAuth>
								<AgencyManagementView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					{/*<Route path={'/mypages/spoeum-manage'} element={<SpoeumManagerListView />} />*/}

					<Route
						path={'/mypages/contract-process'}
						element={
							<RequireAuth>
								<ContractProcessingView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/contract-process/:contractId'}
						element={
							<RequireAuth>
								<ContractProcessingDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/contract/docs/:contractId'}
						element={
							<RequireAuth>
								<ContractDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/schedule'}
						element={
							<RequireAuth>
								<ScheduleCheckView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/one-in-quire'}
						element={
							<RequireAuth>
								<OneInQuireListView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/one-in-quire/:oneInquireId'}
						element={
							<RequireAuth>
								<OneInquiryDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/matching"
						element={
							<RequireAuth>
								<MatchingIndexView
									API_ENDPOINT={API_ENDPOINT}
									PROFILE_BUCKET={PROFILE_BUCKET}
								/>
							</RequireAuth>
						}
					/>
					<Route
						path="/matching/:userId"
						element={
							<RequireAuth>
								<MatchingHumanResourceDetailView
									API_ENDPOINT={API_ENDPOINT}
									PROFILE_BUCKET={PROFILE_BUCKET}
								/>
							</RequireAuth>
						}
					/>

					<Route
						path="/matching/completed"
						element={
							<RequireAuth>
								<MatchingCompleteView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/proposal/create/type"
						element={
							<RequireAuth>
								<ProposalTypeSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/proposal/create/tour"
						element={
							<RequireAuth>
								<ProposalTourSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/proposal/create/annual-type"
						element={
							<RequireAuth>
								<ProposalAnnualTypeSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/proposal/create/tour-info"
						element={
							<RequireAuth>
								<TourProposalInfoFormView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/proposal/create/annual-info"
						element={
							<RequireAuth>
								<AnnualProposalInfoFormView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/recruits"
						element={
							<RequireAuth>
								<RecruitListView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/recruits/:offerId"
						element={
							<RequireAuth>
								<RecruitDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/recruits/create/contract-type"
						element={
							<RequireAuth>
								<RecruitTypeSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/recruits/create/tour"
						element={
							<RequireAuth>
								<RecruitTourSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path="/recruits/create/tour-info"
						element={
							<RequireAuth>
								<TourRecruitInfoFormView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/recruits/create/annual-type"
						element={
							<RequireAuth>
								<RecruitAnnualTypeSelectView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/recruits/create/annual-info"
						element={
							<RequireAuth>
								<AnnualRecruitInfoFormView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					{/*<Route*/}
					{/*	path="/recruits/apply"*/}
					{/*	element={<TourRecruitInfoFormView API_ENDPOINT={API_ENDPOINT} />}*/}
					{/*/>*/}

					<Route path="/notice" element={<NoticeMain />} />

					<Route
						path="/payment"
						element={
							<PaymentView API_ENDPOINT={API_ENDPOINT} CDN_ENDPOINT={CDN_ENDPOINT} />
						}
					/>

					<Route path="/jobboard" element={<JobBoard API_ENDPOINT={API_ENDPOINT} />} />

					{/*<Route*/}
					{/*	path="/payment/completed"*/}
					{/*	element={*/}
					{/*		<PaymentCompletedView*/}
					{/*			API_ENDPOINT={API_ENDPOINT}*/}
					{/*			CDN_ENDPOINT={CDN_ENDPOINT}*/}
					{/*		/>*/}
					{/*	}*/}
					{/*/>*/}
					{/*<Route*/}
					{/*	path="/payment/fail"*/}
					{/*	element={*/}
					{/*		<PaymentFailView API_ENDPOINT={API_ENDPOINT} CDN_ENDPOINT={CDN_ENDPOINT} />*/}
					{/*	}*/}
					{/*/>*/}
				</Routes>
			</StateMachineProvider>
		</SpoeumLayout>
	)
}

export default APP
