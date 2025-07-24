import { useState, useCallback, useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import styles from './FindCredentials.module.scss'
import SelfVerification from '../signup/components/SelfVerification/SelfVerification'
import { certificationNice } from '../../utils'
import BackButton from '../../components/buttons/BackButton/BackButton'
import UserFound from './UserFound'
import UserNotFound from './UserNotFound'
import axios from 'axios'

export const FindCredentials = () => {
	const API_ENDPOINT = process.env.REACT_APP_API_ENDPOINT
	const [page, setPage] = useState(0)
	const [foundUser, setFoundUser] = useState(null)
	const { setValue, control, getValues, reset } = useForm()
	const returnURL = `${window.location.origin}/certify/complete`
	const [verifiedStatus, setVerifiedStatus] = useState('notTried')

	const handleVerificationSuccess = useCallback(
		(info) => {
			setValue('name', info.name)
			setValue('phoneNumber', info.phoneNumber)
		},
		[setValue],
	)

	const watchedAll = useWatch({
		control: control,
		name: ['name', 'phoneNumber'],
	})

	const handleNext = useCallback(() => {
		// get form values
		const { name, phoneNumber } = getValues()
		console.log('name:', name)
		axios
			.get(`${API_ENDPOINT}/users/user/pro/search/${name}`)
			.then((res) => {
				console.log('res: ', res)
				const user = res?.data[0]
				console.log('user:', user)
				// check phone number match
				if (user?.phone === phoneNumber) {
					setFoundUser(user)
					setPage(1)
					setVerifiedStatus('notTried')
					reset()
				} else {
					console.log('이름이랑 매칭되는 유저가 없다')
					setPage(2)
					setVerifiedStatus('notTried')
					reset()
				}
			})
			.catch((res) => {
				console.log('catch했다')
				setPage(2)
			})
	}, [])

	if (page === 1) {
		return (
			<div className={styles.findWrapper}>
				<BackButton />
				<form className={styles.mainForm}>
					<div className={styles.title}>계정/비밀번호 찾기</div>
					<SelfVerification
						verifiedStatus={verifiedStatus}
						changeVerifiedStatus={setVerifiedStatus}
						onVerificationSuccess={handleVerificationSuccess}
						certification={() => certificationNice(returnURL)}
					/>
				</form>
				<button
					className={styles.nextButton}
					type="button"
					style={{
						backgroundColor: watchedAll.every(Boolean) ? '#1b1b1b' : 'white',
					}}
					disabled={!watchedAll.every(Boolean)}
					onClick={handleNext}>
					다음
				</button>
				{/*nice 서버에 submit할 form*/}
				<form
					name="form"
					id="form"
					action="https://nice.checkplus.co.kr/CheckPlusSafeModel/service.cb">
					<input type="hidden" id="m" name="m" value="service" />
					<input type="hidden" id="token_version_id" name="token_version_id" value="" />
					<input type="hidden" id="enc_data" name="enc_data" />
					<input type="hidden" id="integrity_value" name="integrity_value" />
					<input type="hidden" name="ReturnURL" value="" />
				</form>
			</div>
		)
	}
	if (page === 0) {
		return <UserFound page={page} setPage={setPage} />
	} else if (page === 2) {
		console.log('if page === 2까지 왔다')
		return <UserNotFound page={page} setPage={setPage} />
	}
}
