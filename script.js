
class Book {

    constructor(title, author, pages, read, id) {
        this.title = title;
        this.author = ' by ' + author;
        this.pages = ', ' + pages + ' pages ';
        this.read = ', ' + read;
        this.id = crypto.randomUUID();
    }

    showContent() {
        return this.title + this.author + this.pages + this.read
    }
};

const library = {

    libraryArray: [],

    storeBook: function (arr) {

        arr = library.libraryArray

        const titleInput = document.getElementById('titleInput')
        const authorInput = document.getElementById('authorInput')
        const pagesInput = document.getElementById('pagesInput')
        const readInput = document.getElementById('readInput')

        let newBook = new Book(titleInput.value, authorInput.value, pagesInput.value, readInput.value)
        arr.push(newBook)
        titleInput.value = ''
        authorInput.value = ''
        pagesInput.value = ''
        readInput.value = ''
        console.log(arr)
    },

    displayBook: function () {

        const display = document.getElementsByClassName('display')[0]
        const arr = library.libraryArray

        arr.forEach((arrayItem) => {

            let bookSpace = document.createElement('div')
            bookSpace.classList.add('info')
            bookSpace.innerHTML = arrayItem.showContent()
            display.appendChild(bookSpace)

            const removeButton = document.createElement('button')
            removeButton.classList.add('removeBtn')
            removeButton.textContent = 'delete'
            removeButton.addEventListener('click', (e) => {
                arr.splice(e,1)
                library.removeBook(bookSpace)
            })
            bookSpace.appendChild(removeButton)

            const toggleRead = document.createElement('button')
            toggleRead.classList.add('read')
            toggleRead.textContent = 'Read'
            toggleRead.addEventListener('click', () => {
                library.toggleRead(arrayItem, bookSpace)
                display.appendChild(bookSpace)
                bookSpace.appendChild(removeButton)
                bookSpace.appendChild(toggleRead)
                bookSpace.appendChild(toggleNotRead)
            })
            bookSpace.appendChild(toggleRead)

            const toggleNotRead = document.createElement('button')
            toggleNotRead.classList.add('notread')
            toggleNotRead.textContent = 'not read'
            toggleNotRead.addEventListener('click', () => {
                library.toggleNotRead(arrayItem, bookSpace)
                display.appendChild(bookSpace)
                bookSpace.appendChild(removeButton)
                bookSpace.appendChild(toggleRead)
                bookSpace.appendChild(toggleNotRead)    
            })
            bookSpace.appendChild(toggleNotRead)
        })
    },

    removeBook: function (book) {
        const display = document.getElementsByClassName('display')[0]
        display.removeChild(book)
    },

    toggleRead: function (object, place) {
        
            object.read = 'read'
            place.innerHTML = object.showContent()
    },

    toggleNotRead: function (object, place) {
            object.read = 'not read'
            place.innerHTML = object.showContent()
    },

    createLibraryParts() {

        const display = document.createElement('div')
        display.classList.add('display')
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

library.createLibraryParts()


