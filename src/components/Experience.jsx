import FormSection from './FormSection.jsx'

const fields = [
  { name: 'company', label: 'Company:', type: 'text' },
  { name: 'position', label: 'Position:', type: 'text' },
  { name: 'responsibilities', label: 'Main responsibilities:', type: 'text' },
  { name: 'startDate', label: 'From:', type: 'date' },
  { name: 'endDate', label: 'Until:', type: 'date' },
]

function Experience({ experience, onChange }) {
  return (
    <FormSection
      id="experience"
      title="Work experience"
      fields={fields}
      values={experience}
      onChange={onChange}
    />
  )
}

export default Experience