import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { SponsorshipForm } from '../../components'
import { parseFields } from '../../utils'

export const SponsorshipInquiryCreateView = ({ API_ENDPOINT, ...props }) => {
	const navigate = useNavigate()

	const { sponsorshipId } = useParams()

	const [sponsorship, setSponsorship] = useState({})
	const [fields, setFields] = useState({})

	useEffect(() => {
		// TODO : sponsorship 정보 불러오기
		fetchSponsorship().then((response) => {
			parseFields(sponsorship)
		})
	}, [])

	const fetchSponsorship = async () => {
		await fetch(``)
			.then(async (response) => {
				const result = await response.json()

				setSponsorship(result)
			})
			.catch((errors) => console.log(errors))
	}

	const updateSponsorship = async () => {
		await fetch(``)
			.then(async (response) => {
				navigate(`/sponsorship/${sponsorshipId}`)
			})
			.catch((errors) => console.log(errors))
	}

	return (
		<div className="wrap traning_page form_page">
			<div className="content_area">
				<div className="container tpContainer">
					<p className="topTitleText">스폰서쉽 문의하기</p>
					<p className="topSubTitleText">
						스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주시면 반영하도록
						하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을 알려주 시면
						반영하도록 하겠습니다. 스폰서십 소개글 입력영역 입니다. 적용될 내용을
						알려주시면 반영하도록 하겠습니다.
					</p>

					<SponsorshipForm fields={fields} />
				</div>
			</div>
		</div>
	)
}
