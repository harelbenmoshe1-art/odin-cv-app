import { useState } from 'react'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import GeneralInfo from './components/GeneralInfo.jsx'

function App() {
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

  return (
    <main>
      <h1>CV Application</h1>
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
    </main>
  )
}

export default App