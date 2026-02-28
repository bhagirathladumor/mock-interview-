let express = require("express");
let multer = require("multer");
let fs = require("fs");
let path = require("path");
let PORT = 9000;

let app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded());
app.use(express.static("public"));

let storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

let upload = multer({ storage: storage });

let allUsers = [
 {
  Id: "201",
  Name: "Hardik Pandya",
  Email: "hardikpandya@gmail.com",
  Phone: 9876543211,
  Image: "",
},
{
  Id: "202",
  Name: "Jasprit Bumrah",
  Email: "jaspritbumrah@gmail.com",
  Phone: 9988776655,
  Image: "",
},
{
  Id: "203",
  Name: "MS Dhoni",
  Email: "msdhoni@gmail.com",
  Phone: 9876501234,
  Image: "",
},
{
  Id: "204",
  Name: "Ravindra Jadeja",
  Email: "ravindrajadeja@gmail.com",
  Phone: 9898989898,
  Image: "",
},
];
let id = 205;
app.post("/insertUser", upload.single("Image"), (req, res) => {
  const user = req.body;
  user.Id = id;
  id++;
  user.Image = req.file ? req.file.filename : "";
  allUsers.push(user);
  res.redirect("/");
});

app.post("/updateUser", upload.single("Image"), (req, res) => {
  allUsers = allUsers.map((user) => {
    if (user.Id == req.body.Id) {
      req.body.Image = req.file ? req.file.filename : user.Image;
      return req.body;
    } else {
      return user;
    }
  });
  return res.redirect("/");
});

app.get("/editUser", (req, res) => {
  const user = allUsers.find((user) => user.Id == req.query.id);
  if (!user) {
    return res.redirect("/");
  }
  res.render("updateForm", { user });
});

app.get("/", (req, res) => {
  let searchQuery = req.query.search || "";
  let filteredUsers = allUsers;
  
  if (searchQuery) {
    filteredUsers = allUsers.filter((user) => 
      user.Name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.Email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.Phone.toString().includes(searchQuery)
    );
  }
  
  res.render("home", {
    allUsers: filteredUsers,
    name: "bhagirath ladumor",
    searchQuery,
  });
});

app.get("/form", (req, res) => {
  res.render("form");
});

app.get("/deleteUser", (req, res) => {
  const user = allUsers.find((user) => user.Id == req.query.id);
  
  if (user && user.Image) {
    const imagePath = path.join(__dirname, "public", user.Image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }
  }
  
  allUsers = allUsers.filter((user) => user.Id != req.query.id);
  res.redirect("/");
});

app.get("/homePage", (req, res) => {
  res.render("home", {
    allUsers,
  });
});

app.listen(PORT, (err) => {
  if (err) {
    console.log(`Server is not started 😢:= ${err}`);
    return false;
  }
  console.log("Server is started! 😂😂");
});
