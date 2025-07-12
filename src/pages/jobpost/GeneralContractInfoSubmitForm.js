import React, { useState, useEffect, useRef } from 'react'
import styles from './GeneralContractInfoSubmitForm.module.scss'
import { useForm, Controller } from 'react-hook-form'
import ToggleButtonGroupController from '../../components/ToggleButtonGroup/ToggleButtonGroupController'
import SimpleInputController from '../../components/simpleInput/SimpleInputController'
import IncentiveModal from '../onboarding/IncentiveModal'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const GeneralContractInfoSubmitForm = () => {
	const { control, handleSubmit, watch, setValue } = useForm({
		defaultValues: {
			general: {
				applyTax: 'exclude', // 세전 (왼쪽 버튼)
				payPeriod: 'weekly', // 주급 (왼쪽 버튼)
				sponsorCap: true, // 착용 (왼쪽 버튼)
				overseasTour: false, // 해외 대회 포함 여부 (왼쪽 버튼)
				overseasSupport: 0, // 해외대회 지원 항목
			},
		},
	})
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)
	const [isDropdownItemSelected, setIsDropdownItemSelected] = useState(false)
	const dropdownRef = useRef(null)

	// 토글 옵션들
	const applyTaxOption = [
		{ value: 'exclude', label: '세전' },
		{ value: 'include', label: '세후' },
	]

	const payPeriodOption = [
		{ value: 'weekly', label: '주급' },
		{ value: 'oneTime', label: '일시불' },
	]

	const sponsorCapOption = [
		{ value: true, label: '착용' },
		{ value: false, label: '미착용' },
	]

	const overseasTourOption = [
		{ value: false, label: '미포함(국내만)' },
		{ value: true, label: '해외대회 포함' },
	]

	const overseasSupportOptions = [
		{ value: 0, label: '미지원' },
		{ value: 10, label: '10%' },
		{ value: 30, label: '30%' },
		{ value: 50, label: '50%' },
		{ value: 70, label: '70%' },
		{ value: 90, label: '90%' },
		{ value: 100, label: '100%' },
	]

	// 드롭다운 토글 함수
	const toggleDropdown = () => {
		setIsDropdownOpen((prev) => !prev)
	}

	// 드롭다운 아이템 선택 함수
	const handleItemSelect = (e, value) => {
		console.log('value', value)
		e.stopPropagation()
		setValue('general.overseasSupport', value)
		setIsDropdownItemSelected(true)
		setIsDropdownOpen(false)
	}

	// 현재 폼 데이터
	const activeData = watch('general')
	const isOverseasTour = watch('general.overseasTour')
	const overseasSupport = watch('general.overseasSupport')

	// 가격 입력 처리 함수
	const handlePriceInputChange = (value) => {
		// 숫자만 입력받도록 처리
		const numericValue = value.replace(/[^0-9]/g, '')
		return numericValue
	}

	// 모달 열기 함수
	const handleModalOpen = () => {
		setIsModalOpen(true)
	}

	// 드롭다운 외부 클릭 감지
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setIsDropdownOpen(false)
			}
		}

		if (isDropdownOpen) {
			document.addEventListener('mousedown', handleClickOutside)
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside)
		}
	}, [isDropdownOpen])

	// 폼 제출 처리
	const onSubmit = (data) => {
		console.log('폼 데이터:', data)
		// 여기에 제출 로직 추가
	}

	return (
		<div className={styles.generalContractInfoSubmitFormWrapper}>
			<span className={styles.generalContractInfoSubmitFormTitle}>
				계약 정보를 작성해주세요
			</span>
			<form
				onSubmit={handleSubmit(onSubmit)}
				className={styles.generalContractInfoSubmitFormContainer}>
				<div className={styles.applyTax}>
					<ToggleButtonGroupController
						control={control}
						name="general.applyTax"
						toggleFieldLabel="임금 세금 포함 여부"
						toggleOption={applyTaxOption}
						styleMode={styles}
						rules={{ required: '임금 세금포함여부 골라주세요' }}
					/>
				</div>
				<div className={styles.payPeriod}>
					<ToggleButtonGroupController
						control={control}
						name="general.payPeriod"
						toggleFieldLabel="임금 지급 주기"
						toggleOption={payPeriodOption}
						styleMode={styles}
						rules={{ required: '임금 지급 주기 골라주세요' }}
					/>
				</div>
				<div className={styles.periodSalary}>
					<SimpleInputController
						control={control}
						name="general.periodSalary"
						rules={{ required: '기간급여액을 입력해주세요' }}
						inputLabel="기간급여액"
						inputPlaceholder="기간급여액을 입력해주세요"
						onChange={handlePriceInputChange}
					/>
				</div>
				<div className={styles.incentive}>
					<span>인센티브</span>
					<button type="button" onClick={handleModalOpen}>
						입력하기
					</button>
				</div>

				<Controller
					name="general.incentiveSettings"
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
									? '우승 : '
									: setting.start +
										(setting.end !== null ? ` ~ ${setting.end} :  ` : '~ ')
							const displayPercentage =
								setting.percentage !== null ? `  ${setting.percentage}%` : '미입력'
							return (
								<div key={setting.id} className={styles.incentiveDisplayItem}>
									<div>{displayRank}</div>

									<div>{displayPercentage}</div>
								</div>
							)
						})}
					</div>
				)}
				<div className={styles.overseasTour}>
					<ToggleButtonGroupController
						control={control}
						name="general.overseasTour"
						toggleFieldLabel="해외 대회 포함 여부"
						toggleOption={overseasTourOption}
						styleMode={styles}
					/>
				</div>
				{isOverseasTour && (
					<div className={styles.overSeasSupport}>
						<div className={styles.overSeasSupportTitle}>해외대회 지원 항목</div>
						<div className={styles.overSeasSupportContainer} ref={dropdownRef}>
							<div
								className={styles.overSeasSupportDropDownInput}
								// ref={dropdownRef}
								onClick={toggleDropdown}
								role="button"
								aria-haspopup="listbox"
								aria-expanded={isDropdownOpen}>
								{!isDropdownItemSelected ? (
									<span className={styles.overSeasSupportDropDownPlaceholder}>
										해외대회 지원 항목을 선택해주세요
									</span>
								) : (
									<span className={styles.overSeasSupportDisplay}>
										{overseasSupport === 0 ? '미지원' : overseasSupport + '%'}
									</span>
								)}
								<ChevronDownIcon className={styles.dropDownArrow} />
							</div>
							{isDropdownOpen && (
								<ul
									className={`${styles.dropDownList} ${isDropdownOpen ? styles.dropDownListOpened : styles.dropDownListClosed}`}>
									{overseasSupportOptions.map((option) => (
										<li
											key={option.value}
											className={styles.dropDownListItem}
											onClick={(e) => handleItemSelect(e, option.value)}>
											{option.label}
										</li>
									))}
								</ul>
							)}
						</div>
						{/* <div
							className={styles.overSeasSupportDropDownInput}
							ref={dropdownRef}
							onClick={toggleDropdown}
							role="button"
							aria-haspopup="listbox"
							aria-expanded={isDropdownOpen}>
							{!isDropdownItemSelected ? (
								<span className={styles.overSeasSupportDropDownPlaceholder}>
									해외대회 지원 항목을 선택해주세요
								</span>
							) : (
								<span className={styles.overSeasSupportDisplay}>
									{overseasSupport}
								</span>
							)}
							<ChevronDownIcon className={styles.dropDownArrow} />
						</div>
						{isDropdownOpen && (
							<ul
								className={`${styles.dropDownList} ${isDropdownOpen ? styles.dropDownListOpened : styles.dropDownListClosed}`}>
								{overseasSupportOptions.map((option) => (
									<li
										key={option.value}
										className={styles.dropDownListItem}
										onClick={(e) => handleItemSelect(e, option.value)}>
										{option.label}
									</li>
								))}
							</ul>
						)} */}
					</div>
				)}
				<div className={styles.sponsorCap}>
					<ToggleButtonGroupController
						control={control}
						name="general.sponsorCap"
						toggleFieldLabel="선수 스폰서 모자 착용"
						toggleOption={sponsorCapOption}
						styleMode={styles}
					/>
				</div>
				{/* 제출 버튼 */}
				<div className={styles.submitButtonContainer}>
					<button type="submit" className={styles.submitButton}>
						계약 정보 저장
					</button>
				</div>
			</form>

			{/* 인센티브 모달 */}
			<IncentiveModal
				isModalOpen={isModalOpen}
				onFinish={(incentiveTaxOption, incentiveSettings) => {
					setValue('general.incentiveSettings', incentiveSettings)
					setIsModalOpen(false)
				}}
				onReturn={() => setIsModalOpen(false)}
				initialSettings={activeData?.incentiveSettings}
			/>
		</div>
	)
}

export default GeneralContractInfoSubmitForm
