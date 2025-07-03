import './BasicField.scss'
import { useFormContext } from 'react-hook-form'
import ButtonWithInput from '../../../components/Button/ButtonWithInput'

const BasicField = ({
	name,
	label,
	optional,
	placeholder,
	validation,
	children,
	showCheckButton,
	onCheck,
}) => {
	const {
		register,
		formState: { errors },
	} = useFormContext()
	return (
		<div className="info-box">
			<span>
				{label}
				{optional && <span className="choice"> (선택) </span>}
			</span>
			<div className={`fillin-box ${errors?.[name] ? 'error' : ''}`}>
				{children ? (
					children
				) : (
					<input
						className="fillin-input"
						type={name === 'password' ? 'password' : 'text'}
						placeholder={placeholder}
						{...register(name, validation)}
					/>
				)}
			</div>
			<div>
				{errors?.[name] && (
					<div style={{ height: '1.5rem' }}>
						<small className="validation-msg" style={{ color: 'red' }}>
							{errors[name].message}
						</small>
					</div>
				)}
			</div>
		</div>
	)
}

export default BasicField
