import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useStateMachine } from 'little-state-machine'
import { FETCH_HEADER_OPTIONS, initFormState } from '../../utils'
import { AnnualSuggestionInfoForm } from '../../components'

export const AnnualProposalInfoFormView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()
	const { actions } = useStateMachine({ initFormState })

	const createContract = async (input) => {
		await fetch(`${API_ENDPOINT}/contract/contract`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				if (!result?.success) {
					throw new Error(result?.message)
				}
				actions.initFormState()
				navigate('/proposal/create/annual-info')
			})
			.catch((error) => {
				// TODO : 에러메세지 관련 안내창 출력
				console.log(error)
			})
	}

	return (
		<div className="wrap register_page form_page">
			<div className="content_area">
				<div className="bgWrap">
					<AnnualSuggestionInfoForm createContract={createContract} />
				</div>
			</div>
		</div>
	)
}
