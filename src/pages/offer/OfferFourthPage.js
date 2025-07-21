import React from 'react'
import styles from './OfferFourthPage.module.scss'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'
import { useState } from 'react'

const OfferFourthPage = () => {
	const selectedCaddie = JSON.parse(sessionStorage.getItem('selectedCaddieData'))
	const [text, setText] = useState('')
	const [textAmount, setTextAmount] = useState(0)

	const prepareDataForSubmit = () => {
		const sessionData = JSON.parse(sessionStorage.getItem('offerThirdPageData'))
	}

	return (
		<div className={styles.suggestDefaultPageContainer}>
			<div className={styles.title}>제안하기</div>
			<CaddieDisplay caddie={selectedCaddie} alreadyOfferPage={true} />
			<div className={styles.progressBar}></div>
			<div className={styles.detailTitle}>간략 제안 메세지를 입력해주세요</div>
			<div className={styles.textWrapper}>
				<div className={styles.textTitle}>메세지</div>
				<textarea
					className={styles.textArea}
					placeholder="예: 김캐디님 김프로입니다. 프로필을 보고 캐디 제안드립니다. (500자 이내)"
					value={text}
					maxLength={500}
					onChange={(e) => {
						setText(e.target.value)
						setTextAmount(e.target.value.length)
					}}
				/>
				<div className={styles.textAmountContainer}>
					<div className={styles.textAmount}>{textAmount} / 500</div>
				</div>
			</div>
			<div className={styles.buttonContainer}>
				<button className={styles.goBackButton}>이전</button>
				<button
					className={`${styles.nextButton} ${textAmount === 0 ? styles.disabled : ''}`}>
					제안하기
				</button>
			</div>
		</div>
	)
}

export default OfferFourthPage
