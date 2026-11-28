import '../styles/FormSection.css'

function FormSection({ id, title, fields, values, onChange }) {
  return (
    <section className="form-section">
      <h2>{title}</h2>

      {fields.map((field) => {
        const fieldId = `${id}-${field.name}`

        return (
          <label
            className="form-section__field"
            htmlFor={fieldId}
            key={field.name}
          >
            {field.label}
            <input
              id={fieldId}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={values[field.name] ?? ''}
              onChange={onChange}
            />
          </label>
        )
      })}
    </section>
  )
}

export default FormSection
