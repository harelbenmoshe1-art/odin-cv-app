import {
  educationFields,
  experienceFields,
  generalInfoFields,
} from '../data/cvFields.js'

const sections = [
  {
    key: 'generalInfo',
    title: 'General information',
    fields: generalInfoFields,
  },
  { key: 'education', title: 'Education', fields: educationFields },
  { key: 'experience', title: 'Work experience', fields: experienceFields },
]

function CVPreview({ cvData }) {
  return (
    <article>
      <h2>CV Preview</h2>

      {sections.map((section) => (
        <section key={section.key}>
          <h3>{section.title}</h3>
          {section.fields.map((field) => {
            const value = cvData[section.key][field.name]

            return value ? (
              <p key={field.name}>
                <strong>{field.label}</strong> {value}
              </p>
            ) : null
          })}
        </section>
      ))}
    </article>
  )
}

export default CVPreview
