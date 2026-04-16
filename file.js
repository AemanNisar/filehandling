const fs=require('fs');

// If file isnt created , it will create and then write content
// If file is created already it will just update or rewrite the content.
// Execution of code below it will be stopped until the file is written->SYNC
// fs.writeFileSync('./File handling/test.txt','HEllo Aeman');

// ASYNC
// fs.writeFile('./File handling/test.txt','HAHAHAHHA','utf-8',(err)=>{
//     if(err)
//     {    console.log(err.message);
//     return;
// fs.readFile('./File handling/test.txt','utf-8',(err,data)=>{
// console.log(data);
// })
// fs.rename('./File handling/test.txt','./File handling/testRenamed.txt',(err)=>{
// if(err)
//     console.log(err);
// })
fs.unlink('./File handling/testRenamed.txt',(err)=>
{
    console.log(err)
})
// }
// console.log('File created ad written successfully');
// })

