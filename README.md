# library-management-system

 This is a library management API backend for the management of users and the books

 # Routes and the Endpoints

 ## /users

 GET: Get is used to get all the list of the users in the system.
 POST: Create/Register a new user

 ## / users(14)
 GET : Get a user by ID 
 PUT: Updating a user by their ID 
 DELETE: Deleting a user by their ID (Check if the user has the issued book ) &&( is there any fine or penalty collected)

 ## /users/subscription-details(id)
 GET: Get a user subscription details by their ID
     >>Date of subscription
     >>Valid Till ?
     >>Fine if any ?

## /books
GET:Get all the books in the system
POST:Add a new book to the system

## /books(id)
GET:Get a book by it's ID 
PUT:Update a book by it's ID
DELETE: Delete a book by it's ID

## /books/issued
GET: Get all the issued books

## /books/issued/withFine
GET: Get all issued books with their fine amount

## Subsription Types 
     >>Basic (3 months)
     >>Standard (6 months)
     >>Premium (12 months)

>> If a user misses the renewal date, then user should be collected with Rs 100
>> If a user misses his subscription, then user is expected to pay Rs 100
>> If a user misses both renewal and subscription then collected amount should be Rs 200

## Commands 
npm init -- to start the application 
npm i express
npm i nodemon --save-dev

npm run dev

npm install - this is basically node package module install short form is npm i