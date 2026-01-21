import { BrowserRouter, Routes, Route,Navigate } from 'react-router-dom';
import { TareasPage } from './pages/TareasPage';
import { TareaFormPage } from './pages/TareaFormPage';
import { Navigation } from './components/Navigation';
import {Toaster} from 'react-hot-toast';

function App() {
  return (
      <BrowserRouter>
       <div className="container mx-auto p-4">
        <Navigation />
        <Routes>
          <Route path="/" element={<Navigate to="/tareas" />} />   
          <Route path="/tareas" element={<TareasPage />} />
          <Route path="/tarea-create" element={<TareaFormPage />} />
          <Route path="/tareas/:id" element={<TareaFormPage />} />
        </Routes>
        <Toaster />
       </div> 
      </BrowserRouter>
  )
}

export default App
