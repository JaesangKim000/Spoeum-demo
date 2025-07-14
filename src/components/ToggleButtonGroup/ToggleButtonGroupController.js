import React from 'react'
import ToggleButtonGroup from './ToggleButtonGroup'
import { Controller } from 'react-hook-form'

const ToggleButtonGroupController = ({
	control,
	name,
	toggleFieldLabel,
	toggleOption,
	styleMode,
	isNoticeNeed = false,
	isNoticeNeedText = '',
	isNoticePostion = 'top',
	rules = {},
}) => {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field }) => (
				<ToggleButtonGroup
					toggleFieldLabel={toggleFieldLabel}
					toggleFieldVariable={field.value}
					toggleOption={toggleOption}
					onChange={field.onChange}
					isNoticeNeed={isNoticeNeed}
					isNoticeNeedText={isNoticeNeedText}
					isNoticePostion={isNoticePostion}
					styleMode={styleMode}></ToggleButtonGroup>
			)}></Controller>
	)
}

export default ToggleButtonGroupController
