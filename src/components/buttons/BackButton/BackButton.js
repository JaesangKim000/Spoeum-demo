import { useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/16/solid'
import styles from './BackButton.module.scss'

export default function BackButton({ fallback = '/' }) {
	const navigate = useNavigate()

	const handleBack = () => {
		if (window.history.length > 1) {
			navigate(-1) // 브라우저 히스토리 한 칸 뒤로
		} else {
			navigate(fallback, { replace: true }) // 히스토리가 없으면 지정한 경로로
		}
	}

	return (
		<button type="button" onClick={handleBack} className={styles.backBtn}>
			<ArrowLeftIcon style={{ width: '14px', height: '14px', color: '#A0A0A0' }} />
			{'    '}
			<span>뒤로</span>
		</button>
	)
}
