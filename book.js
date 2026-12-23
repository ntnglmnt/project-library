const Book = { title: 'Dune', author: 'Frank Herbert', pages: 240, read: false, id: crypto.randomUUID()
}


function createBook(title, author, pages, read) {
    return  {title: title, author: author, pages: pages, read: read, id: crypto.randomUUID()}
}