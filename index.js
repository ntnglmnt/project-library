ui.createLibraryParts()

const newBook = createBook('Dune', 'Frank Herbert', 240, false)
library.addBook(newBook)

const testBook = createBook('bummer', 'Toot Lavie', 330, false)
library.addBook(testBook)

renderBooks(library.books)
