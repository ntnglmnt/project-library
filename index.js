ui.createLibraryParts()

const newBook = createBook('Dune', 'Frank Herbert', 240, false)
library.addBook(newBook)
console.log(library.books)


const bookToBeDisplayed = createBookCard(newBook)

const display = document.getElementById('book-display')
display.appendChild(bookToBeDisplayed)