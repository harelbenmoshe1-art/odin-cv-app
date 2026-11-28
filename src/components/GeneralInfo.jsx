import FormSection from './FormSection.jsx'
import { generalInfoFields } from '../data/cvFields.js'

function GeneralInfo({ generalInfo, onChange }) {
  return (
    <FormSection
      id="general-info"
      title="General information"
      fields={generalInfoFields}
      values={generalInfo}
      onChange={onChange}
    />
  )
}

export default GeneralInfo