import React from 'react'
import { useFormContext } from 'react-hook-form'
import './BusinessLicenseField.scss'
import BasicField from '../BasicField/BasicField'
import ButtonWithInput from '../../../components/Button/ButtonWithInput'

const BusinessLicenseField = ({ name, label, optional, placeholder, validation }) => {
	const { register, handleSubmit } = useFormContext()
	const fileInputRef = React.useRef(null) //입력된 파일의 ref

	const onSubmit = (data) => {
		//폼이 제출될때 호출되는 함수
		console.log(data) //폼이 제출 될때마다 브라우저 개발자 도구 console에 데이터 기록을 남겨라
	}

	//파일 업로드 버튼 클릭시 파일 입력 요소에 대해 클릭하는 이벤트 발생
	const handleButtonClick = () => {
		fileInputRef.current.click()
	}

	return (
		<BasicField
			name={name}
			label={label}
			placeholder={placeholder}
			optional={optional}
			validation={validation}>
			<ButtonWithInput text="파일 업로드">
				{' '}
				{/*버튼 스타일 컴포넌트*/}
				<form onSubmit={handleSubmit(onSubmit)}>
					{/*파일 입력 엘레멘트를 숨긴다? 무슨소리일까 <input type="file">일때 나오는 ui를 숨긴다는 뜻*/}
					<button onClick={handleButtonClick}>파일 업로드</button>

					{/*실제 파일 입력 요소*/}
					<input
						type="file"
						{...register('file')}
						accept=".pdf, .jpg, .png"
						placeholder="파일 업로드"
						//<input type="file"에 두가지 ref를 동시에 적용하기 위한 테크닉
						ref={(e) => {
							//e가 돔 요소이고, 해당 요소가 마운트(할당?) 될때마다 ref에 주어진 콜백함수가 실행된다.
							fileInputRef.current = e
							register('file').ref(e) //파일을 등록하고 e을 참조한다? 리액트 훅 폼에게 이 인풋 여기있다! 라고 알려주는 역할
						}}
						style={{ display: 'none' }}
					/>
				</form>
			</ButtonWithInput>
		</BasicField>
	)
}

export default BusinessLicenseField
