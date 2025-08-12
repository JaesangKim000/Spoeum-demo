import EmailField from '../EmailField/EmailField'
import BusinessLicenseField from '../FileUploadField/BusinessLicenseField'
import SelectField from '../SelectField/SelectField'
const SignupInfos = [
	{
		name: 'email',
		component: EmailField,
		label: '이메일',
		placeholder: '이메일@email.com',
		validationType: 'email', // validation 묶기
		showCheckButton: true,
		/*
		onCheck: { handleEmailCheck },
		checkResult: { emailCheckResult },
        */
	},
	{
		name: 'password',
		label: '비밀번호',
		placeholder: '비밀번호를 입력해주세요',
		validationType: 'password',
	},
	{
		name: 'lastname',
		label: '영문 성(Last name)',
		placeholder: '대회에 사용되는 영어 성을 입력해주세요',
		validationType: 'english',
	},
	{
		name: 'firstname',
		label: '영문 이름(First name)',
		placeholder: '대회에 사용되는 영어 이름을 입력해주세요',
		validationType: 'english',
	},
	{
		name: 'careerLevel',
		label: '경력',
		component: SelectField,
		type: 'dropdown',
		placeholder: '경력을 선택해주세요',
		options: [
			{ label: '신입(1년 미만)', value: 'NEWBIE' },
			{ label: '1년 ~ 3년차', value: 'ONE_TO_THREE' },
			{ label: '4년 ~ 6년차', value: 'FOUR_TO_SIX' },
			{ label: '7년 ~ 10년차', value: 'SEVEN_TO_TEN' },
			{ label: '10년 이상', value: 'OVER_TEN' },
		],
	},
	{
		name: 'mainSponsor',
		label: '메인스폰서',
		component: SelectField,
		type: 'dropdown',
		optional: true,
		placeholder: '메인스폰서를 선택해주세요',
		validationType: 'optional',
		options: [
			{ label: '스폰서1', value: 'SPONSOR1' },
			{ label: '스폰서2', value: 'SPONSOR2' },
			{ label: '스폰서3', value: 'SPONSOR3' },
			{ label: '기타', value: 'OTHER' },
		],
	},
	{
		name: 'agency',
		label: '에이전시',
		component: SelectField,
		type: 'dropdown',
		optional: true,
		placeholder: '에이전시를 선택해주세요',
		validationType: 'optional',
		options: [
			{ label: '에이전시1', value: 'AGENCY1' },
			{ label: '에이전시2', value: 'AGENCY2' },
			{ label: '에이전시3', value: 'AGENCY3' },
			{ label: '기타', value: 'OTHER' },
		],
	},
	{
		name: 'businessLicense',
		label: '사업자등록증',
		component: BusinessLicenseField,
		type: 'file',
		optional: true,
		placeholder: '파일을 업로드해주세요',
		validationType: 'businessLicense',
	},
]

export default SignupInfos
