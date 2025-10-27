from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from model.books import Book



books_db = [
    {"id": 1, 
     "title": "1984", 
     "author": "George Orwell"},
    {"id": 2, 
     "title": "To Kill a Mockingbird",
     "author": "Harper Lee"},
    {"id": 3, "title": 
     "The Great Gatsby", 
     "author": "F. Scott Fitzgerald"}
]

origins = [
    "http://localhost:5173" 
    
]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
            "Message": "Hello welcome app"
    }

@app.get("/api/books", response_model=list[Book]) 
def get_books():
    return books_db


@app.get("/api/books/{book_id}", response_model=Book)
def get_book(book_id: int):
    for book in books_db:
        if book["id"] == book_id:
            return book
    raise HTTPException(status_code=404, detail="Book not found")


@app.post("/api/books", response_model=Book)
def create_book(book_data: Book):
    new_book = book_data.model_dump()
    books_db.append(new_book)
    return new_book
    

@app.delete("/api/books/{book_id}", response_model=Book)
def delete_book(book_id: int):
    for book in books_db:
        if book["id"] == book_id:
            books_db.remove(book)
            return book
    raise HTTPException(status_code=404, detail="Book not found")


