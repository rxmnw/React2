import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider as ReduxProvider } from 'react-redux'
import { Provider as JotaiProvider } from 'jotai'
import './index.css'
import App from './App'
import { store } from './store/redux.store'
 
ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ReduxProvider store={store}>
            <JotaiProvider>
                <App />
            </JotaiProvider>
        </ReduxProvider>
    </React.StrictMode>
)