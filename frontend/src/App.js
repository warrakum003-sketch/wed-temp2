import React from 'react';
import './App.css';
import WeddingInvitation from './components/WeddingInvitation';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App">
      <WeddingInvitation />
      <Toaster />
    </div>
  );
}

export default App;
