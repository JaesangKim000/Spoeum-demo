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
	MyContractView,
} from './pages'

function APP() {
	const CDN_ENDPOINT = process.env.REACT_APP_CDN_ENDPOINT
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT

	return (
		<SpoeumLayout>
			<Routes>
				<Route path="/" element={<HomeView />}></Route>
				<Route path="/about" element={<AboutView />}></Route>
				<Route path="/training-program" element={<TraningProgramView />}></Route>

				<Route path="/login" element={<LoginView />}></Route>
				<Route path="/find-id" element={<FindIdView />}></Route>
				<Route path="/reset-password" element={<ResetPasswordView />}></Route>

				<Route path="/register" element={<RegisterHomeView />}></Route>
				<Route
					path="/register/main"
					element={<RegisterMainView API_ENDPOINT={API_ENDPOINT} />}></Route>
				<Route
					path="/register/tour-pro"
					element={<RegisterTourProView API_ENDPOINT={API_ENDPOINT} />}></Route>
				<Route
					path="/register/tour-caddie"
					element={<RegisterTourCaddieView API_ENDPOINT={API_ENDPOINT} />}></Route>
				<Route
					path="/register/house-caddie"
					element={<RegisterHouseCaddieView API_ENDPOINT={API_ENDPOINT} />}></Route>
				<Route
					path="/register/agency"
					element={<RegisterAgencyView API_ENDPOINT={API_ENDPOINT} />}></Route>

				<Route path="/mypages/info" element={<MyInfoView />}></Route>
				<Route path="/mypages/account" element={<MyAccountView />}></Route>
				<Route path="/mypages/payment" element={<MyPaymentView />}></Route>
				<Route path="/mypages/contract" element={<MyContractView />}></Route>
				{/*<Route path="/reset-password" element={<RegisterHouseCaddieView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterAgencyView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterHomeView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterMainView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterTourProView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterTourCaddieView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterHouseCaddieView />}></Route>*/}
				{/*<Route path="/reset-password" element={<RegisterAgencyView />}></Route>*/}
			</Routes>
		</SpoeumLayout>
	)
}

export default APP
