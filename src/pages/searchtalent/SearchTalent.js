import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import styles from './SearchTalent.module.scss'
import { CaddieProfile } from '../../components/CaddieProfile/CaddieProfile'

export const SearchTalent = () => {
	const [caddieList, setCaddieList] = useState([])
	return (
		<div className={styles.searchWrapper}>
			<SearchBar />
			{caddieList.map((caddie) => (
				<CaddieProfile caddieID={caddie.userid} />
			))}
		</div>
	)
}
