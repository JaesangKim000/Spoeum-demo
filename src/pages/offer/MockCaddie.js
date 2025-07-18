import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'
import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'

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
