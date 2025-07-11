import React from 'react'
import { Controller } from 'react-hook-form'
import SimpleInput from './SimpleInput'

const SimpleInputController = ({
	control,
	name,
	inputLabel,
	inputPlaceholder,
	styleMode,
	onChange,
}) => {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field }) => (
				<SimpleInput
					inputLabel={inputLabel}
					inputPlaceholder={inputPlaceholder}
					inputVariable={field.value}
					styleMode={styleMode}
					onChange={
						onChange
							? (value) => {
									const processedValue = onChange(value)
									field.onChange(processedValue)
								}
							: field.onChange
					}></SimpleInput>
			)}></Controller>
	)
}

export default SimpleInputController
