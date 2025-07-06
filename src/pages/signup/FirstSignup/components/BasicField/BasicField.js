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
	useChildrenWrapper = true,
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
			<div>
				{children ? (
					useChildrenWrapper ? (
						<div className={`fillin-box ${errors?.[name] ? 'error' : ''}`}>
							{children}
						</div>
					) : (
						children
					)
				) : (
					<div className={`fillin-box ${errors?.[name] ? 'error' : ''}`}>
						<input
							className="fillin-input"
							type={name === 'password' ? 'password' : 'text'}
							placeholder={placeholder}
							{...register(name, validation)}
						/>
					</div>
				)}
			</div>
			<div>
				{errors?.[name] && (
					<div>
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
