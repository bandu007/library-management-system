const express = require('express');
const {books} = require('../data/books.json');
const {users} = require('../data/users.json');


const router = express.Router();

module.exports = router;


/****
 *Route:/books
 *Method:GET
 *Description: Get all books
 *Access:Public
 *Parameters:None
 */

 router.get('/',(req,res)=>{
    res.status(200).json({
        sucess:true,
        data:books
    })
 } )

/****
 *Route:/books/:id
 *Method:GET
 *Description: Get book by ID
 *Access:Public
 *Parameters:id
 */

 router.get('/:id',(req,res)=>{
    const{id}= req.params;
    console.log('id:',id);
    const book = books.find((each)=>each.id===id)
       console.log('book:',book);
    if(!book){
        return(
        res.status(404).json({
            success:false,
            message:`Book with ID ${id} not found`
        }) )
    }
    res.status(200).json({
        success:true,
        data:book
       
    })
})

/****
 *Route:/books/:id
 *Method:POST
 *Description: Registering a book by its ID
 *Access:Public
 *Parameters:id
 */
 router.post('/:id',(req,res)=>{
    const{id,name,author,genre,price,publisher} = req.body;
    if(!id || !name || !author || !genre || !price || !publisher){
        return(
        res.status(400).json({
            success:false,
            message:`Please provide all the required fields`
        }) )
    }
    const book = books.find((each)=>each.id===id)
    if(book){
        return(
        res.status(409).json({
            success:false,
            message:`Book with ID ${id} already exists`
        }) )
    }
    books.push({id,name,author,genre,price,publisher})
    res.status(201).json({
        success:true,
        message:`Book with ID ${id} registered successfully`,
        data:{id,name,author,genre,price,publisher}
    
    })

 })

 /****
 *Route:/books/:id
 *Method:PUT
 *Description: Updating a book by its ID
 *Access:Public
 *Parameters:id
 */

 router.put('/:id',(req,res)=>{
    const{id} = req.params;
    
    const{data} = req.body;

    const book = books.find((each)=>each.id===id)
   

    if(!book){
        return res.status(404).json({
            success:false,
            message:`Book with ID ${id} not found`
        })
    }
    // Update the book details
    const updatedBook = books.map((each)=>{
        if(each.id===id){
            return{
                ...each,
                ...data
            }
        }
    })

    res.status(200).json({
        success:true,
        message:`Book with ID ${id} updated successfully`,
        data:updatedBook 
    })
})

/****
 *Route:/books/:id
 *Method:DELETE
 *Description: Deleting a book by its ID
 *Access:Public
 *Parameters:id
 */

    router.delete('/:id',(req,res)=>{
    const{id} = req.params;
    const book = books.find((each)=>each.id===id)

    if(!book){
        return res.status(404).json({
            success:false,
            message:`Book with ID ${id} not found`
        })
    }
    const updatedBooks = books.filter((each)=>each.id!==id)
    res.status(200).json({
        success:true,
        message:`Book with ID ${id} deleted successfully`,
        data:updatedBooks
    })
    
    })

    module.exports = router;

/****
 *Route:/books/issued
 *Method:GET
 *Description: Get issued books
 *Access:Public
 *Parameters:None
 */
router.get('/issued/for-users',(req,res)=>{

    const usersWithIssuedBooks = users.filter((each)=>{
        if (each.issuedBook){
            return each
        }
    })

    const issuedBooks = [];

    usersWithIssuedBooks.forEach((each)=>{
        const book = books.find((book)=>book.id == each.issuedBook)

        console.log
        
        book.issuedBy = each.name;
        book.issuedDate = each.issuedDate;
        book.returnDate = each.returnDate;

        issuedBooks.push(book)
    })
    
    if(!issuedBooks === 0){
         return res.status(404).json({
            success:false,
            message:"No books issued yet"
         })
    }


    res.status(200).json(
        {
            success:true,
            data:issuedBooks
        }
    )


})
