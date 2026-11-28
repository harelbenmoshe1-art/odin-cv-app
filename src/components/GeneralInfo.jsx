import '../styles/GeneralInfo.css'

function GeneralInfo({ generalInfo, onChange }) {
  return (
    <section className="general-info">
      <h2>General information</h2>

      <label className="general-info__field">
        Full name:
        <input
          type="text"
          name="name"
          value={generalInfo.name}
          onChange={onChange}
        />
      </label>

      <label className="general-info__field">
        Email:
        <input
          type="email"
          name="email"
          value={generalInfo.email}
          onChange={onChange}
        />
      </label>

      <label className="general-info__field">
        Phone:
        <input
          type="tel"
          name="phone"
          value={generalInfo.phone}
          onChange={onChange}
        />
      </label>
    </section>
  )
}

export default GeneralInfo