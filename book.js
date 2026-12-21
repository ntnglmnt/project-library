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