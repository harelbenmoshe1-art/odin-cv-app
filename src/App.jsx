import { useState } from 'react'
import Education from './components/Education.jsx'
import GeneralInfo from './components/GeneralInfo.jsx'

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    name: '',
    email: '',
    phone: '',
  })
  const [education, setEducation] = useState({
    school: '',
    title: '',
    date: '',
  })

  function handleGeneralInfoChange(event) {
    const { name, value } = event.target
    setGeneralInfo((currentInfo) => ({
      ...currentInfo,
      [name]: value,
    }))
  }

  function handleEducationChange(event) {
    const { name, value } = event.target
    setEducation((currentEducation) => ({
      ...currentEducation,
      [name]: value,
    }))
  }

  return (
    <main>
      <h1>CV Application</h1>
      <GeneralInfo
        generalInfo={generalInfo}
        onChange={handleGeneralInfoChange}
      />
      <Education education={education} onChange={handleEducationChange} />
    </main>
  )
}

export default App