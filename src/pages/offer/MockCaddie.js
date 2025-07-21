import React, { useEffect } from 'react'
import styles from './MockCaddie.module.scss'
import caddieData from '../../components/CaddieDisplay/CaddieData.json'
import CaddieDisplay from '../../components/CaddieDisplay/CaddieDisplay'

const MockCaddie = () => {
	return (
		<div className={styles.mockCaddieContainer}>
			{caddieData.tourCaddies.map((caddie, index) => {
				return (
					<>
						<p>{caddie?.currentContractEndedAt.slice(0, 10)} 계약 종료</p>
						<CaddieDisplay caddie={caddie} key={index} />
					</>
				)
			})}
		</div>
	)
}

export default MockCaddie
