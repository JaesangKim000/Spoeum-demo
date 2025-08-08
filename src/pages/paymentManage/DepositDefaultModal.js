import React from 'react'
import styles from './DepositDefaultModal.module.scss'
import { ChevronUpIcon } from '@heroicons/react/24/solid'
import { ChevronDownIcon } from '@heroicons/react/24/solid'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuthStatus } from '../../utils'

const DepositDefaultModal = ({ item, onClose }) => {
	const [authStatus] = useAuthStatus()
	const [isDropdownOpen, setIsDropdownOpen] = useState(false)
	const [selectedBank, setSelectedBank] = useState('은행을 선택해주세요.')

	const [depositDeadline, setDepositDeadline] = useState('-')
	const [depositAccountNumber, setDepositAccountNumber] = useState('-')
	const [depositAmount, setDepositAmount] = useState('-')
	const [bankSelected, setBankSelected] = useState(false)
	const [pageIndex, setPageIndex] = useState(1)
	const API_URL = process.env.REACT_APP_API_ENDPOINT

	useEffect(() => {
		console.log('item received at modal : ', item)
	}, [item])

	useEffect(() => {
		console.log('authStatus from modal : ', authStatus)
	}, [authStatus])

	// 모달이 마운트될 때 body 스크롤 막기
	useEffect(() => {
		document.body.style.overflow = 'hidden'

		// 컴포넌트가 언마운트될 때 body 스크롤 복원
		return () => {
			document.body.style.overflow = 'unset'
		}
	}, [])

	const createDepositAccountNumber = async () => {
		const params = {
			userName: authStatus?.user?.name,
			userPhone: authStatus?.user?.phone,
			tourData: item.title,
			bankId: selectedBank.code,
			amount: item?.contractPayment?.proTotalPayment,
		}
		console.log('params from createDepositAccountNumber : ', params)
		try {
			const response = await axios.get(`${API_URL}/payment/bankNumbering`, {
				params: {
					userName: authStatus?.user?.name,
					userPhone: authStatus?.user?.phone,
					tourData: item.title,
					bankId: bankList.find((bank) => bank.name === selectedBank)?.code,
					amount: item?.contractPayment?.proTotalPayment,
				},
			})
			console.log('response from createDepositAccountNumber : ', response)
		} catch (error) {
			console.log(error)
		}
	}

	const handleItemClick = async (bank) => {
		setSelectedBank(bank.name)
		setIsDropdownOpen(false)
		setBankSelected(true)
		// createDepositAccountNumber()
	}

	const handleGoBackButtonClick = () => {
		setPageIndex(1)
		setBankSelected(false)
		setSelectedBank('은행을 선택해주세요.')
	}

	const handleNextButtonClick = async () => {
		setPageIndex(2)
		await createDepositAccountNumber()
	}

	const handleConfirmButtonClick = () => {
		onClose()
		console.log('handleConfirmButtonClick')
	}

	const bankList = [
		{ name: 'IBK기업은행', value: 'IBK기업은행', code: '003' },
		{ name: 'KB국민은행', value: 'KB국민은행', code: '004' },
		{ name: 'NH농협은행', value: 'NH농협은행', code: '011' },
		{ name: '우리은행', value: '우리은행', code: '020' },
		{ name: 'SC제일은행', value: 'SC제일은행', code: '023' },
		{ name: 'iM뱅크(대구은행)', value: 'iM뱅크(대구은행)', code: '031' },
		{ name: '부산은행', value: '부산은행', code: '032' },
		{ name: '광주은행', value: '광주은행', code: '034' },
		{ name: '경남은행', value: '경남은행', code: '045' },
		{ name: '새마을금고', value: '새마을금고', code: '039' },
		{ name: '우체국', value: '우체국', code: '071' },
		{ name: '하나은행(KEB하나은행)', value: '하나은행(KEB하나은행)', code: '081' },
		{ name: '신한은행', value: '신한은행', code: '088' },
		{ name: '케이뱅크', value: '케이뱅크', code: '089' },
	]

	return (
		<div className={styles.depositDefaultModalOverlay}>
			<div className={styles.depositDefaultModalContainer}>
				{pageIndex === 1 && (
					<>
						<div className={styles.depositDefaultModalTitle}>입금하기</div>
						<div className={styles.selectBankContainer}>
							<div className={styles.selectBankTitle}>입금 은행</div>
							<div
								className={styles.bankDropdownContainer}
								onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
								<div className={styles.selectedBankName}>{selectedBank}</div>
								{!isDropdownOpen && (
									<ChevronDownIcon className={styles.chevronDownIcon} />
								)}
								{isDropdownOpen && (
									<ChevronUpIcon className={styles.chevronUpIcon} />
								)}
								{isDropdownOpen && (
									<div className={styles.bankDropdownList}>
										{bankList.map((bank) => (
											<div
												key={bank.code}
												className={styles.bankDropdownItem}
												onClick={() => handleItemClick(bank)}>
												{bank.name}
											</div>
										))}
									</div>
								)}
							</div>
						</div>
						{/* <div className={styles.depositAccountNumber}>
							<div className={styles.depositAccountNumberTitle}>입금 계좌</div>
							<div className={styles.depositAccountNumberValue}>
								{depositAccountNumber}
							</div>
						</div>
						<div className={styles.depositDeadline}>
							<div className={styles.depositDeadlineTitle}>입금 기한</div>
							<div className={styles.depositDeadlineValue}>{depositDeadline}</div>
						</div>
						<div className={styles.depositAmount}>
							<div className={styles.depositAmountTitle}>입금 금액</div>
							<div className={styles.depositAmountValue}>{depositAmount}</div>
						</div> */}
						{/* <div className={styles.depositDetail}>
							위 기한 내에 입금이 완료되지 않으면 <br />
							서비스 이용에 제한이 있을 수 있습니다.
						</div> */}
						<div className={styles.buttonContainer}>
							<div className={styles.cancelButton} onClick={onClose}>
								취소
							</div>
							<div
								onClick={() => handleNextButtonClick()}
								className={`${styles.depositButton} ${
									!bankSelected ? styles.depositButtonDisabled : ''
								}`}>
								다음
							</div>
						</div>
					</>
				)}
				{pageIndex === 2 && (
					<>
						<div className={styles.depositDefaultModalTitle}>입금하기</div>
						{/* <div className={styles.selectBankContainer}>
							<div className={styles.selectBankTitle}>입금 은행</div>
							<div
								className={styles.bankDropdownContainer}
								onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
								<div className={styles.selectedBankName}>{selectedBank}</div>
								{!isDropdownOpen && (
									<ChevronDownIcon className={styles.chevronDownIcon} />
								)}
								{isDropdownOpen && (
									<ChevronUpIcon className={styles.chevronUpIcon} />
								)}
								{isDropdownOpen && (
									<div className={styles.bankDropdownList}>
										{bankList.map((bank) => (
											<div
												key={bank.code}
												className={styles.bankDropdownItem}
												onClick={() => handleItemClick(bank)}>
												{bank.name}
											</div>
										))}
									</div>
								)}
							</div>
						</div> */}
						<div className={styles.depositAccountBank}>
							<div className={styles.depositAccountBankTitle}>입금 은행</div>
							<div className={styles.depositAccountBankValue}>{selectedBank}</div>
						</div>
						<div className={styles.depositAccountNumber}>
							<div className={styles.depositAccountNumberTitle}>입금 계좌</div>
							<div className={styles.depositAccountNumberValue}>
								{depositAccountNumber}
							</div>
						</div>
						<div className={styles.depositDeadline}>
							<div className={styles.depositDeadlineTitle}>입금 기한</div>
							<div className={styles.depositDeadlineValue}>{depositDeadline}</div>
						</div>
						<div className={styles.depositAmount}>
							<div className={styles.depositAmountTitle}>입금 금액</div>
							<div className={styles.depositAmountValue}>{depositAmount}</div>
						</div>
						<div className={styles.depositDetail}>
							위 기한 내에 입금이 완료되지 않으면 <br />
							서비스 이용에 제한이 있을 수 있습니다.
						</div>
						<div className={styles.buttonContainer}>
							<div
								className={styles.cancelButton}
								onClick={() => handleGoBackButtonClick()}>
								취소
							</div>
							<div
								onClick={() => handleConfirmButtonClick()}
								className={`${styles.depositButton}`}>
								확인
							</div>
						</div>
					</>
				)}
			</div>
		</div>
	)
}

export default DepositDefaultModal
