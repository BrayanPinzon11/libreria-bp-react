import { useState } from 'react'
import Card from './components/Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // Este comando se utiliza para crear un nuevo proyecto de React usando Vite con la plantilla predeterminada de React:
  // npm create vite@latest mi-app-react -- --template react

  return (
    <>
      <Card 
        img="https://covers.openlibrary.org/b/id/8231856-L.jpg"
        titulo="Libro 1"
        autor="Autor 1"
        precio="100"
      />
    </>
  )
}

export default App
