import * as React from 'react'
import PropTypes from 'prop-types'
import classNames from 'classnames'
import { useRouter } from 'next/router'
import Link from 'next/link'

import { isActive } from './helpers'

const ActiveLink = ({ children, href, as, activePath, text }) => {
	const router = useRouter()
	const currentPath = router?.pathname || ''

	return (
		<Link href={href} as={as} passHref shallow={true}>
			<a
				className={classNames({
					active: isActive(currentPath, activePath),
				})}>
				{text}
			</a>
		</Link>
	)
}

ActiveLink.propTypes = {
	href: PropTypes.oneOfType([PropTypes.object, PropTypes.string]).isRequired,
	as: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
	activePath: PropTypes.oneOfType([PropTypes.string, PropTypes.array]).isRequired,
	text: PropTypes.oneOfType([PropTypes.object, PropTypes.string]),
	router: PropTypes.shape({ pathname: PropTypes.string.isRequired }),
}

export { ActiveLink }
