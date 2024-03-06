import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStateMachine } from 'little-state-machine'
import { TourSuggestionInfoForm } from '../../components'
import { updateFormInput } from '../../utils'

export const TourProposalInfoFormView = ({ ...props }) => {
	const navigate = useNavigate()
	const { actions, state } = useStateMachine({ updateFormInput })

	const onSubmit = (data) => {
		const payload = {
			contractInput: { ...state?.contractInput, ...data },
		}

		actions.updateFormInput(payload)
		navigate('/proposal/create/annual-info')
	}

	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap">
					<TourSuggestionInfoForm onSubmit={onSubmit} />
				</div>
			</div>
		</div>
	)
}
