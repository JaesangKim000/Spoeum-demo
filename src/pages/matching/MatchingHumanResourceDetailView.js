import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Tab, Nav, Card } from 'react-bootstrap'
import {
	Calendar,
	ContractInfo,
	MatchingAgencyInfo,
	MatchingCaddieInfo,
	MatchingProInfo,
} from '../../components'
import { useStateMachine } from 'little-state-machine'
import { updateFormInput, useAuthStatus } from '../../utils'

export const MatchingHumanResourceDetailView = ({ API_ENDPOINT, PROFILE_BUCKET, ...props }) => {
	const [auth, onChangeAuthStatus] = useAuthStatus()

	const navigate = useNavigate()
	const { userId } = useParams()
	const { actions, state } = useStateMachine({ updateFormInput })

	const [user, setUser] = useState({})

	useEffect(() => {
		fetchUserInfo()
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

	const onClickFavored = (userId) => (event) => {
		console.log(userId)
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
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}

					{['tourCaddie', 'houseCaddie'].includes(user?.user_type) && (
						<MatchingCaddieInfo
							API_ENDPOINT={API_ENDPOINT}
							PROFILE_BUCKET={PROFILE_BUCKET}
							user={user}
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}

					{user?.user_type === 'agency' && (
						<MatchingAgencyInfo
							API_ENDPOINT={API_ENDPOINT}
							PROFILE_BUCKET={PROFILE_BUCKET}
							user={user}
							onClickFavored={onClickFavored}
							onClickProposal={onClickProposal}
						/>
					)}
				</div>
			</div>
		</div>
	)
}

const GradeItem = ({ dataSource, ...props }) => {
	return (
		<div className="indexScheduleBoard">
			<p className="indexScheduleBoardTitle">LG SIGNATURE 플레이어스 챔피언십</p>
			<p className="indexScheduleSubtitle">
				2020-11-05 ~ 2020-11-08
				<span className="ms-2 me-2 d-none">전체성적:206</span>
				<span className="ms-2 me-2">순위:79</span>
			</p>
		</div>
	)
}
