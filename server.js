const express = require("express");
const cors = require("cors");
const PORT=3000;
const app = express();

app.use(cors());
app.use(express.json());

// Dummy Data
let posts = [
    {
        id: 1,
        title: "Angular",
        content: "Angular CRUD Application"
    },
    {
        id: 2,
        title: "Node.js",
        content: "Express CRUD API"
    }
];

// ==========================================
// Home Route
// ==========================================
app.get("/", (req, res) => {
    res.send("Welcome to Node.js Post CRUD API");
});

// ==========================================
// GET All Posts
// ==========================================
app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

// ==========================================
// GET Post By ID
// ==========================================
app.get("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const post = posts.find(post => post.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post Not Found"
        });
    }

    res.status(200).json(post);
});

// ==========================================
// CREATE Post
// ==========================================
// Create post
app.post("/posts", (req, res) => {

  console.log(req.body); // Check if data arrives

  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and Content are required"
    });
  }

  const newPost = {
    id: posts.length ? posts[posts.length - 1].id + 1 : 1,
    title,
    content
  };

  posts.push(newPost);

  console.log(posts);

  res.status(201).json(newPost);
});


// ==========================================
// UPDATE Post
// ==========================================
app.put("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const { title, content } = req.body;

    const post = posts.find(post => post.id === id);

    if (!post) {
        return res.status(404).json({
            message: "Post Not Found"
        });
    }

    post.title = title;
    post.content = content;

    res.status(200).json({
        message: "Post Updated Successfully",
        post
    });

});

// ==========================================
// DELETE Post
// ==========================================
app.delete("/posts/:id", (req, res) => {

    const id = Number(req.params.id);

    const postIndex = posts.findIndex(post => post.id === id);

    if (postIndex === -1) {
        return res.status(404).json({
            message: "Post Not Found"
        });
    }

    const deletedPost = posts.splice(postIndex, 1);

    res.status(200).json({
        message: "Post Deleted Successfully",
        post: deletedPost[0]
    });

});

// ==========================================
// Start Server
// ==========================================
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});