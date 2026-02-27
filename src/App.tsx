
import './App.css'
import reactLogo from './assets/react.svg'

function App() {

  return (
    <>
      <div className="h-screen w-screen flex items-center justify-center p-0 m-0 bg-amber-100/30 overflow-hidden">
        <div className=' h-[30rem] w-[30rem] bg-white rounded-lg shadow-lg shadow-purple-500/30 flex items-center justify-center text-2xl font-bold  flex-col gap-2'>
          <image src={reactLogo} alt="react logo" className='h-20 w-20 rounded-full' />
          <h1 className='text-purple-500 font-bold text-2xl'>Name:Chaithra K S & USN:4NI23IS040</h1>
          <h5 className='text-gray-500'>rollnumber</h5>
        </div>
      </div>
    </>
  )
}

export default App
