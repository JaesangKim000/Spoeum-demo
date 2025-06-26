import React, { useState } from 'react'

const BusinessLicenseField = () => {
	const [fileName, setFileName] = useState('')
	const [error, setError] = useState('')

	const handleFileChange = (e) => {
		const file = e.target.files[0]
		if (!file) return

		const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png']
		const isAllowed = allowedTypes.includes(file.type)
		const isUnderSize = file.size <= 5 * 1024 * 1024

		if (!isAllowed || !isUnderSize) {
			setError('PDF, JPG, PNG 형식 / 5MB 이하만 업로드 가능해요.')
			setFileName('')
		} else {
			setError('')
			setFileName(file.name)
		}
	}

	const handleClear = () => {
		setFileName('')
		setError('')
	}

	return (
		<div className="info-box">
			<span>
				사업자등록증 <span className="choice">(선택)</span>
			</span>
			<div className="fillin-box" style={{ display: 'flex', alignItems: 'center' }}>
				<input
					type="file"
					accept=".pdf,.jpg,.jpeg,.png"
					style={{ display: 'none' }}
					id="business-license-upload"
					onChange={handleFileChange}
				/>
				<label
					htmlFor="business-license-upload"
					className="fillin-input"
					style={{ flex: 1 }}>
					{fileName || '파일을 업로드해주세요'}
				</label>
				{fileName && (
					<button type="button" onClick={handleClear} style={{ marginLeft: 8 }}>
						×
					</button>
				)}
				<label htmlFor="business-license-upload" className="duplicate-check-btn">
					파일 업로드
				</label>
			</div>
			{error && <p className="validation-msg">{error}</p>}
		</div>
	)
}

export default BusinessLicenseField
