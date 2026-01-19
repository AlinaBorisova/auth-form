import { Suspense } from 'react'
import './App.css'
import { LoginForm } from './components/LoginForm/LoginForm'

function App() {

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <LoginForm />
      </Suspense>
    </>
  )
}

export default App
