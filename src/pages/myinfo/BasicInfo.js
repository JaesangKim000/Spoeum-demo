import { useEffect, useState } from 'react'
import styles from './BasicInfo.module.scss'
import BackButton from '../../components/buttons/BackButton/BackButton'
import { SideOpenedField } from '../../components/fields/SideOpenedField/SideOpenedField'
import axios from 'axios'
import { convertURLtoFile, useAuthStatus } from '../../utils'

export const BasicInfo = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [profileImgURL, setProfileImgURL] = useState('')
	const [auth, onChangeAuth] = useAuthStatus()
	console.log('auth:', auth)
	const userId = auth.user?.id

	useEffect(() => {
		axios
			.get(`${API_ENDPOINT}/users/${userId}/profile-image`)
			.then((res) => setProfileImgURL(res.data))
			.catch(console.error)
	}, [userId])

	return (
		<div className={styles.basicWrapper}>
			<BackButton />
			<div className={styles.basicForm}>
				<div className={styles.profileImg}>
					<img src={profileImgURL} alt="Profile" />
				</div>
				<div className={styles.basicBox}>
					<SideOpenedField />
				</div>
			</div>
		</div>
	)
}
