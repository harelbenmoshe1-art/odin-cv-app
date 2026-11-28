import FormSection from './FormSection.jsx'

const fields = [
  { name: 'name', label: 'Full name:', type: 'text' },
  { name: 'email', label: 'Email:', type: 'email' },
  { name: 'phone', label: 'Phone:', type: 'tel' },
]

function GeneralInfo({ generalInfo, onChange }) {
  return (
    <FormSection
      id="general-info"
      title="General information"
      fields={fields}
      values={generalInfo}
      onChange={onChange}
    />
  )
}

export default GeneralInfo