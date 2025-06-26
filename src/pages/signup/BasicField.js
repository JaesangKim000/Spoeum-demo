import './BasicField.scss'

const BasicField = ({ label, optional, placeholder }) => (
	<h2 className="info-box">
		<span>
			{label}
			{optional && <span className="choice"> (선택)</span>}
		</span>
		<div className="fillin-box">
			<input className="fillin-input" type="text" placeholder={placeholder} />
		</div>
	</h2>
)

export default BasicField
