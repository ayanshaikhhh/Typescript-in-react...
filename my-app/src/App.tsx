import React from 'react';
import './App.css';
import Button from './Components/Button';

function App() {
  return (
<div>
      <h1>Welcome to My React App</h1>
      <Button text={"click mee"} onclick={() => alert("okay")}/>
</div>
  );
}

export default App;
