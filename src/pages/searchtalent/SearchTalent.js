import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import styles from './SearchTalent.module.scss'
import { useAuthStatus } from '../../utils/auth'
import { CaddieProfile } from '../../components/CaddieProfile/CaddieProfile'

export const SearchTalent = () => {
	const [caddieList, setCaddieList] = useState([])
	const [auth, onChangeAuth] = useAuthStatus()
	const userId = auth.user?.userId
	const [keyword, setKeyword] = useState([])
	return (
		<div className={styles.searchWrapper}>
			<SearchBar />
			{caddieList.map((caddie) => (
				<CaddieProfile caddieID={caddie.userid} />
			))}
			<CaddieProfile caddieID={userId} />
		</div>
	)
}
