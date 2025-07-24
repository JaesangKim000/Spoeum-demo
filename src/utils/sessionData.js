// 세션에 저장하거나 불러올 데이터를 미리 정의한 객체
// 서버에서 필요한 accessToken,refreshToken,userInfo,selectedTour,lastVisitedTab 등을 여기에 저장하자 근데 어떤 URL에서 불러오지??
export const sessionData = {
	user: {
		id: null,
		name: '',
		email: '',
		role: '',
	},
	selectedTournament: {
		id: null,
		name: '',
		location: '',
		date: '',
	},
	// 필요한 데이터는 추가 확장 가능
}
