import express from "express";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const port = 3000;

let allPosts = {};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index.ejs", { posts: allPosts });
});


app.get("/post", (req, res) => {
  res.render("post.ejs");
});


app.post("/create-post", (req, res) => {
  const { name, mobile, feild, location } = req.body;

  const newPost = {
    name: name,
    mobile: mobile,
    feild: feild,
    location: location
  };

  const postNumber = Object.keys(allPosts).length + 1;
  [`post${postNumber}`] = newPost;

  res.redirect("/");
});

app.listen(port, () => {
  console.log("Server running at http://localhost:" + port);
});
