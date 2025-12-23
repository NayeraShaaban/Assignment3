//Part1
//------
//Q1
// const express = require('express');
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const fs = require('node:fs')
// const app = express();
// const port = 3000;
// app.use(express.json())
// app.post("/user", (req, res, next)=>{
//    const {email, password} = req.body
//    fs.readFile(filePath, {encoding: 'utf-8'}, (error, data)=>{
//     if(error){
//         console.log({error})
//     }
//     else{
//         let fileData
//         try {
//             fileData = JSON.parse(data)
//         } catch (error) {
//             return res.status(500).json({ message: "Error parsing JSON file" });
//         }
//         const checkUserExist = fileData.find(user=>{
//             return user.email == email
//         })
//         if(checkUserExist){
//             return res.status(409).json({message: "User already exist"})
//         }
//         fileData.push({email, password})
           
//         fs.writeFile(filePath, JSON.stringify(fileData, null, 2), (error)=>{
//             if(error){
//                 console.log({error})
//             }
//             return res.status(201).json({ message: "User added successfully" });
//         })
//     }
//    })
  
// })
// app.listen(port, ()=>{
//     console.log(`Server is running at port .... ${port} 🎉`)
// })
//==============================================================================================

//Q2
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.patch("/user/:userId", (req, res, next)=>{
//     const userId = req.params.userId;
//     const newData = req.body
//     fs.readFile(filePath, {encoding: 'utf-8'}, (error, data)=>{
//         if(error){
//             console.log(error)
//         } 
//         else{
//             let fileData;
//             try {
//                 fileData = JSON.parse(data)
//             } catch (error) {
//                 return res.status(500).json({ message: "Error parsing JSON file" });
//             }
//             const checkUsersId = fileData.find(user=>{
//                 return user.id == userId
//             })
//             if(!checkUsersId){
//                return res.status(409).json({message: "User not found"})
//             }
//            const userIndex = fileData.findIndex(user => user.id == userId)
//            fileData[userIndex] = {
//                 ...fileData[userIndex],
//                 id: newData.id ?? fileData[userIndex].id,
//                 email: newData.email ?? fileData[userIndex].email,
//                 password: newData.password ?? fileData[userIndex].password,
//                 Name: newData.Name ?? fileData[userIndex].Name,
//                 age: newData.age ?? fileData[userIndex].age
                
//             };
//             fs.writeFile(filePath,JSON.stringify(fileData, null, 2), (error)=>{
//             if(error){
//                 console.log({error})
//             }
//             return res.status(200).json({ message: "User data updated successfully" });
//             })

//         }
//     })
// })
// app.listen(port, ()=>{
//     console.log(`Server is running at port .... ${port}`)
// })
//=============================================================================

//Q3
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.delete("/user{/:userId}", (req, res) => {
//     const userId = req.params.userId || req.body.userId;
//     if (!userId) {
//         return res.status(400).json({ message: "User ID is required" });
//     }
//     fs.readFile(filePath, { encoding: 'utf-8' }, (error, data) => {
//         if (error) {
//             return res.status(500).json({ message: "Error reading file" });
//         }

//         let fileData;
//         try {
//             fileData = JSON.parse(data);
//         } catch (error) {
//             return res.status(500).json({ message: "Error parsing JSON file" });
//         }

//         const userIndex = fileData.findIndex(user => user.id == userId);

//         if (userIndex == -1) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         fileData.splice(userIndex, 1);

//         fs.writeFile(filePath, JSON.stringify(fileData, null, 2), (error) => {
//             if (error) {
//                 return res.status(500).json({ message: "Error writing file" });
//             }

//             return res.status(200).json({ message: "User deleted successfully" });
//         });
//     });
// });

// app.listen(port, () => {
//     console.log(`Server is running at port.... ${port}`)
// })
//=====================================================================================

//Q4
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.get("/user/getByName", (req, res) => {
//     const { name } = req.query;
//     if (!name) {
//         return res.status(400).json({ message: "Name query parameter is required" });
//     }
//     fs.readFile(filePath, { encoding: 'utf-8' }, (error, data) => {
//         if (error) {
//             return res.status(500).json({ message: "Error reading file" });
//         }
//         let fileData;
//         try {
//             fileData = JSON.parse(data);
//         } catch {
//             return res.status(500).json({ message: "Error parsing JSON file" });
//         }
//         const user = fileData.find(user =>
//             user.Name?.toLowerCase() === name.toLowerCase()
//         );
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         return res.status(200).json({ user });
//     });
// });
//  app.listen(port, () => {
//     console.log(`Server is running at port.... ${port}`)
// })
//===============================================================================

//Q5
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.get('/user', (req, res, next)=>{
//     fs.readFile(filePath, {encoding: 'utf-8'}, (error, data)=>{
//         if(error){
//             return res.status(500).json({message: "Error reading file"})
//         }
//         let users;
//         try {
//             users = JSON.parse(data)
//         } catch (error) {
//             return res.status(500).json({message: "Error parsing json file"})
//         }
//         return res.status(200).json({message: "Done", users})
//     })
// })
// app.listen(port, ()=>{
//     console.log(`Server is running at port.... ${port}`)
// })
//===========================================================================================

//Q6
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.get("/user/filter", (req, res) => {
//     const minAge = parseInt(req.query.minAge);
//     if (isNaN(minAge)) {
//         return res.status(400).json({ message: "minAge query parameter is required and must be a number" });
//     }
//     fs.readFile(filePath, { encoding: "utf-8" }, (error, data) => {
//         if (error) {
//             return res.status(500).json({ message: "Error reading file" });
//         }
//         let users;
//         try {
//             users = JSON.parse(data);
//         } catch {
//             return res.status(500).json({ message: "Error parsing JSON file" });
//         }
//         const filteredUsers = users.filter(user => user.age && user.age >= minAge);
//         if (filteredUsers.length === 0) {
//             return res.status(404).json({ message: "No users found" });
//         }

//         return res.status(200).json({ users: filteredUsers });
//     });
// });
// app.listen(port, ()=>{
//     console.log(`Server is running at port.... ${port}`)
// })
//===========================================================================================

//Q7
// const express = require('express')
// const fs = require('node:fs')
// const path = require('node:path')
// const filePath = path.resolve('./data.json')
// const app = express()
// const port = 3000
// app.use(express.json())
// app.get("/user/:id", (req, res) => {
//     const userId = req.params.id;
//     if (!userId) {
//         return res.status(400).json({ message: "User ID is required" });
//     }
//     fs.readFile(filePath, { encoding: "utf-8" }, (error, data) => {
//         if (error) {
//             return res.status(500).json({ message: "Error reading file" });
//         }
//         let users;
//         try {
//             users = JSON.parse(data);
//         } catch {
//             return res.status(500).json({ message: "Error parsing JSON file" });
//         }
//         const user = users.find(u => u.id === parseInt(userId));
//         if (!user) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         return res.status(200).json({ user });
//     });
// });
// app.listen(port, ()=>{
//     console.log(`Server is running at port.... ${port}`)
// })
//=======================================================================================

