import { useState } from 'react'
import Card from './components/Card'
import './App.css'

function App() {
  // Este comando se utiliza para crear un nuevo proyecto de React usando Vite con la plantilla predeterminada de React:
  // npm create vite@latest mi-app-react -- --template react

  const librosdisponibles = [
    { id: 1, img: "https://covers.openlibrary.org/b/id/8231856-L.jpg", titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", precio: 12000 },
    { id: 2, img: "https://covers.openlibrary.org/b/id/9259256-L.jpg", titulo: "Cien años de soledad", autor: "Gabriel Garcia Marquez", precio: 15000 },
    { id: 3, img: "https://covers.openlibrary.org/b/id/8228691-L.jpg", titulo: "Orgullo y prejuicio", autor: "Jane Austen", precio: 18000 },
    { id: 4, img: "https://covers.openlibrary.org/b/id/10429066-L.jpg", titulo: "La Odisea", autor: "Homero", precio: 13000 },
    { id: 5, img: "https://covers.openlibrary.org/b/id/9259252-L.jpg", titulo: "El Principito", autor: "Antoine de Saint-Exupéry", precio: 12000 },
    { id: 6, img: "https://covers.openlibrary.org/b/id/7222246-L.jpg", titulo: "Moby Dick", autor: "Herman Melville", precio: 14000 },
  ]
  return (
    <>
      <section className="catalogo">
        <h2>Catálogo</h2>
        <div className="libros" id="libros">
          {librosdisponibles.map((objeto) => (
            <Card 
              key={objeto.id}
              img={objeto.img}
              titulo={objeto.titulo}
              autor={objeto.autor}
              precio={objeto.precio}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default App
