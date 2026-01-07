//Books constructor
function Books(title, author, pages, read){
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read=read;
    this.id = crypto.randomUUID();
}

//Library array
const library = [
    book1 = {
        title: "Atomic Habits",
        author: "James Clear",
        pages: 280,
        read: true,
        id: crypto.randomUUID(),
    },
    book2 = {
        title: "The Miracle Morning",
        author: "Hal Elrod",
        pages: 170,
        read: false,
        id: crypto.randomUUID(),
    },
];


//Function to create book as an object with properties (title, author, pages) and values, and store in the array
function storeBooks(title, author, pages, read){
    let book = new Books (title, author, pages, read);
    library.push(book);
}

const bookCards = document.querySelector(".book-cards");

function displayBooks(){
    bookCards.innerHTML = "";
    for(let book of library){
        let card = document.createElement("div");
        card.setAttribute("style", "width: 180px; border-radius: 50px;");
        card.innerHTML = `
        Title = ${book.title} <br>
        Author = ${book.author} <br>
        Pages = ${book.pages} <br>
        Read = ${book.read} <br>
        <button class="deleteBtn" data-id="${book.id}"; style="background-color: red; border: 1px solid black; border-radius: 10px; color: white; padding: 5px;">Delete</button>`;
        bookCards.appendChild(card);
    }
}

bookCards.addEventListener("click", (e)=>{
    if(e.target.classList.contains("deleteBtn")){
        const bookID = e.target.getAttribute("data-id");
        const bookIndex = library.findIndex(book => book.id === bookID);
        library.splice(bookIndex, 1);
        displayBooks();
    }
});


const dialog = document.querySelector("dialog");
const newBookBtn = document.querySelector("#new-book");
newBookBtn.addEventListener("click", ()=>{
    dialog.showModal();
});

const submitButton = document.querySelector("#submit");

submitButton.addEventListener("click", ()=>{
    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;
    const id = crypto.randomUUID();

    storeBooks(title, author, pages, read);

    form.reset();
    bookCards.innerHTML = "";
    displayBooks();


});


displayBooks();

