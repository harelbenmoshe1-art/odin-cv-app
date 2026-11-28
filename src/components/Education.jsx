import FormSection from './FormSection.jsx'
import { educationFields } from '../data/cvFields.js'

function Education({ education, onChange }) {
  return (
    <FormSection
      id="education"
      title="Education"
      fields={educationFields}
      values={education}
      onChange={onChange}
    />
  )
}

export default Education