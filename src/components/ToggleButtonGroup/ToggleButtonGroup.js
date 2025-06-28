import React from 'react'
import styles from './ToggleButtonGroup.module.scss'
// 사용법 :
// toggleFieldLabel : 선택 분야 제목 (ex 성별)
// toggleFieldLabel : 선택 분야를 저장할 변수 (ex gender) , gender안에 male 또는 female 값 저장
// toggleOption : [{label(남) : value(남자)}, {label(여) : value(여자)}]
// onChange : 다른쪽 버튼을 눌렀을때 실행할 함수

const ToggleButtonGroup = ({ toggleFieldLabel, toggleFieldVariable, toggleOption, onChange }) => {
	const onClick = (toggleFieldVariable, selected_option) => {
		if (toggleFieldVariable !== selected_option) {
			onChange(selected_option)
		}
	}

	return (
		<div>
			<div>{toggleFieldLabel}</div>
			<div className={styles.genderContainer}>
				<button
					className={`${styles.buttonGender} ${toggleFieldVariable === toggleOption[0].value ? styles.active : ''}`}
					onClick={() => onClick(toggleFieldVariable, toggleOption[0].value)}>
					{toggleOption[0].label}
				</button>
				<button
					className={`${styles.buttonGender} ${toggleFieldVariable === toggleOption[1].value ? styles.active : ''}`}
					onClick={() => onClick(toggleFieldVariable, toggleOption[1].value)}>
					{toggleOption[1].label}
				</button>
			</div>
		</div>
	)
}

export default ToggleButtonGroup
