import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStateMachine } from 'little-state-machine'
import { TourSuggestionInfoForm } from '../../components'
import { FETCH_HEADER_OPTIONS, initFormState, updateFormInput } from '../../utils'

export const TourProposalInfoFormView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()
	const { actions, state } = useStateMachine({ initFormState })

	const createContract = async ({ incentives, ...input }) => {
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

				await createContractIncentives(result?.id, incentives)
			})
			.catch((error) => {
				// TODO : 에러메세지 관련 안내창 출력
				console.log(error)
			})
	}

	const createContractIncentives = async (contractId, input) => {
		await fetch(`${API_ENDPOINT}/contract/contract/incentive`, {
			method: 'POST',
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify(input),
		})
			.then(async (response) => {
				const result = await response.json()

				if (!result?.success) {
					throw new Error(result?.message)
				}
			})
			.catch((error) => {
				// TODO : 에러메세지 관련 안내창 출력
				console.log(error)
			})
	}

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
					<TourSuggestionInfoForm createContract={createContract} />
				</div>
			</div>
		</div>
	)
}
