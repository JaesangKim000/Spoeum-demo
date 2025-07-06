import React from 'react'
import { Controller } from 'react-hook-form'
import SimpleInput from './SimpleInput'

const SimpleInputController = ({
	control,
	name,
	inputLabel,
	isLabel = true,
	inputPlaceholder,
	styleMode,
	rules = {},
}) => {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			isLabel={isLabel}
			render={({ field }) => (
				<SimpleInput
					inputLabel={inputLabel}
					isLabel={isLabel}
					inputPlaceholder={inputPlaceholder}
					inputVariable={field.value}
					styleMode={styleMode}
					onChange={field.onChange}></SimpleInput>
			)}></Controller>
	)
}

export default SimpleInputController
