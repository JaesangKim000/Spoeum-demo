import { Link, useLocation } from 'react-router-dom'
import PropTypes from 'prop-types'
import classNames from 'classnames'

import { isActive } from './helpers'

const ActiveLink = ({ children, href, as, activePath, text }) => {
	const location = useLocation()
	const currentPath = location.pathname

	return (
		<Link
			to={href}
			as={as}
			passHref
			shallow={true}
			className={classNames({
				active: isActive(currentPath, activePath),
			})}>
			{children}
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
