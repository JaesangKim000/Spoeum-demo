import React from 'react'
import styles from './HomeToggleButtonGroup.module.scss'
// 사용법 :
// toggleFieldLabel : 선택 분야 제목 (ex 성별)
// toggleFieldVariable : 선택 분야를 저장할 변수 (ex gender) , gender안에 male 또는 female 값 저장
// toggleOption : [{label(남) : value(남자)}, {label(여) : value(여자)}]
// onChange : 다른쪽 버튼을 눌렀을때 실행할 함수

const HomeToggleButtonGroup = ({ numberOfContractWaiting = 0, numberOfPaymentWaiting = 0 }) => {
	return (
		<div className={styles['status-button-wrapper']}>
			<div className={styles['status-button']}>
				<span className={styles['label']}>계약대기</span>
				<span className={styles['value']}>{numberOfContractWaiting}</span>
			</div>
			<div className={styles['status-button']}>
				<span className={styles['label']}>입금대기</span>
				<span className={styles['value']}>{numberOfPaymentWaiting}</span>
			</div>
			<div className={styles['interest-button']}>
				<span className={styles['label']}>관심인재</span>
				<span className={styles['icon']}>
					<img src="/images/star.png" style={{ width: '16px', height: '16px' }} />
				</span>
			</div>
		</div>
	)
}
export default HomeToggleButtonGroup
