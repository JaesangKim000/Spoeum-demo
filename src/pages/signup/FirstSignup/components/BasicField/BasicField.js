import './BasicField.scss'
import { useFormContext } from 'react-hook-form'

const BasicField = ({
	name,
	label,
	optional,
	placeholder,
	validation,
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
				{' '}
				{/* 에러가 나면 errors 객체에 해당 name을 가진클래스 이름이 'fillin-box error가 된다. $가 이어붙이는 기호이기 때문.*/}
				<input
					className="fillin-input"
					type="text"
					placeholder={placeholder}
					{...register(name, validation)}
				/>
			</div>
			<div style={{ height: '1.5rem' }}>
				{errors?.[name] && (
					<small className="validation-msg" style={{ color: 'red' }}>
						{errors[name].message}
					</small>
				)}
			</div>
		</div>
	)
}

export default BasicField
