import { useFormContext } from 'react-hook-form'
import './BusinessLicenseField.scss'
import BasicField from '../BasicField/BasicField'
import ButtonWithInput from '../../../components/Button/ButtonWithInput'

const BusinessLicenseField = ({ name, label, optional, placeholder, validation }) => {
	return (
		<BasicField
			name={name}
			label={label}
			placeholder={placeholder}
			optional={optional}
			validation={validation}>
			<ButtonWithInput />
		</BasicField>
	)
}

export default BusinessLicenseField
