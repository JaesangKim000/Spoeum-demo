import React from 'react'
import { Controller } from 'react-hook-form'
import SimpleInput from './SimpleInput'

const SimpleInputController = ({ control, name, inputLabel, inputPlaceholder, styleMode }) => {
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
					onChange={field.onChange}></SimpleInput>
			)}></Controller>
	)
}

export default SimpleInputController
