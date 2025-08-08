import { Controller, useFormContext, FormProvider } from 'react-hook-form'
import './SelectField.scss'
import BasicField from '../BasicField/BasicField'
import Select from 'react-select'
import { useEffect } from 'react'
import { OverlayTrigger } from 'react-bootstrap'

const SelectField = ({ name, label, optional, placeholder, validation, options, value = '' }) => {
	const { trigger, control, setValue, getValues } = useFormContext()
	// react-select용 옵션 리스트
	const optionsList = options.map((opt) => ({ value: opt, label: opt }))
	useEffect(() => {
		//setValue(name, value)

		console.log('value:', value)
		trigger(name)
		if (value === 'NEWBIE') {
			setValue(name, optionsList[0])
		}
		console.log('options:', options)
	}, [value])

	return (
		<Controller
			name={name}
			defaultValue={value}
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
						defaultValue={options[0]}
						onChange={(opt) => field.onChange(opt?.value ?? '')}
						isSearchable={false}
						options={options.map((opt) => {
							//에이전시와 메인스폰서 가르는 로직
							const isAgency = name.includes('agency') // 에이전시1, 에이전시2 면 이게 켜진다
							const isSponsor = name.includes('mainSponsor') // 스폰서도 마찬가지
							const isProCareer = name.includes('proCareer') // 경력또한 마찬가지
							const isTop10 = name.includes('top10Count')
							const isCutThrough = name.includes('cutThroughRate')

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
					/>
				</BasicField>
			)}
		/>
	)
}

export default SelectField
