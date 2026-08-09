const express = require('express');
const {users} = require('../data/users.json');
const router = express.Router();
 



/****
 *Route:/users
 *Method:GET
 *Description: Get all users
 *Access:Public
 *Parameters:None
 */

 router.get('/',(req,res)=>{
    
    res.status(200).json({
        sucess:true,
        data:users
    })
 }
 )

 /****
 *Route:/users/:id
 *Method:GET
 *Description: Get user by ID
 *Access:Public
 *Parameters:id
 */

 router.get('/:id',(req,res)=>{
    
    const{id}= req.params;
    
    
    const user = users.find((each)=>each.id===id)
    
    if(!user){
        return(
        res.status(404).json({
            success:false,
            message:`User with ID ${id} not found`
        }) )
    }

 
    res.status(200).json({
        success:true,
        data:user
       
    })
 })

 /****
 *Route:/users
 *Method: POST
 *Description: Create/Register a new user
 *Access:Public
 *Parameters:None
 */

 router.post('/',(req,res)=>{
     
     const{id,name,surname,email,subscriptionType,subscriptionDate} = req.body;
     if(!id || !name || !surname || !email || !subscriptionType || !subscriptionDate){
        return(
            res.status(400).json({
                success:false,
                message:"Please provide all the required fields"
            })
        )
     }
     const user = users.find((each)=>each.id===id)
     if(user){
        return(
            res.status(409).json({
                success:false,
                message:`User already exists with ID ${id}`
            })
        )
     }
    
     users.push({
        id,
        name,
        surname,
        email,
        subscriptionType,
        subscriptionDate
     })

     res.status(201).json({
        success:true,
        message:"User created successfully"
     })
 }
 )

 /****
 *Route:/users
 *Method: PUT
 *Description: Update an existing user by their ID
 *Access:Public
 *Parameters:ID
 */

 router.put('/:id',(req,res)=>{
    const{id} = req.params;
    const{data}=req.body;

    //Check if the user exists
    const user= users.find((each)=>each.id===id)
    if(!user){
        return(
            res.status(404).json({
                success:false,
                message:`User with ID ${id} not found`
            })
        )
    }
    const updateUser = users.map((each)=>{
        if(each.id===id){
            return{
                ...each,
                ...data
            }
        }   return each
    
    })

    res.status(200).json({
        success:true,
        data:updateUser,
        message:`User with ID ${id} updated successfully`,
        
    })
})


/****
 *Route:/users
 *Method: Delete
 *Description: Deleting users by their ID
 *Access:Public
 *Parameters:ID
 */

 router.delete('/:id',(req,res)=>{
    const{id} = req.params;

    const user = users.find((each)=>each.id===id)
    if(!user){
        return(
            res.status(404).json({
                success:false,
                message:`User with ID ${id} not found`
            })
        )
    }

    const updatedUsers = users.filter((each)=>each.id!==id)
    // 2nd approach
    // const index = users.findIndex((each)=>each.id===id)
    // users.splice(index,1)
    // const updatedUsers = users;
    res.status(200).json({
        success:true,
        message:`User with ID ${id} deleted successfully`,
        data:updatedUsers
    })
})




module.exports = router;
