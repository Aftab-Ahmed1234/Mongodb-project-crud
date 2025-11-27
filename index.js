const express = require("express");
const dbConnection = require("./dbConnection");
const { ObjectId } = require("mongodb");
const app = express();
app.use(express.json());

app.get("/student-read",async (req, res) => {
  const myDB = await dbConnection();
  const studentCollection = myDB.collection("Students");
  let data= await studentCollection.find().toArray()
 let resObj={
      status:1,
      msg:"Student List",
      data

    }
    res.send(resObj);
});

app.post("/student-insert", async (req, res) => 
{
    const myDB = await dbConnection();
    const studentCollection = myDB.collection("Students");
    
    // let obj={
    //     sName:req.body.sName,
    //     sEmail:req.body.sEmail
    // }
    let {sName, sEmail}=req.body;
    let obj={sName,sEmail}  
    let checkEmail=await studentCollection.findOne({sEmail})
    if(checkEmail){
     return res.send({status:0, msg:"email already exist"})
    }
    let insertRes= await studentCollection.insertOne(obj)
    let resObj={
      status:1,
      msg:"Data insert",
      insertRes
    }
    res.send(resObj);
    
});
app.delete("/student-delete/:id",async(req, res)=>{
  let {id}=req.params;
  const myDB = await dbConnection();
  const studentCollection = myDB.collection("Students");
  let delRes= await studentCollection.deleteOne({_id:new ObjectId(id)})
  let resObj={
      status:1,
      msg:"Data Delete",
      delRes

    }
    console.log(resObj)
  res.send(resObj)
});
app.put("/student-update/:id",async(req,res)=>{
  let {id}=req.params;
  let {sName, sEmail}=req.body;
  let obj={}
  if(sName!=="" && sName!==undefined && sName!==null)
  {
    obj['sName']=sName;
  }
  if(sEmail!=="" && sEmail!==undefined && sEmail!==null)
  {
    obj['sEmail']=sEmail;
  }
  let myDB=await dbConnection()
  const studentCollection = myDB.collection("Students");
  let upRes= await studentCollection.updateOne({_id:new ObjectId(id)},{$set:obj})
  let resObj={
    status:1,
    msg:"Data Update",
    upRes
  }
  res.send(resObj)
})
app.listen(8000);
