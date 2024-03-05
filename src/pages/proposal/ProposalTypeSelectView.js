import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { useStateMachine } from 'little-state-machine'
import { SuggestionTypeForm } from '../../components'
import { initFormState, updateFormInput } from '../../utils'

export const ProposalTypeSelectView = ({ ...props }) => {
	const navigate = useNavigate()
	const { actions, state } = useStateMachine({ initFormState, updateFormInput })

	useEffect(() => {
		actions.initFormState()
	}, []);

	const onSubmit = (data) => {
		const payload = {
			contactInput: { ...state.contactInput, ...data },
		}

		actions.updateFormInput(payload)

		if (data?.contractType === 'year') {
			navigate('/proposal/create/annual-type')
		} else {
			navigate('/proposal/create/tour')
		}
	}

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<SuggestionTypeForm onSubmit={onSubmit} />
				</div>
			</div>
		</div>
	)
}
