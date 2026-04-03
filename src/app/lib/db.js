// to handle async and await we put /promise
import mysql from"mysql2/promise"
// make connection with database
 const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"shop"   
})
export default db;