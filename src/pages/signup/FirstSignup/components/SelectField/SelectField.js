import { Controller, useFormContext } from 'react-hook-form'
import './SelectField.scss'
import BasicField from '../BasicField/BasicField'

const SelectField = ({ name, label, optional, placeholder, validation, options }) => {
	const {
		control,
		formState: { errors },
	} = useFormContext()
	return (
		<Controller
			name={name}
			control={control}
			rules={validation}
			render={({ field }) => (
				<BasicField
					name={name}
					label={label}
					placeholder={placeholder}
					optional={optional}
					validation={validation}>
					<select {...field} className="fillin-input">
						{options.map((opt, idx) => {
							//에이전시와 메인스폰서 가르는 로직
							const isAgency = opt.includes('에이전시') //에이전시1, 에이전시2 면 이게 켜진다
							const isSponsor = opt.includes('스폰서') // 스폰서도 마찬가지
							let label = opt
							if (isAgency) label = `${opt}`
							if (isSponsor) label = `${opt}`
							return (
								<option key={idx} value={opt}>
									{label}
								</option> //key={idx}는 목록을 렌더링할때 순서대로 구분해주는 것, 자동으로 만들어짐, value={opt}는 실제 선택되었을때 폼에 저장되는 값
							)
						})}
					</select>
				</BasicField>
			)}
		/>
	)
}

export default SelectField
