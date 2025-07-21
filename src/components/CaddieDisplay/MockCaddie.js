import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'
import caddieData from './CaddieData.json'
import { CaddieDisplay } from './CaddieDisplay'

const MockCaddie = () => {
	return (
		<div className={styles.mockCaddieContainer}>
			{caddieData.tourCaddies.map((caddie) => {
				return <CaddieDisplay caddie={caddie} />
			})}
		</div>
	)
}

export default MockCaddie
