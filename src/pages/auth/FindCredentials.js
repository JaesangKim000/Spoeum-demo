import { useState, useCallback } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import styles from './FindCredentials.module.scss'
import SelfVerification from '../signup/components/SelfVerification/SelfVerification'
import { certificationNice } from '../../utils'
import { set } from 'lodash'
import BackButton from '../../components/buttons/BackButton/BackButton'

export const FindCredentials = () => {
	const [page, setPage] = useState(0)
	const { setValue, control } = useForm()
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
				type="submit"
				style={{
					backgroundColor: watchedAll.every(Boolean) ? '#1b1b1b' : 'white',
				}}
				disabled={!watchedAll.every(Boolean)}>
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
