import { Controller, useFormContext } from 'react-hook-form'
import './SelectField.scss'
import BasicField from '../BasicField/BasicField'
import Select from 'react-select'

const SelectField = ({ name, label, optional, placeholder, validation, options, value = '' }) => {
	const { control } = useFormContext()
	// react-select용 옵션 리스트
	const optionsList = options.map((opt) => ({ value: opt, label: opt }))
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
					validation={validation}
					useChildrenWrapper={false}>
					<Select
						{...field}
						isSearchable={false}
						options={options.map((opt) => {
							//에이전시와 메인스폰서 가르는 로직
							const isAgency = name.includes('에이전시') // 에이전시1, 에이전시2 면 이게 켜진다
							const isSponsor = name.includes('스폰서') // 스폰서도 마찬가지
							const isProCareer = name.includes('경력') // 경력또한 마찬가지
							const isTop10 = name.includes('Top10')
							const isCutThrough = name.includes('컷통과율')

							let label = opt

							if (isAgency) label = `${opt}`
							else if (isSponsor) label = `${opt}`
							else if (isProCareer) label = `${opt}`
							else if (isTop10) label = `${opt}`
							else if (isCutThrough) label = `${opt}`

							return {
								value: opt,
								label: label,
							}
						})}
						placeholder={placeholder}
						classNamePrefix="custom-select"
						// field.value가 없을 때는 prop.value로 fallback
						value={field.value ?? (optionsList.find((o) => o.value === value) || null)}
					/>
				</BasicField>
			)}
		/>
	)
}

export default SelectField
