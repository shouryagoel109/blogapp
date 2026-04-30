import express from "express"; 
import mongoose from "mongoose"; 
import cors from "cors";

 
const app = express(); 
const PORT = 5000; 
 
app.use(cors());
app.use(express.json()); 
 
const blogSchema = new mongoose.Schema({ 
    user: String, 
    title: String, 
    content: String 
}) 
 
mongoose.connect("mongodb://localhost:27017/WebTech").then(() => { 
    console.log("Connected to the server"); 
}).catch ((err) => { 
    console.error("Error connecting:", err); 
}) 
 
const Blog = mongoose.model("blogs", blogSchema); 
 
app.get("/", (req, res) => { 
    res.json({ 
        "message": "Welcome to the API endpoint" 
    }) 
}) 
 
 
app.get('/posts', async(req, res) => { 
    try { 
        const blogs = await Blog.find(); 
 
        res.status(200).send(blogs); 
    } catch (err) { 
        res.status(500).json({ 
            error: err.message 
        }) 
    } 
}) 
 
 
app.post('/posts', async(req, res) => { 
    try { 
        const blog = new Blog(req.body);  
        await blog.save(); 
        res.status(201).send(blog); 
    } catch (err) { 
        res.status(400).json({ 
            error: err.message 
        }); 
    } 
}) 
 
app.put("/posts/:id", async(req, res) => { 
    try { 
        const blog = await Blog.findById(req.params.id); 
        blog.title = req.body.title; 
        blog.content = req.body.content; 
        await blog.save(); 
        res.status(200).send(blog); 
    } catch (err) { 
        res.status(400).json({ 
            error: err.message 
        }) 
    } 
}) 
 
app.delete("/posts/:id", async(req, res) => { 
    try { 
        const blog = await Blog.findByIdAndDelete(req.params.id); 
        if (!blog) { 
            console.log("Error loading blog or blog not found"); 
        } 
        res.status(200).json({ 
            message: "blog deleted" 
        }) 
    } catch (err) { 
        res.status(400).json({ 
            error: err.message 
        }) 
    } 
}) 
 
 
app.listen(PORT, () => { 
    console.log("Server is listening on port:", PORT); 
})