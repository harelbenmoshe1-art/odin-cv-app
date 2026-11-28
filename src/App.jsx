import { useState } from 'react'
import CVPreview from './components/CVPreview.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import GeneralInfo from './components/GeneralInfo.jsx'

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [cvData, setCvData] = useState({
    generalInfo: {
      name: '',
      email: '',
      phone: '',
    },
    education: {
      school: '',
      title: '',
      date: '',
    },
    experience: {
      company: '',
      position: '',
      responsibilities: '',
      startDate: '',
      endDate: '',
    },
  })

  function handleFieldChange(section, event) {
    const { name, value } = event.target
    setCvData((currentData) => ({
      ...currentData,
      [section]: {
        ...currentData[section],
        [name]: value,
      },
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <main>
      <h1>CV Application</h1>
      {isSubmitted ? (
        <>
          <CVPreview cvData={cvData} />
          <button type="button" onClick={() => setIsSubmitted(false)}>
            Edit CV
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <GeneralInfo
            generalInfo={cvData.generalInfo}
            onChange={(event) => handleFieldChange('generalInfo', event)}
          />
          <Education
            education={cvData.education}
            onChange={(event) => handleFieldChange('education', event)}
          />
          <Experience
            experience={cvData.experience}
            onChange={(event) => handleFieldChange('experience', event)}
          />
          <button type="submit">Submit CV</button>
        </form>
      )}
    </main>
  )
}

export default App