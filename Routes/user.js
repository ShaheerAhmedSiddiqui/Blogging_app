const Router = require("express");
const USER = require("../Model/user");
const BLOGS = require("../Model/blog");

const router = Router();

router.get("/signin", (req, res) => {
    res.render("signin")
})
router.get("/signup", (req, res) => {
    res.render("signup")
})

router.post("/signin", async (req, res) => {
    const { email, password } = req.body;
    try {
        const token = await USER.matchPasswordAndCreateToken(email, password);
        console.log("token", token);
        return res.cookie("token", token).redirect("/");
    } catch (error) {
        res.render("signin", {
            error: "incorrect email or password"
        })
    }


})
router.post("/signup", async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const user = await USER.create({ fullName, email, password });
        const blogs = await BLOGS.find({}).populate("createdBy");
        res.locals.user = user;
        return res.render("home",  { blogs });
    } catch (error) {
        console.log("Signup Error:", error);
        return res.send("Signup failed");
    }
});

router.get("/logout", (req, res) => {
    res.clearCookie("token").redirect("/");
})
module.exports = router;