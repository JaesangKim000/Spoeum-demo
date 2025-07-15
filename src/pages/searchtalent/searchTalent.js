import { useState } from 'react'
import { SearchBar } from './components/'
import { CaddieProfile } from '../../components/CaddieProfile/CaddieProfile'
import styles from './SearchTalent.module.scss'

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
