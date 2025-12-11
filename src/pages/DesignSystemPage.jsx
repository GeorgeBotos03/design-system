import React from 'react'
import Button from '../components/Button/button'

export default function DesignSystemPage() {
      function handleClick(){
        console.log('button was clicked')
  }
  return (
    <div>
          <Button variant='primary' onClick={handleClick} >Button</Button>
            <Button variant="secondary">Button</Button>
            <Button variant="outline">Button</Button>
            <Button disabled= {true}>Disabled</Button>
            <Button variant='george'> George</Button>
    </div>
  )
}
