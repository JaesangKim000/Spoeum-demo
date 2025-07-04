import React from 'react'
import axios from 'axios'
import { useFormContext } from 'react-hook-form'
import './BusinessLicenseField.scss'
import BasicField from '../BasicField/BasicField'
import ButtonWithInput from '../../../components/Button/ButtonWithInput'
import GraphemeSplitter from 'grapheme-splitter'

const BusinessLicenseField = ({ name, label, optional, placeholder, validation }) => {
	const {
		register,
		setValue,
		setError,
		clearErrors,
		formState: { errors },
	} = useFormContext()
	const [fileName, setFileName] = React.useState('')
	const fileInputRef = React.useRef(null) //입력된 파일의 ref
	//파일 업로드 버튼 클릭시 파일 입력 요소에 대해 클릭하는 이벤트 발생

	const handleButtonClick = () => {
		fileInputRef.current.click()
	}

	function truncateFileName(filename, maxLength = 20) {
		const ext = filename.slice(filename.lastIndexOf('.'))
		const base = filename.slice(0, filename.length - ext.length)

		const splitter = new GraphemeSplitter()
		const chars = splitter.splitGraphemes(base)

		const truncated = chars.slice(0, maxLength - 3).join('')
		return `${truncated}...${ext}`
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
				{fileName ? (
					<div className="uploaded-file-box">
						<span className="file-name">{truncateFileName(fileName)}</span>
						<button
							type="button"
							onClick={() => {
								setFileName('')
								setValue(name, null)
								fileInputRef.current.value = ''
							}}>
							❌
						</button>
						<button type="button" onClick={handleButtonClick}>
							파일 업로드
						</button>
					</div>
				) : (
					<button type="button" onClick={handleButtonClick}>
						파일 업로드
					</button>
				)}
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
							setFileName('')
							return
						}

						clearErrors(name)
						setFileName(file.name)
						uploadToS3(file)
					}}
					style={{ display: 'none' }}
				/>
			</ButtonWithInput>
		</BasicField>
	)
}

export default BusinessLicenseField
