import styles from './PaymentManageDetailPage.module.scss'
import { useEffect, useState } from 'react'
import PaymentStatus from '../../components/paymentStatus/paymentStatus'
import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import TourDisplay from '../../components/tourDisplay/TourDisplay'
import CaddieBriefDisplay from '../../components/CaddieBriefDisplay/CaddieBriefDisplay'
import DepositDefaultModal from './DepositDefaultModal'

const PaymentManageDetailPage = () => {
	const [item, setItem] = useState(null)
	const [statusDetailText, setStatusDetailText] = useState('')
	const navigate = useNavigate()
	const [isPeriodContract, setIsPeriodContract] = useState(false)
	const [isDepositDefaultModalOpen, setIsDepositDefaultModalOpen] = useState(false)

	const formatNumber = (num) => {
		if (!num) return '0'
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}

	useEffect(() => {
		if (item) {
			if (item.status === '정산전') {
				setStatusDetailText('대회 상금과 용역비 등 총액을 아직 계산하기 전이에요')
			} else if (item.status === '입금대기') {
				setStatusDetailText('정산금액이 나왔어요. 입금하기를 눌러 입금해주세요!')
			} else if (item.status === '입금완료') {
				setStatusDetailText('입금이 성공적으로 완료되었어요. 곧 캐디에게 지급됩니다!')
			} else if (item.status === '지급완료') {
				setStatusDetailText('캐디에게 지급이 완료되었어요!')
			}
		}
	}, [item])

	useEffect(() => {
		if (item) {
			if (item.title.includes('기간계약')) {
				setIsPeriodContract(true)
			}
		}
	}, [item])

	const handleGoBack = () => {
		sessionStorage.removeItem('paymentManageItem')
		navigate('/test/PaymentManageDefaultPage')
	}

	useEffect(() => {
		const item = JSON.parse(sessionStorage.getItem('paymentManageItem'))
		console.log('item : ', item)
		setItem(item)
	}, [])

	return (
		<div className={styles.paymentManageDetailPage}>
			{isDepositDefaultModalOpen && (
				<DepositDefaultModal
					item={item}
					onClose={() => setIsDepositDefaultModalOpen(false)}
				/>
			)}
			<div className={styles.goBackWrapper}>
				<div className={styles.goBackContainer} onClick={handleGoBack}>
					<ArrowLeftIcon className={styles.goBackIcon} />
					<span className={styles.goBackText}>뒤로</span>
				</div>
			</div>
			<span className={styles.statusTitle}>정산현황</span>
			{item && <PaymentStatus status={item.status} />}
			<span className={styles.statusDetailText}>{statusDetailText}</span>
			{item && (
				<TourDisplay
					tourName={item.title}
					caddieName={item.caddieName}
					tourDate={item.tourDate}
				/>
			)}
			<div className={styles.space_1}></div>
			{item && <CaddieBriefDisplay data={item} />}
			<div className={styles.space_2}></div>
			<div className={styles.adjustContentWrapper}>
				<div className={styles.adjustContentHeader}>
					<div className={styles.adjustContentHeaderleft}>
						<span className={styles.adjustContentTitle}>정산내역</span>
						{item && item.status !== '정산전' && (
							<span className={styles.adjustDetail}>자세히 보기</span>
						)}
					</div>
					<div className={styles.adjustContentHeaderRight}>
						{item && item.status === '정산전' && (
							<span className={styles.beforeAdjust}>정산전</span>
						)}
						{item && item.status === '입금대기' && (
							<button
								className={styles.depositButton}
								onClick={() => setIsDepositDefaultModalOpen(true)}>
								입금하기
							</button>
						)}
						{item && item.status === '입금완료' && (
							<span className={styles.depositFinished}>입금완료</span>
						)}
						{item && item.status === '지급완료' && (
							<span className={styles.paymentFinished}>지급완료</span>
						)}
					</div>
				</div>
				{item && item.status === '정산전' && (
					<>
						<div className={styles.adjustContentBody_1}>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>총상금</span>
								<span className={styles.adjustContentBodyLayerValue}>-</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>실수령액</span>
								<span className={styles.adjustContentBodyLayerValue}>-</span>
							</div>
						</div>
						<div className={styles.adjustContentBody_2}>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>주급</span>
								<span className={styles.adjustContentBodyLayerValue}>-</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>인센티브</span>
								<span className={styles.adjustContentBodyLayerValue}>-</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>수수료</span>
								<span className={styles.adjustContentBodyLayerValue}>-</span>
							</div>
						</div>
						<div className={styles.totalAmountContainer}>
							<span className={styles.totalAmountLabel}>총지급액</span>
							<span className={styles.totalAmountValue}>-</span>
						</div>
					</>
				)}
				{item && item.status === '입금대기' && isPeriodContract && (
					<>
						<div className={styles.adjustContentBody_1}>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>
									기간급여액
								</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.periodSalary
										? formatNumber(item?.contractPayment?.periodSalary) + ' 원'
										: '-'}
								</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>수수료</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.proCommission
										? formatNumber(item?.contractPayment?.proCommission) + ' 원'
										: '-'}
								</span>
							</div>
						</div>
						<div className={styles.totalAmountContainer}>
							<span className={styles.totalAmountLabel}>총지급액</span>
							<span className={styles.totalAmountValue}>
								{item?.contractPayment?.proTotalPayment
									? formatNumber(item?.contractPayment?.proTotalPayment) + ' 원'
									: '-'}
							</span>
						</div>
					</>
				)}
				{item && item.status === '입금대기' && !isPeriodContract && (
					<>
						<div className={styles.adjustContentBody_1}>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>총상금</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.totalPrize
										? formatNumber(item?.contractPayment?.totalPrize) + ' 원'
										: '-'}
								</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>실수령액</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.totalPayment
										? formatNumber(item?.contractPayment?.totalPayment) + ' 원'
										: '-'}
								</span>
							</div>
						</div>
						<div className={styles.adjustContentBody_2}>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>주급</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.weeklySalary
										? formatNumber(item?.contractPayment?.weeklySalary) + ' 원'
										: '-'}
								</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>인센티브</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.incentive
										? formatNumber(item?.contractPayment?.incentive) + ' 원'
										: '-'}
								</span>
							</div>
							<div className={styles.adjustContentBodyLayer}>
								<span className={styles.adjustContentBodyLayerLabel}>수수료</span>
								<span className={styles.adjustContentBodyLayerValue}>
									{item?.contractPayment?.proCommission
										? formatNumber(item?.contractPayment?.proCommission) + ' 원'
										: '-'}
								</span>
							</div>
						</div>
						<div className={styles.totalAmountContainer}>
							<span className={styles.totalAmountLabel}>총지급액</span>
							<span className={styles.totalAmountValue}>
								{item?.contractPayment?.proTotalPayment
									? formatNumber(item?.contractPayment?.proTotalPayment) + ' 원'
									: '-'}
							</span>
						</div>
					</>
				)}
			</div>
		</div>
	)
}

export default PaymentManageDetailPage
