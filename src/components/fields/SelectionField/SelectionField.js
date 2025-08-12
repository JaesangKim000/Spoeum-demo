import { Controller, useFormContext, FormProvider } from 'react-hook-form'
import './SelectionField.module.scss'
import Select from 'react-select'
import { useEffect } from 'react'
import { OverlayTrigger } from 'react-bootstrap'
import BasicField from '../../../pages/signup/FirstSignup/components/BasicField/BasicField'

const SelectionField = ({
	name,
	label,
	optional,
	placeholder,
	validation,
	options,
	value = '',
	width = '',
}) => {
	const { trigger, control, setValue, getValues } = useFormContext()
	// react-select용 옵션 리스트
	const optionsList = options.map((opt) => ({ value: opt, label: opt }))
	//Todo
	useEffect(() => {
		console.log('value:', value)
		trigger(name)
		console.log('options:', options)
		console.log(
			'founded option:',
			options.find((opt) => opt.value === value),
		)
	}, [value, options])

	return (
		<Controller
			name={name}
			defaultValue={value || null} // API 값 없으면 첫 옵션값
			control={control}
			rules={validation}
			render={({ field }) => (
				<BasicField
					name={name}
					label={label}
					placeholder={placeholder}
					optional={optional}
					validation={validation}
					useChildrenWrapper={false}
					width={width}>
					<Select
						onChange={(opt) => {
							field.onChange(opt?.value ?? '')
						}}
						isSearchable={false}
						options={options}
						value={options.find((o) => o.value === field.value) || null}
						placeholder={placeholder}
						classNamePrefix="custom-select"
					/>
				</BasicField>
			)}
		/>
	)
}

export default SelectionField
