import { createRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'
import { OrderContextProvider } from './providers/OrderContextProvider'

const root = createRoot(document.getElementById("root"))
root.render(<OrderContextProvider>
    <App />
</OrderContextProvider>)
