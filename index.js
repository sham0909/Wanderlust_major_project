let express = require("express");
let path = require("path");
let app = express();
let mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.get("/", (req, res) => {
  res.send("Hi, I am root");
});

/*app.get("/testListing",async (req,res)=>{
    let sampleListing = new Listing({
        title:"Apna Makan",
        description:"Hey this is a house for you",
        price:1200,
        location:"Pune",
        country:"India"
    });

    await sampleListing.save();
    console.log("Sample saved");
    res.send("Done");
});
*/

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});

// index route
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("index.ejs", { allListings });
});

// new route
app.get("/listings/new", (req, res) => {
  res.render("new.ejs");
});

// show route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let ind = await Listing.findById(id);
  res.render("show.ejs", { ind });
});

// create route
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

// edit route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  let ind = await Listing.findById(id);
  res.render("edit.ejs", { ind });
});

//update route
app.put("/listings/:id",async(req,res)=>{
  let {id} = req.params;
  await Listing.findByIdAndUpdate(id,{...req.body.listing});
  res.redirect("/listings");
})

//delete route
app.delete("/listings/:id",async(req,res)=>{
  let {id} = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings");
})