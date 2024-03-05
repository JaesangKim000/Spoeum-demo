import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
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
	FaqListView,
	NoticeListView,
	ScheduleCheckView,
	RequesterDetailView,
	OfferListView,
	OfferDetailView,
	ProposalListView,
	ProposalDetailView,
	ProManagementView,
	OneInQuireView,
	InterestedHumanResourcesView,
	AgencyManagementView,
	ContractProcessingDetailView,
	ContractProcessingView,
	ContractDetailView,
	ContractBasicInfoFormView,
	TourSelectView,
	ContractTypeSelectView,
	RecruitListView,
	MatchingIndexView,
	MatchingCaddieDetailView,
	MatchingProDetailView,
	MatchingAgencyDetailView,
	MatchingCompleteView,
	ProposalTourSelectView,
	ProposalTypeSelectView,
	ProposalAnnualTypeSelectView,
	TourProposalInfoFormView,
	AnnualProposalInfoFormView,
	ContractAlarmListView,
	PointChargeView,
	FixPaymentView,
	PaymentFailView,
	PaymentCompletedView,
	AnnualContractTypeSelectView,
	AnnualContractInfoFormView,
} from './pages'
import { NegotiationDetailView } from './pages/mypages/NegotiationDetailView'
import { RecruitDetailView } from './pages/recruit/RecruitDetailView'
import { RequireAuth, useAuthStatus } from './utils'

const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
const PROFILE_BUCKET = process.env.REACT_APP_S3_PROFILE_BUCKET

const TEST_PAYMENT_URL = process.env.REACT_APP_TEST_PAYMENT_URL
const TEST_PAYMENT_SCRIPT = process.env.REACT_APP_TEST_PAYMENT_SCRIPT

const PAYMENT_URL = process.env.REACT_APP_PAYMENT_URL
const PAYMENT_SCRIPT = process.env.REACT_APP_PAYMENT_SCRIPT
const PAYMENT_AES256_KEY = process.env.REACT_APP_PAYMENT_AES256_KEY
const PAYMENT_HASH_KEY = process.env.REACT_APP_PAYMENT_HASH_KEY

// form input state
createStore({
	contactInput: {
		userId: '',
		targetUserId: '',
		contractType: '',
		isTaxIncluded: true,
		isIncentiveTaxIncluded: true,
		weeklySalary: 0,
		weeklySalaryF: 0,
		percentage: 0,
		expenseReimbursementJeju: 0,
		wearSponsoredHat: true,
		contractStatus: 'PRE',
		etc: 'string',
		tourId: '',
	},
	recruitInput: {
		userId: '',
		contractType: '',
		isTaxIncluded: true,
		isIncentiveTaxIncluded: true,
		weeklySalary: 0,
		weeklySalaryF: 0,
		percentage: 0,
		expenseReimbursementJeju: 0,
		wearSponsoredHat: true,
		contractStatus: 'PRE',
		postTitle: '',
		postDetail: '',
		tour: [], //  ['tourId', ...]
	},
})

