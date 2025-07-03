import React from 'react'
import axios from 'axios'
import { useFormContext } from 'react-hook-form'
import './BusinessLicenseField.scss'
import BasicField from '../BasicField/BasicField'
import ButtonWithInput from '../../../components/Button/ButtonWithInput'

const BusinessLicenseField = ({ name, label, optional, placeholder, validation }) => {
	const {
		register,
		setValue,
		setError,
		clearErrors,
		formState: { errors },
	} = useFormContext()
	const fileInputRef = React.useRef(null) //입력된 파일의 ref
	//파일 업로드 버튼 클릭시 파일 입력 요소에 대해 클릭하는 이벤트 발생
	const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']

	const handleButtonClick = () => {
		fileInputRef.current.click()
	}
	// ✅ S3 업로드 함수
	const uploadToS3 = async (file) => {
		try {
			const { data } = await axios.post('/api/upload-url', {
				filename: file.name,
				filetype: file.type,
			})

			await axios.put(data.url, file, {
				headers: {
					'Content-Type': file.type,
				},
			})

			// 업로드된 S3 파일 URL을 폼 값으로 저장
			setValue(name, data.url.split('?')[0])
		} catch (err) {
			console.error('S3 업로드 실패:', err)
			setValue(name, null)
		}
	}

	return (
		<BasicField
			name={name}
			label={label}
			placeholder={placeholder}
			optional={optional}
			validation={validation}>
			<ButtonWithInput text="파일 업로드">
				{/*버튼 스타일 컴포넌트*/}
				{/*파일 입력 엘레멘트를 숨긴다? 무슨소리일까 <input type="file">일때 나오는 ui를 숨긴다는 뜻*/}
				<button type="button" onClick={handleButtonClick}>
					파일 업로드
				</button>
				{/*실제 파일 입력 요소*/}
				<input
					type="file"
					placeholder="파일 업로드"
					//<input type="file"에 두가지 ref를 동시에 적용하기 위한 테크닉
					ref={(el) => {
						fileInputRef.current = el
						register(name, validation).ref(el)
					}}
					onChange={(e) => {
						const file = e.target.files?.[0]
						if (!file) return

						const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']
						const isTooLarge = file.size > 5 * 1024 * 1024
						const isInvalidType = !allowedTypes.includes(file.type)

						if (isTooLarge || isInvalidType) {
							setError(name, {
								type: 'manual',
								message: 'PDF, JPG, PNG 형식 / 5MB 이하만 가능합니다.',
							})
							setValue(name, null)
							e.target.value = ''
							return
						}

						clearErrors(name)
						uploadToS3(file)
					}}
					style={{ display: 'none' }}
				/>
			</ButtonWithInput>
		</BasicField>
	)
}

export default BusinessLicenseField
