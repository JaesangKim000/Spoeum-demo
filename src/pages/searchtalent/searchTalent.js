import { useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { CaddieProfile } from '../../components/CaddyProfile/CaddyProfile'

export const SearchTalent = () => {
	const [caddieList, setCaddieList] = useState([])
	return (
		<div className="search-wrapper">
			<SearchBar />
			{caddieList.map((caddie) => (
				<CaddieProfile caddieID={caddie.userid} />
			))}
		</div>
	)
}
