import React from 'react'
import { useFormContext } from 'react-hook-form'

const ButtonWithInput = () => {
	const { register, handleSubmit } = useFormContext()
	const fileInputRef = React.useRef(null) // 입력된 파일 엘레멘트에 대한 ref

	const onSubmit = (data) => {
		console.log(data)
	}

	//파일 업로드 버튼 클릭시 파일 입력 요소에 대해 클릭하는 이벤트 발생
	const handleButtonClick = () => {
		fileInputRef.current.click()
	}

	return (
		//fragment는 추가적인 dom node를 추가하지 않고도 복수의 element들을 자식으로 사용할 수 있게 해주는 태그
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
				ref={(el) => {
					//el이 돔 요소이고, 해당 요소가 마운트 될때마다 ref에 주어진 콜백함수가 실행된다.
					fileInputRef.current = el
					register('file').ref(el) //파일을 등록하고 el을 참조한다? 리액트 훅 폼에게 이 인풋 여기있다! 라고 알려주는 역할
				}}
				style={{ display: 'none' }}
			/>
		</form>
	)
}

export default ButtonWithInput
