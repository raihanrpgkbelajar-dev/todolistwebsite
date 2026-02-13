import { useEffect, useState } from 'react'
import { getToDoListProducts } from './contentfulService'
import './App.css'
import './index.css'
import './index1.css'

function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    getToDoListProducts().then((items) => {
      setData(items)
    })
  }, [])

  return (
  <div className="container">
    <h1>To Do List 🚀 Application</h1>

    <div className="grid">
      {data.map((item) => (
        <div key={item.id} className="card">
          {item.image && (
            <img
              src={item.image}
              alt={item.name}
            />
          )}

          <h2>{item.name}</h2>

          <p>
            {item.description?.content?.[0]?.content?.[0]?.value}
          </p>

          <p className="price">
            Rp {item.price.toLocaleString()}
          </p>

          <p>Category: {item.category}</p>
        </div>
      ))}
    </div>
  </div>
)
}

export default App
