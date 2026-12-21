const Book = { title: 'Dune', author: 'Frank Herbert', pages: 240, read: false, id: crypto.randomUUID()
}


function createBook(title, author, pages, read) {
    return  {title: this.title, author: this.author, pages: this.pages, read:this.read, id: crypto.randomUUID()}
}