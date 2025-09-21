import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

const bottlesPromise = fetch('./bottles.json').then(res => res.json())

function App() {



  return (
    <>
      <h2>hello bangladesh</h2>
      <Suspense fallback={<h3> Bottles are loading....</h3>}>
        <Bottles bottlesPromise = {bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
