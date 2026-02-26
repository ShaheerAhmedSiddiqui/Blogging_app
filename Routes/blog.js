const { Router } = require("express");
const Blogs = require("../Model/blog")
const USER = require("../Model/user");
const Comment = require("../Model/comment")
const multer = require("multer");
const path = require("path");

const router = Router();

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.resolve("./public/uploads/"));
    },
    filename: function (req, file, cb) {
        const fileName = `${Date.now()}-${file.originalname}`;
        cb(null, fileName);
    }
});

const uploads = multer({ storage: storage });

router.get("/add-new", (req, res) => {
    return res.render("addBlog", {
        user: req.user,
    });
});

router.post("/", uploads.single("coverImgURL"), async (req, res) => {
    const {title, body} = req.body;
    const blog = await Blogs.create({
        title,
        body,
        createdBy: req.user._id,
        coverImgURL:  `/uploads/${req.file.filename}`
    })
    return res.redirect(`/blog/${blog._id}`);
});

router.get("/:id", async(req, res)=>{
    const blog = await Blogs.findById(req.params.id).populate("createdBy");
    const comments = await Comment.find({blogId: req.params.id}).populate("createdBy");
    console.log("blog", blog)
    console.log("comments", comments);
    return res.render("viewBlog", {
        user: req.user,
        viewBlog: blog,
        blogComments: comments, 
    })

})
router.post("/comment/:blogId", async(req, res)=>{
    await Comment.create({
        content: req.body.content,
        blogId: req.params.blogId,
        createdBy: req.user._id,
    });
    return res.redirect(`/blog/${req.params.blogId}`)
})
module.exports = router;