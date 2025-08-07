import books from "../data/bookData.js";

const getBooks=(req,res)=>{
    res.json(books);
}

const addBook=(req,res)=>{
    const {title,author}=req.body;

    const newBook={
        id:books.length+1,
        title,author
        
    };
    books.push(newBook);
    res.status(201).json(newBook);
}

const updateBook=(req,res)=>{
    const bookId=parseInt(req.params.id);
    const {title,author}=req.body;

    const book=books.find(b=> b.id===bookId)

    if(book)
    {
        book.title=title||book.title;
        book.author=author||book.author

        res.json(book)
    }
    else{
        res.status(404).json({error:'Book not found'});
    }
};

const deleteBook=(req,res)=>{
    const bookId=parseInt(req.params.id);
    const index=books.findIndex(b=>b.id===bookId);

    if(index!==-1)
    {
        const deletedBook=books.splice(index,1);
        res.json(deletedBook[0])
    }
    else{
        res.status(404).json({error:'Book not found'});
    } 

}

export{
    getBooks,
    addBook,updateBook,deleteBook
}