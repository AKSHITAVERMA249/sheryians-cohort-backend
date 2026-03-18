//server ko create krna 
//server ko config krna 

const express = require("express")

const app= express()

app.use(express.json())

const notes=[]
//POST /notes
app.post("/notes", (req,res)=>{
    notes.push(req.body)

    res.status(201).json({
        message:"NOTE IS SUCCESSFULLY CREATED"
    })
})
//GET /notes
app.get("/notes",(req,res)=>{
    res.status(200).json({
        notes: notes    
    })
})

//DELETE /note/:index
app.delete("/notes/:index", (req,res)=>{
    delete notes[req.params.index]

    res.status(204).json({
        message:"deleted successfully"
    })
})

//PATCH /notes/:index
app.patch(".notes/:index",(req,re)=>{
    notes[req.params.index].description=req.body.description

    res.status(200).json({
        message:"note updates successfully"
    })
})
module.exports=app