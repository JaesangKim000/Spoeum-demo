import styles from './MyInfo.module.scss'
import { ChevronRightIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'
import { sessionData } from '../../utils/sessionData'
import { navigateWithSession } from '../../utils/navigateWithSession'

export const MyInfo = () => {
	const navigate = useNavigate()
	return (
		<div className={styles.myInfoWrapper}>
			<div className={styles.myInfoLabel}>
				<span className={styles.myInfoTitle}>내정보</span>
				<span className={styles.explain}>내 정보를 확인하고 관리해보세요</span>
			</div>
			<div className={styles.myInfoMenu}>
				<div
					className={styles.infoOption}
					onClick={() =>
						navigateWithSession(
							navigate,
							'sessionData',
							sessionData,
							'/myinfo/basicinfo',
						)
					}>
					<span className={styles.optionTitle}>
						<span className={styles.optionLabel}>기본 정보</span>
						<span className={styles.optionExplain}>계정, 연락처, 서비스 동의 등</span>
					</span>
					<ChevronRightIcon style={{ width: '16px', height: '16px', color: '#A0A0A0' }} />
				</div>
				<div
					className={styles.infoOption}
					onClick={() =>
						navigateWithSession(navigate, 'sessionData', sessionData, '/myinfo/proinfo')
					}>
					<span className={styles.optionTitle}>
						<span className={styles.optionLabel}>선수 정보</span>
						<span className={styles.optionExplain}>영문명, 회원번호, 스폰서 등</span>
					</span>
					<ChevronRightIcon style={{ width: '16px', height: '16px', color: '#A0A0A0' }} />
				</div>
				<div className={styles.infoOption}>
					<span className={styles.optionLabel}>선호 계약 정보</span>
					<ChevronRightIcon style={{ width: '16px', height: '16px', color: '#A0A0A0' }} />
				</div>
				<div className={styles.infoOption}>
					<span className={styles.optionLabel}>출전 예정 대회</span>
					<ChevronRightIcon style={{ width: '16px', height: '16px', color: '#A0A0A0' }} />
				</div>
				<div className={styles.infoOption}>
					<span className={styles.optionLabel}>계정 위임 에이전시</span>
					<ChevronRightIcon style={{ width: '16px', height: '16px', color: '#A0A0A0' }} />
				</div>
			</div>
		</div>
	)
}
