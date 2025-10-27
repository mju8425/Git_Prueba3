//esta linea
import { useState, useEffect } from 'react'
import './App.css'


//
function BooksItems({ id, title, author }) {
  return (
    <article className="w-96 mx-auto my-10 bg-gray-100 rounded-xl shadow-lg 
      shadow-gray-700 pb-6">
      <h3 className='text-xl font-bold'>{title}</h3>
      <p>id:{id}</p>
      <p className='text-x font-bold'>Author: {author}</p>
      <div className='flex gap-3 justify-center mt-4'>
          <button className='bg-green-500 text-gray-100 w-32 font-semibold 
          rounded-xl h-10 hover:bg-green-600'>
        Delete
      </button>
      </div>
    
    </article>
  )
}

function App() {
  const [books, setBooks] = useState([])
  ///
  const [dataForm,setDataForm] = useState({})

  const getBooks = async () => {
    const allBooks = await fetch("http://localhost:8000/api/books")
    const bookJson = await allBooks.json()
    //
    setBooks(bookJson)
  }


  useEffect(() => {
    getBooks()
  }, [])

  return (
    <main className="w-full min-h-screen bg-gray-300 text-gray-800">
     <h1 className='text-3xl font-bold text-center py-10'> Esta es mi app book</h1>
     <form className='flex flex-col gap-3 justify-center items-center px-5'>
      <input type="text" name = "id" placeholder='Id' required />
      <input type="text" name = "title" placeholder='Title' required />
      <input type="text" name = "author" placeholder='Author' required />
      <input className="h-10 w-32 bg-green-500 text-gray-100 
      rounded-xl" type='submit' value="create" />
     </form>
     <div>
      {
        books.length === 0 ? "loader..." : books.map(book => (
          <BooksItems 
          key={book.id} 
          id={book.id}
          title={book.title} 
          author={book.author} 
        />
      ))
      }
       
     </div>

    </main>
  )
}

export default App
