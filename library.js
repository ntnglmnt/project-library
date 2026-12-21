const library = {

    libraryArray: [],

    storeBook: function (newBook) {

        // const titleInput = document.getElementById('titleInput')
        // const authorInput = document.getElementById('authorInput')
        // const pagesInput = document.getElementById('pagesInput')
        // const readInput = document.getElementById('readInput')

        // let newBook = new Book(titleInput.value, authorInput.value, pagesInput.value, readInput.value)
        library.libraryArray.push(newBook)
        titleInput.value = ''
        authorInput.value = ''
        pagesInput.value = ''
        readInput.value = ''
        console.log(arr)
    },

    toggleRead: function (object, place) {
        
            object.read = 'read'
            place.innerHTML = object.showContent()
    },

    toggleNotRead: function (object, place) {
            object.read = 'not read'
            place.innerHTML = object.showContent()
    }
}