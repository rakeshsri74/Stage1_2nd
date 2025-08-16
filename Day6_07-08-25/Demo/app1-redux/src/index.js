import React from 'react'  
import ReactDom  from 'react-dom/client'  
import { createStore } from 'redux'  
import { Provider } from 'react-redux'  
import App from './components/App'  
import rootReducer from './reducers'  
  
const store = createStore(rootReducer)  

const root = ReactDom.createRoot(document.getElementById('root'));
root.render(  
  <Provider store={store}>  
    <App />  
  </Provider>,  
  document.getElementById('root')  
)  