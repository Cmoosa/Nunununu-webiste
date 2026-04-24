import React from 'react'
import './Programs.css'
import program_1 from '../../assets/program-1.png'
import program_2 from '../../assets/program-2.png'
import program_3 from '../../assets/program-3.png'
import programIcon1 from '../../assets/program-icon-1.png'
import programIcon2 from '../../assets/program-icon-2.png'
import programIcon3 from '../../assets/program-icon-3.png'

const Programs = () => {
  return (
    <div className='programs'>
      <div className='program'>
        <img src={program_1} alt="" />
        <div className='caption'>
          <img src={programIcon1} alt="" />
          <p>Graduation Degree</p>
        </div>
      </div>

      <div className='program'>
        <img src={program_2} alt="" />
        <div className='caption'>
          <img src={programIcon2} alt="" />
          <p>Masters Degree</p>
        </div>
      </div>
      
      <div className='program'>
        <img src={program_3} alt="" />
        <div className='caption'>
          <img src={programIcon3} alt="" />
          <p>Post Graduation</p>
        </div>
      </div>
    </div>
  )
}

export default Programs