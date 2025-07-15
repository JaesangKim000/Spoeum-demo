import React, { useState, useEffect } from 'react'
import { TourSection } from '../../components/TourSection'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AdvancedNavigationGuard } from '../../components/AdvancedNavigationGuard'
import styles from './SuggestSecondPage.module.scss'
const SuggestSecondPage = ({ API_ENDPOINT, ...props }) => {
	const BetterMatchingModal = ({ isOpen, onClose, onConfirm }) => {
		if (!isOpen) return null

		return (
			<div className={styles.modalOverlay}>
				<div className={styles.modalContent}>
					<div className={styles.modalTitle}>잠깐만요! 더 나은 매칭을 위해</div>
					<div className={styles.modalMessage}>
						대회를 지금 지정하면 지원자가 내 일정을
						<br />
						정확히 알고 지원할 수 있어 매칭 확률이 훨씬 높아져요.
					</div>
					<div className={styles.modalButtons}>
						<Link to="/" className={styles.modalButtonSecondary} onClick={onClose}>
							<div>다음에</div>
						</Link>
						<button className={styles.modalButtonPrimary} onClick={onConfirm}>
							대회 선택하기
						</button>
					</div>
				</div>
			</div>
		)
	}

	const [noToursForSelectedGender, setNoToursForSelectedGender] = useState(false)
	const [toursCheckedByChild, setToursCheckedByChild] = useState([])
	const ContractType = sessionStorage.getItem('JobPostContractType')
	const PeriodType = sessionStorage.getItem('JobPostPeriodType')
	const currentYear = JSON.parse(sessionStorage.getItem('JobPostCurrentYear'))

	const [isNextButtonDisabled, setIsNextButtonDisabled] = useState(true)
	const [isModalOpen, setIsModalOpen] = useState(false)
	const navigate = useNavigate()

	useEffect(() => {
		if (ContractType === 'long') {
			setIsNextButtonDisabled(toursCheckedByChild.length < 2)
		} else {
			setIsNextButtonDisabled(toursCheckedByChild.length === 0)
		}
		sessionStorage.setItem('JobPostSelectedTours', JSON.stringify(toursCheckedByChild))
	}, [toursCheckedByChild])

	const handleSelectedToursFromChild = (selectedIds) => {
		setToursCheckedByChild(selectedIds)
	}

	const handleLaterButtonClick = (e) => {
		e.preventDefault()
		setIsModalOpen(true)
	}

	const handleModalClose = () => {
		setIsModalOpen(false)
		sessionStorage.setItem('JobPostSelectedTours', JSON.stringify([]))
	}

	const handleModalConfirm = () => {
		setIsModalOpen(false)
	}

	const handleNoToursAvailable = (isNoTours) => {
		setNoToursForSelectedGender(isNoTours)
	}

	const renderTourSection = () => {
		if (ContractType === 'short') {
			return (
				<AdvancedNavigationGuard>
					<div className="body">
						<TourSection
							API_ENDPOINT={API_ENDPOINT}
							TourCount={false}
							selectOnlyOne={true}
							onSelectedToursChange={handleSelectedToursFromChild}
							onNoToursAvailable={handleNoToursAvailable}
							year={currentYear}
						/>
						<div className={styles.nextSelectButtons}>
							<Link to="/suggest/SuggestDefaultPage">
								<div className={styles.before}>이전</div>
							</Link>
							<Link
								to="/"
								onClick={(e) => isNextButtonDisabled && e.preventDefault()}>
								<div
									className={
										isNextButtonDisabled
											? `${styles.next} ${styles.disabledLink}`
											: styles.next
									}>
									다음
								</div>
							</Link>
						</div>
					</div>
				</AdvancedNavigationGuard>
			)
		} else if (ContractType === 'long') {
			return (
				<AdvancedNavigationGuard>
					<div className={styles.body}>
						<TourSection
							API_ENDPOINT={API_ENDPOINT}
							TourCount={true}
							selectOnlyOne={false}
							onSelectedToursChange={handleSelectedToursFromChild}
							onNoToursAvailable={handleNoToursAvailable}
							year={currentYear}
						/>
						<div className={styles.nextSelectButtons}>
							<Link to="/suggest/SuggestDefaultPage">
								<div className={styles.before}>이전</div>
							</Link>
							<Link
								to="/"
								onClick={(e) => isNextButtonDisabled && e.preventDefault()}>
								<div
									className={
										isNextButtonDisabled
											? `${styles.next} ${styles.disabledLink}`
											: styles.next
									}>
									다음
								</div>
							</Link>
						</div>
					</div>
				</AdvancedNavigationGuard>
			)
		} else if (ContractType === 'period') {
			return (
				<AdvancedNavigationGuard>
					<div className={styles.body}>
						<TourSection
							API_ENDPOINT={API_ENDPOINT}
							TourCount={true}
							selectOnlyOne={false}
							onSelectedToursChange={handleSelectedToursFromChild}
							onNoToursAvailable={handleNoToursAvailable}
							year={currentYear}
						/>
						<div className={styles.nextSelectButtons}>
							<Link to="/" onClick={handleLaterButtonClick}>
								<div className={styles.skip}>다음에 할게요</div>
							</Link>
							<Link
								to="/"
								onClick={(e) => isNextButtonDisabled && e.preventDefault()}>
								<div
									className={
										isNextButtonDisabled
											? `${styles.next} ${styles.disabledLink}`
											: styles.next
									}>
									다음
								</div>
							</Link>
						</div>
					</div>
				</AdvancedNavigationGuard>
			)
		}
	}

	return (
		<div className={styles.suggestSecondPageContainer}>
			<div className={styles.title}>제안하기</div>
			<div className={styles.progressBar}></div>
			{renderTourSection()}
			<BetterMatchingModal
				isOpen={isModalOpen}
				onClose={handleModalClose}
				onConfirm={handleModalConfirm}
			/>
		</div>
	)
}

export default SuggestSecondPage
