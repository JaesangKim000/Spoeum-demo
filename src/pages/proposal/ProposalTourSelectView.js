import React, { useEffect, useState } from 'react'
import { useStateMachine } from 'little-state-machine'
import { SuggestionTourSelectForm } from '../../components'
import { updateFormInput } from '../../utils'

export const ProposalTourSelectView = ({ API_ENDPOINT, ...props }) => {
	const { actions, state } = useStateMachine({ updateFormInput })

	const [tours, setTours] = useState([])
	const [selectedTours, setSelectedTours] = useState([])
	const [selectedType, setSelectedType] = useState('')

	const contractType = state?.contactInput?.contractType
	const today = new Date()

	useEffect(() => {
		fetchTours()
	}, [])

	const onSubmit = (data) => {
		const payload = {
			contactInput: { ...state?.contactInput, ...data },
		}

		actions.updateFormInput(payload)
	}

	const fetchTours = async () =>
		await fetch(`${API_ENDPOINT}/admin/db-manage/tours`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) {
					throw new Error(result.message)
				}

				setTours(result)
			})
			.catch((errors) => console.log(errors))

	return (
		<div className="wrap form_page">
			<div className="content_area">
				<div className="bgWrap">
					<SuggestionTourSelectForm
						contractType={contractType}
						tours={tours}
						onSubmit={onSubmit}
					/>
				</div>
			</div>
		</div>
	)
}
