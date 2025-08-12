import { Controller, useFormContext, FormProvider } from 'react-hook-form'
import './SelectField.scss'
import BasicField from '../BasicField/BasicField'
import Select from 'react-select'
import { useEffect } from 'react'

const SelectField = ({ name, label, optional, placeholder, validation, options, value = '' }) => {
	const { trigger, control, setValue, getValues } = useFormContext()
	// react-select용 옵션 리스트
	const optionsList = options.map((opt) => ({ value: opt, label: opt }))
	//Todo
	useEffect(() => {
		//setValue(name, value)
		console.log('value:', value)
		trigger(name)
	}, [value, name, trigger])

	return (
		<Controller
			name={name}
			control={control}
			rules={validation}
			render={({ field, fieldState, formState }) => {
				// 렌더 시점 로그
				console.log('[SelectField] render', {
					name,
					value: field.value,
					error: fieldState.error?.type,
					isValid: formState.isValid,
				})
				return (
					<BasicField
						name={name}
						label={label}
						placeholder={placeholder}
						optional={optional}
						validation={validation}
						useChildrenWrapper={false}>
						<Select
							value={options.find((opt) => opt.value === field.value) || null}
							onChange={(opt) => field.onChange(opt?.value)}
							isSearchable={false}
							options={options}
							placeholder={placeholder}
							classNamePrefix="custom-select"
							// field.value가 없을 때는 prop.value로 fallback
						/>
					</BasicField>
				)
			}}
		/>
	)
}

export default SelectField
