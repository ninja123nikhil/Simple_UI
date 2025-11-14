import React from 'react'
import Sections1 from './components/Section 1/Sections1'
import Section2 from './components/Section 2/Section2'

const App = () => {

const users=[
  {
    img: 'https://img.freepik.com/free-photo/plus-size-business-woman-working-professional-office_23-2150579614.jpg',
    intro:'',
    tag:'Satisfied'
  },
  {
    img: 'https://img.freepik.com/premium-photo/business-meeting-table-vertical-shot_386167-11651.jpg?w=2000',
    intro:'',
    tag:'Underserved'
  },
  {
    img: 'https://thumbs.dreamstime.com/b/busy-professional-business-man-using-laptop-working-office-vertical-company-employee-young-male-worker-software-developer-latin-305308360.jpg',
    intro:'',
    tag:'Underbanked'
  }
]

  return (
    <div>
      <Sections1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App