function APP() {
	const location = useLocation()
	const [auth, onChangeAuth] = useAuthStatus()

	return (
		<SpoeumLayout API_ENDPOINT={API_ENDPOINT}>
			<StateMachineProvider>
				<Routes>
					<Route path="/" element={<HomeView API_ENDPOINT={API_ENDPOINT} />} />
					<Route path="/about" element={<AboutView />} />
					<Route path="/training-program" element={<TraningProgramView />} />

					<Route path="/login" element={<LoginView API_ENDPOINT={API_ENDPOINT} />} />
					<Route path="/find-id" element={<FindIdView API_ENDPOINT={API_ENDPOINT} />} />
					<Route
						path="/reset-password"
						element={<ResetPasswordView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route path="/register" element={<RegisterHomeView />} />
					<Route
						path="/register/main"
						element={<RegisterMainView API_ENDPOINT={API_ENDPOINT} />}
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
						path="/mypages/info"
						element={
							<RequireAuth>
								<MyInfoView
									API_ENDPOINT={API_ENDPOINT}
									PROFILE_BUCKET={PROFILE_BUCKET}
								/>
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
								<PointChargeView
									API_ENDPOINT={API_ENDPOINT}
									PAYMENT_URL={TEST_PAYMENT_URL}
									PAYMENT_SCRIPT={TEST_PAYMENT_SCRIPT}
								/>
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
						path={'/mypages/contract-alarm'}
						element={
							<RequireAuth>
								<ContractAlarmListView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/proposals'}
						element={
							<RequireAuth>
								<ProposalListView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/proposals/detail'}
						element={
							<RequireAuth>
								<ProposalDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/proposals/negotiation'}
						element={
							<RequireAuth>
								<NegotiationDetailView />
							</RequireAuth>
						}
					/>

					<Route
						path={'/mypages/offers'}
						element={
							<RequireAuth>
								<OfferListView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/offers/detail'}
						element={
							<RequireAuth>
								<OfferDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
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
						path={'/mypages/contract-process/detail'}
						element={
							<RequireAuth>
								<ContractProcessingDetailView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>
					<Route
						path={'/mypages/contract-detail'}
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
								<OneInQuireView API_ENDPOINT={API_ENDPOINT} />
							</RequireAuth>
						}
					/>

					<Route
						path="/matching"
						element={
							<MatchingIndexView
								API_ENDPOINT={API_ENDPOINT}
								PROFILE_BUCKET={PROFILE_BUCKET}
							/>
						}
					/>
					<Route
						path="/matching/caddie/:userId"
						element={<MatchingCaddieDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/matching/pro/:userId"
						element={<MatchingProDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/matching/agency/:userId"
						element={<MatchingAgencyDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>
					{/*<Route path="/matching/suggesstion" element={<MatchingCompleteView API_ENDPOINT={API_ENDPOINT} />} />*/}
					<Route
						path="/matching/completed"
						element={<MatchingCompleteView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/proposal/create/type"
						element={<ProposalTypeSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/proposal/create/tour"
						element={<ProposalTourSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/proposal/create/annual-type"
						element={<ProposalAnnualTypeSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/proposal/create/tour-info"
						element={<TourProposalInfoFormView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/proposal/create/annual-info"
						element={<AnnualProposalInfoFormView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/recruits"
						element={<RecruitListView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/recruits/:id"
						element={<RecruitDetailView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/recruits/create/contract-type"
						element={<ContractTypeSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/recruits/create/challenge"
						element={<TourSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>
					<Route
						path="/recruits/create/basic-info"
						element={<ContractBasicInfoFormView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/recruits/create/annual-type"
						element={<AnnualContractTypeSelectView API_ENDPOINT={API_ENDPOINT} />}
					/>

					<Route
						path="/recruits/create/annual-info"
						element={<AnnualContractInfoFormView API_ENDPOINT={API_ENDPOINT} />}
					/>
					{/*<Route*/}
					{/*	path="/recruits/apply"*/}
					{/*	element={<ContractBasicInfoFormView API_ENDPOINT={API_ENDPOINT} />}*/}
					{/*/>*/}

				<Route path="/faq" element={<FaqListView API_ENDPOINT={API_ENDPOINT} />} />
				<Route path="/notice" element={<NoticeListView API_ENDPOINT={API_ENDPOINT} />} />

				{/*<Route*/}
				{/*	path="/payment/academy"*/}
				{/*	element={*/}
				{/*		<FixPaymentView*/}
				{/*			API_ENDPOINT={API_ENDPOINT}*/}
				{/*			CDN_ENDPOINT={CDN_ENDPOINT}*/}
				{/*			PAYMENT_URL={PAYMENT_URL}*/}
				{/*			PAYMENT_SCRIPT={PAYMENT_SCRIPT}*/}
				{/*			PAYMENT_AES256_KEY={PAYMENT_AES256_KEY}*/}
				{/*			PAYMENT_HASH_KEY={PAYMENT_HASH_KEY}*/}
				{/*		/>*/}
				{/*	}*/}
				{/*/>*/}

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
		</SpoeumLayout>
	)
}

export default APP
