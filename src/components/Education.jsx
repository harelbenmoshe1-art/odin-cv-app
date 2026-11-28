import FormSection from './FormSection.jsx'

const fields = [
  { name: 'school', label: 'School/Uni:', type: 'text' },
  { name: 'title', label: 'Title of study:', type: 'text' },
  {
    name: 'date',
    label: 'date of study:',
    type: 'text',
    placeholder: 'e.g. 2020-2024',
  },
]

function Education({ education, onChange }) {
  return (
    <FormSection
      id="education"
      title="Education"
      fields={fields}
      values={education}
      onChange={onChange}
    />
  )
}

export default Education