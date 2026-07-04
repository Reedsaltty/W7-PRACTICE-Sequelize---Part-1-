import db from "../model/index.js";
const author = db.author ;



export const createAuthor = async(req , res ) => {
 try {

    const {name , birthYear} = req.body
    const newAuthor = await author.create({
        name : name ,
        birthYear : birthYear
    })
    res.json(newAuthor)
 }catch(err){
     res.status(500).json({ error: err.message || "Internal Server Error" });
 }
}
