
import './App.css'
import { ItemAddModal } from './home/itemAdd/ItemAddModal'
import ItemPage from './home/items/ItemPage'

function App() {
  return (
    <div className='flex flex-col justify-center items-center mx-auto mt-10'>
       <ItemPage />
       <ItemAddModal />
    </div>
  )
}

export default App
