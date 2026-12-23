const ui = {

        createLibraryParts() {

        const display = document.createElement('div')
        display.classList.add('display')
        display.id = 'book-display'
        display.textContent = ''
        document.body.appendChild(display);

        const add = document.createElement('button')
        add.textContent = 'Add'
        add.addEventListener('click', () => {
            library.storeBook()
            display.innerHTML = ''
            library.displayBook()
        })
        document.body.appendChild(add)
    }
}

function createBookCard(book) {
    const bookCard = document.createElement('div')
    bookCard.textContent = book.title
    return bookCard
}

function renderBooks(books) {
    const display = document.getElementById('book-display')
    display.textContent = ''
    books.forEach(book => {
        const toBeDisplayed = createBookCard(book)
        display.appendChild(toBeDisplayed)
    });
}
