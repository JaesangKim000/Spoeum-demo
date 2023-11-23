import { Routes, Route } from 'react-router-dom'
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
	RecruitRegisterView,
	RecruitChallengeSelectView,
	RecruitContractSelectView,
	RecruitListView,
	MatchingIndexView,
	MatchingAgencyView,
	MatchingCompleteView,
	ContractAlarmListView,
} from './pages'
import { NegotiationDetailView } from './pages/mypages/NegotiationDetailView'

function APP() {
	const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	return (
		<SpoeumLayout>
			<Routes>
				<Route path="/" element={<HomeView />} />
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

				<Route path="/mypages/info" element={<MyInfoView API_ENDPOINT={API_ENDPOINT} />} />
				<Route
					path="/mypages/contract"
					element={<MyContractInfoView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path="/mypages/account"
					element={<MyAccountView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path="/mypages/payment"
					element={<MyPaymentView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/interested-hr'}
					element={<InterestedHumanResourcesView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path={'/mypages/contract-alarm'}
					element={<ContractAlarmListView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path={'/mypages/proposals'}
					element={<ProposalListView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/proposals/detail'}
					element={<ProposalDetailView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/proposals/negotiation'}
					element={<NegotiationDetailView />}
				/>

				<Route
					path={'/mypages/offers'}
					element={<OfferListView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/offers/detail'}
					element={<OfferDetailView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/offers/requester'}
					element={<RequesterDetailView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path={'/mypages/pro-management'}
					element={<ProManagementView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/agency-management'}
					element={<AgencyManagementView API_ENDPOINT={API_ENDPOINT} />}
				/>
				{/*<Route path={'/mypages/spoeum-manage'} element={<SpoeumManagerListView />} />*/}

				<Route
					path={'/mypages/contract-process'}
					element={<ContractProcessingView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path={'/mypages/contract-process/detail'}
					element={<ContractProcessingDetailView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path={'/mypages/schedule'}
					element={<ScheduleCheckView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path={'/mypages/one-in-quire'}
					element={<OneInQuireView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path="/matching"
					element={<MatchingIndexView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path="/matching-agency"
					element={<MatchingAgencyView API_ENDPOINT={API_ENDPOINT} />}
				/>
				{/*<Route path="/matching/caddie" element={<MatchingAgencyView API_ENDPOINT={API_ENDPOINT} />} />*/}
				{/*<Route path="/matching/suggesstion" element={<MatchingCompleteView API_ENDPOINT={API_ENDPOINT} />} />*/}
				<Route
					path="/matching/completed"
					element={<MatchingCompleteView API_ENDPOINT={API_ENDPOINT} />}
				/>

				<Route
					path="/recruits/list"
					element={<RecruitListView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path="/recruits/contract-type"
					element={<RecruitContractSelectView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path="/recruits/challenge"
					element={<RecruitChallengeSelectView API_ENDPOINT={API_ENDPOINT} />}
				/>
				<Route
					path="/recruits/basic-info"
					element={<RecruitRegisterView API_ENDPOINT={API_ENDPOINT} />}
				/>
				{/*<Route*/}
				{/*	path="/recruits/apply"*/}
				{/*	element={<RecruitRegisterView API_ENDPOINT={API_ENDPOINT} />}*/}
				{/*/>*/}

				<Route path="/faq" element={<FaqListView API_ENDPOINT={API_ENDPOINT} />} />
				<Route path="/notice" element={<NoticeListView API_ENDPOINT={API_ENDPOINT} />} />
			</Routes>
		</SpoeumLayout>
	)
}

export default APP
