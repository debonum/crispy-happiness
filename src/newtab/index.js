/**
 *
 * src/newtab/index.js
 *
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import { NewTab } from './NewTab'
import './assets/css/index.css'

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <NewTab />
  </React.StrictMode>,
)
