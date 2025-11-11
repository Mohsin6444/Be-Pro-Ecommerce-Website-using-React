
import React, { MouseEventHandler } from 'react'

interface Buttonval{
  titleval: React.ReactNode;
}

const Secondarybutton : React.FC<Buttonval> = ({ titleval }) => {
  return (
    <div className='btn-secondary'>
        <button>{titleval}</button>
    </div>
  )
}

export default Secondarybutton;

