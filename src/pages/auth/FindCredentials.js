import React from 'react'
import styles from './FindCredentials.module.scss'
import SelfVerification from '../signup/components/SelfVerification/SelfVerification'

export const FindCredentials = () => {
	return (
		<form classname={styles.findWrapper}>
			<SelfVerification
				verifiedStatus={verifiedStatus}
				changeVerifiedStatus={setVerifiedStatus}
				onVerificationSuccess={handleVerificationSuccess}
				certification={() => certificationNice(returnURL)}></SelfVerification>
			<div>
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
		</form>
	)
}
