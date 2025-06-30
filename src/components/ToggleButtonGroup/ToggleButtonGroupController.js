import React from 'react'
import ToggleButtonGroup from './ToggleButtonGroup'
import { Controller } from 'react-hook-form'

const ToggleButtonGroupController = ({ control, name, toggleFieldlabel, toggleOption }) => {
	return (
		<Controller
			name={name}
			control={control}
			render={({ field }) => (
				<ToggleButtonGroup
					toggleFieldlabel={toggleFieldlabel}
					toggleFieldVariable={field.value}
					toggleOption={toggleOption}
					onChange={field.onChange}></ToggleButtonGroup>
			)}></Controller>
	)
}

export default ToggleButtonGroupController
