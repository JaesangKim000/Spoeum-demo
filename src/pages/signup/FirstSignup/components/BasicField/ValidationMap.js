const ValidationMap = {
	email: {
		required: '이메일은 필수 입력입니다.',
		pattern: {
			maxLength: {
				value: 254,
				message: '이메일은 254자 이내여야 합니다.',
			},
			pattern: {
				value: /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+\.[a-zA-Z]{2,}$/,
				message: '이메일 형식이 올바르지 않습니다.',
			},
		},
	},
	password: {
		required: '비밀번호는 필수 입력입니다.',
		pattern: {
			value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{10,16}$/,
			message: '10~16자의 영문과 숫자를 포함해주세요.',
		},
	},
	english: {
		required: '영문 이름은 필수 입력입니다.',
		pattern: {
			value: /^[A-Za-z\s]+$/,
			message: '영문자만 입력 가능합니다.',
		},
	},
	required: {
		required: '필수 입력입니다.',
	},
	optional: {}, // 선택 항목은 검증 없음
}

export default ValidationMap
