import { Provider } from 'react-redux'
import './App.css'
import Dashboard from './pages/Dashboard'
import { store } from './store/configStore'

function App() {
  return (
    <Provider store={store}>
      <Dashboard/>
    </Provider>
  )
}

export default App
