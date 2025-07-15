import styles from './SearchBar.module.scss'
import '../../home/Home.scss'
import { useState, useRef, useEffect } from 'react'
import { MagnifyingGlassIcon, ArrowRightCircleIcon } from '@heroicons/react/24/solid'

const getList = () => {
	//서버에서 캐디 리스트를 가져오는 로직
}
export const SearchBar = () => {
	const inputRef = useRef(null)
	const [query, setQuery] = useState('')
	const [focused, setFocused] = useState(false)
	const [showInputBox, setShowInputBox] = useState(false)
	const [btnRef, setBtnRef] = useState(false)
	const [showBasicList, setShowBasicList] = useState(true)

	useEffect(() => {
		if (showInputBox && inputRef.current) {
			inputRef.current.focus()
		}
		/*
		if (showBasicList) {
			basicList()
		}
		*/
	}, [showInputBox])
	const handleToggle = () => {
		if (showInputBox) {
			getList()
		}
		setShowInputBox(!showInputBox)
		setFocused(false)
	}

	const handleSubmit = () => {
		getList()
		setFocused(false)
	}

	return (
		<div className={styles.searchBox}>
			<div className={styles.upperTitle}>
				<span className={styles.upBox}>
					<span className={styles.boxLabel}>인재탐색</span>
					<span className={styles.subtitle}>우승을 앞당기는 대회 메이트 찾기</span>
				</span>
				{btnRef ? (
					<span
						className={styles.btnGrayBorder}
						onClick={() => {
							setFocused(false)
							setShowInputBox(false)
							setBtnRef(false)
							{
								/*setBasicList(false)*/
							}
						}}>
						<span className={styles.btnQuit}>닫기</span>
					</span>
				) : (
					<span
						className={styles.btnGrayBorder}
						onClick={() => {
							setFocused(true)
							setShowInputBox(true)
						}}>
						<MagnifyingGlassIcon
							style={{ width: '12px', height: '12px', color: '#656364' }}
						/>
						<span>검색</span>
					</span>
				)}
			</div>
			{showInputBox && (
				<div className={`${styles.searchInputBox} ${focused ? ' focused' : ''}`}>
					<div className={styles.gapWithMaglass}>
						<MagnifyingGlassIcon
							style={{ width: '18px', height: '18px', color: '#A0A0A0' }}
						/>
						<input
							className={styles.searchInput}
							ref={inputRef}
							placeholder="캐디 이름을 검색해보세요"
							value={query}
							onFocus={() => setFocused(true)}
							onChange={(e) => {
								setQuery(e.target.value)
								console.log(query)
							}}
							onKeyDown={(e) => {
								if (e.key === 'Enter') {
									handleSubmit()
									setQuery('')
									setBtnRef(true)
									inputRef.current.blur()
								}
							}}
						/>
					</div>
					<button
						className={`${styles.submitBtn}${query ? ' active' : ''}`}
						onClick={() => {
							handleSubmit()
							setQuery('')
							setBtnRef(true)
							inputRef.current.blur()
						}}>
						<ArrowRightCircleIcon className={styles.arrowBtn} />
					</button>
				</div>
			)}
		</div>
	)
}
