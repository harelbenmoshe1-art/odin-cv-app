import FormSection from './FormSection.jsx'
import { experienceFields } from '../data/cvFields.js'

function Experience({ experience, onChange }) {
  return (
    <FormSection
      id="experience"
      title="Work experience"
      fields={experienceFields}
      values={experience}
      onChange={onChange}
    />
  )
}

export default Experience