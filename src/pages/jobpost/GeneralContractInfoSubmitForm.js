import React from 'react'
import styles from './GeneralContractInfoSubmitForm.module.scss'
import { useForm } from 'react-hook-form'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import { useForm } from 'react-hook-form'
import SimpleInputController from '../../components/SimpleInput/SimpleInputController'

const GeneralContractInfoSubmitForm = () => {
	return (
		<div className={styles.generalContractInfoSubmitFormWrapper}>
			<span className={styles.generalContractInfoSubmitFormTitle}>
				계약 정보를 작성해주세요
			</span>
			<div className={styles.generalContractInfoSubmitFormContainer}>
				<div className={styles.applyTax}>
					<ToggleButtonGroupController
						control={control}
						name="local.applyTax"
						toggleFieldLabel="임금 세금 포함 여부"
						toggleOption={applyTaxOption}
						rules={{ required: '임금 세금포함여부 골라주세요' }}
					/>
				</div>
				<div className={styles.payPeriod}>
					<ToggleButtonGroupController
						control={control}
						name="local.payPeriod"
						toggleFieldLabel="임금 지급 주기"
						toggleOption={payPeriodOption}
						rules={{ required: '임금 지급 주기 골라주세요' }}
					/>
				</div>
				<div className={styles.cutPass}>
					<SimpleInputController
						control={control}
						name="local.cutPass"
						rules={{ required: '컷 통과 금액을 입력해주세요' }}
						inputLabel="컷통과"
						inputPlaceholder="컷 통과시 지급할 금액을 입력해주세요"
						onChange={handlePriceInputChange}
					/>
				</div>
				<div className={styles.cutOut}>
					<SimpleInputController
						control={control}
						name="local.cutOut"
						rules={{ required: '컷 탈락 금액을 입력해주세요' }}
						inputLabel="컷탈락"
						inputPlaceholder="컷 탈락시 지급할 금액을 입력해주세요"
						onChange={handlePriceInputChange}
					/>
				</div>
				<div className={styles.incentive}>
					인센티브
					<button type="button" onClick={handleModalOpen}>
						입력하기
					</button>
				</div>
				<Controller
					name="local.incentiveSettings"
					control={control}
					rules={{
						validate: (value) =>
							value && value.length > 0 ? true : '인센티브 설정을 입력해주세요.',
					}}
					render={({ field }) => <input type="hidden" {...field} />}
				/>
				{activeData?.incentiveSettings && activeData?.incentiveSettings.length > 0 && (
					<div className={styles.incentiveDisplaySection}>
						{activeData.incentiveSettings.map((setting) => {
							if (setting.percentage === null && setting.end === null) return null
							const displayRank =
								setting.id === 1
									? '우승 '
									: setting.start +
										(setting.end !== null ? ` ~ ${setting.end} ` : '~ ')
							const displayPercentage =
								setting.percentage !== null ? `${setting.percentage}%` : '미입력'
							return (
								<div key={setting.id} className={styles.incentiveDisplayItem}>
									<span>{displayRank}</span>
									<span>: {displayPercentage}</span>
								</div>
							)
						})}
					</div>
				)}
				<div className={styles.sponsorCap}>
					<ToggleButtonGroupController
						control={control}
						name="local.sponsorCap"
						toggleFieldLabel="선수 스폰서 모자 착용"
						toggleOption={sponsorCapOption}
					/>
				</div>
			</div>
		</div>
	)
}

export default GeneralContractInfoSubmitForm
