require('dotenv').config()
const express = require("express");
const mongoose = require("mongoose");
const path = require("path")
const cookie_parser = require("cookie-parser");
const { checkForAuthenticationCookie } = require("./Middleware/autentication");
const Blogs = require("./Model/blog")
const app = express();
const PORT = process.env.PORT || 8000;
mongoose.connect(process.env.MongoDB_URL)
    .then(e => console.log("MongoDB Connected!!!"));
const userRoute = require("./Routes/user");
const blogRoute = require("./Routes/blog");


app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: false }));
app.use(cookie_parser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")))

app.get("/", async (req, res) => {
    const allBlogs = await Blogs.find({});
    res.render("home", {
        user: req.user,
        blogs: allBlogs,
    })
})

app.use("/user", userRoute);
app.use("/blog", blogRoute);
app.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);
});

