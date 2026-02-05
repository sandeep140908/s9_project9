import { useState } from 'react'
import reactLogo from './assets/react.svg'
import styled from 'styled-components'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {

  const Page1 = styled.div`
  min-height: 30vh;
  background-color:rgb(42, 112, 183);
  padding: 20px;
  width: auto;
  font-family: Arial, sans-serif;
  color: white;
  text-align: center;
  `;

  const Page2 = styled.div`
  min-height: 30vh;
  background-color:rgb(199, 90, 36);
  padding: 20px;
  font-family: Arial, sans-serif;
  color: black;
  text-align: center;
  `;

  return (
    <>
      <Page1>
        <h1>Welcome to My Styled Page</h1>
        <p>This is page 1 styled using styled-components in React.</p>
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-success">Success</button>
        <button className="btn btn-danger">Danger</button>
        <button className="btn btn-warning">Warning</button>
        <button className="btn btn-info">Info</button>
      </Page1>
      <br></br>
      <Page2>
        <h1>My Styled Page 2</h1>
        <p>This page is page 2 with color Red styled using styled-components in React.</p>
        <button className="btn btn-light">Light</button>
        <button className="btn btn-dark">Dark</button>
        <button className="btn btn-outline-primary">Primary</button>
        <button className="btn btn-outline-success">Success</button>
        <button className="btn btn-outline-danger">Danger</button>
      </Page2>
    </>
  )
}
export default App
