import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { MatchingAgencyInfo, MatchingCaddieInfo, MatchingProInfo } from '../../components'
import { useStateMachine } from 'little-state-machine'
import { FETCH_HEADER_OPTIONS, updateFormInput, useAuthStatus } from '../../utils'

export const MatchingHumanResourceDetailView = ({ API_ENDPOINT, PROFILE_BUCKET, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const navigate = useNavigate()
	const { userId } = useParams()
	const { actions, state } = useStateMachine({ updateFormInput })

	const [user, setUser] = useState({})
	const [favoredUserIds, setFavoredUserIds] = useState([])

	useEffect(() => {
		fetchUserInfo()
		fetchFavoredUserIds()
	}, [auth])

	const fetchUserInfo = async () => {
		return await fetch(`${API_ENDPOINT}/users/my-page/${userId}`)
			.then(async (response) => {
				const result = await response.json()

				setUser(result)
			})
			.catch((errors) => {
				console.log(errors)
				// setError('checkId', { type: 'custom', message: '사용중인 이메일 입니다.' })
			})
	}

	const fetchFavoredUserIds = async () => {
		await fetch(`${API_ENDPOINT}/users/my-page/${auth?.user?.id}/favored`)
			.then(async (response) => {
				const result = await response.json()

				if (result.success === false) throw new Error(result.massage)

				const ids = result.map((item) => item.favored_id)

				setFavoredUserIds(ids)
			})
			.catch((errors) => setFavoredUserIds([]))
	}

	const onClickFavored = (favoredUserId) => async (event) => {
		const isFavored = favoredUserIds.includes(favoredUserId)
		const apiMethod = isFavored ? `DELETE` : 'POST'

		await fetch(`${API_ENDPOINT}/users/my-page/${auth?.user?.id}/favored`, {
			method: apiMethod,
			headers: FETCH_HEADER_OPTIONS,
			body: JSON.stringify({ favoredUserId: favoredUserId }),
		}).then(async (response) => {
			const result = await response.json

			if (result.success === false) {
				throw new Error('관심인재 등록/삭제 실패')
			}

			fetchFavoredUserIds()
		}).catch((errors) => {
			console.log(errors)
		})
	}

	const onClickProposal = () => {
		const payload = {
			contractInput: {
				...state?.contractInput,
				userId: auth?.user?.id,
				targetUserId: userId,
			},
		}

		actions.updateFormInput(payload)

		navigate('/proposal/create/type')
	}

	return (
		<div className="wrap">
			<div className="content_area">
				<div className="container mainWrap">
					{user?.user_type === 'tourPro' && (
						<MatchingProInfo
							API_ENDPOINT={API_ENDPOINT}
							PROFILE_BUCKET={PROFILE_BUCKET}
							user={user}
							favoredUserIds={favoredUserIds}
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}

					{['tourCaddie', 'houseCaddie'].includes(user?.user_type) && (
						<MatchingCaddieInfo
							API_ENDPOINT={API_ENDPOINT}
							PROFILE_BUCKET={PROFILE_BUCKET}
							user={user}
							favoredUserIds={favoredUserIds}
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}

					{user?.user_type === 'agency' && (
						<MatchingAgencyInfo
							API_ENDPOINT={API_ENDPOINT}
							PROFILE_BUCKET={PROFILE_BUCKET}
							user={user}
							favoredUserIds={favoredUserIds}
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}
				</div>
			</div>
		</div>
	)
}
