require("dotenv").config();
const exprees = require('express');
const app = exprees();
const mongoose = require('mongoose');
const port = process.env.PORT || 8080;
const url = process.env.MONGO_URL;
const {holding} = require('./models/HoldingsModel');
const {position} = require('./models/PostionsModel');
const {order} = require('./models/OrdersModel');
const cors = require('cors');
const bodyParser = require('body-parser');
const session = require('express-session');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('./models/UserModel');

app.use(
  cors({
    origin: [
    "http://localhost:5173",
    "http://localhost:3000"
    ],
    credentials: true,
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const sessionOpt = {
    secret : "thissholudbesecret",
    resave : false ,
    saveUninitialized : true,
    cookie : {
        httpOnly : true ,
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000 
    }
}
app.use(session(sessionOpt));


/// passport setup
/// Passport configuration
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req,res,next)=>{
    res.locals.currentUser = req.user; // Make currentUser available in all templates
    next();
})


async function main() {
  try {
    await mongoose.connect(url);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}
 
main();

/// routes for adding data to databse for testing purpose

// app.get('/addHoldings',(req,res)=>{

//   let tempholdings = [
//   {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
//   {
//     name: "SGBMAY29",
//     qty: 2,
//     avg: 4727.0,
//     price: 4719.0,
//     net: "-0.17%",
//     day: "+0.15%",
//   },
//   {
//     name: "TATAPOWER",
//     qty: 5,
//     avg: 104.2,
//     price: 124.15,
//     net: "+19.15%",
//     day: "-0.24%",
//     isLoss: true,
//   },
//   {
//     name: "TCS",
//     qty: 1,
//     avg: 3041.7,
//     price: 3194.8,
//     net: "+5.03%",
//     day: "-0.25%",
//     isLoss: true,
//   },
//   {
//     name: "WIPRO",
//     qty: 4,
//     avg: 489.3,
//     price: 577.75,
//     net: "+18.08%",
//     day: "+0.32%",
//   },
// ];

// tempholdings.forEach((item)=>{
//     const newHolding = new holding({
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//     });
//     newHolding.save();

// })
// res.send("Holdings added successfully");
// })




// app.get("/addpostions",(req,res)=>{

//     let temppositions = [
//       {
//         product: "CNC",
//         name: "EVEREADY",
//         qty: 2,
//         avg: 316.27,
//         price: 312.35,
//         net: "+0.58%",
//         day: "-1.24%",
//         isLoss: true,
//       },
//       {
//         product: "CNC",
//         name: "JUBLFOOD",
//         qty: 1,
//         avg: 3124.75,
//         price: 3082.65,
//         net: "+10.04%",
//         day: "-1.35%",
//         isLoss: true,
//       },
//     ];

//     temppositions.forEach((item)=>{
//         const newposition = new position({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//         });
//         newposition.save();

//     });
//     res.send("Positions added successfully");


// });


// route for geting all holdings data 

app.get("/allHoldings",async(req,res)=>{
    let allHoldings =  await holding.find({});
    res.json(allHoldings);
})

// route for geting all positions data

app.get("/allPositions",async(req,res)=>{
    let allPositions =  await position.find({});
    res.json(allPositions);
})

// route for adding the order 
app.post("/addOrder", async (req, res) => {
  try {
    console.log(" Order received:", req.body);

    const { name, qty, price, mode } = req.body;

    const newOrder = new order({
      name,
      qty: Number(qty),
      price: Number(price),
      mode,
    });

    await newOrder.save();

    res.status(201).json({ message: "Order added successfully" });
  } catch (err) {
    console.error(" Order save error:", err);
    res.status(500).json({ error: "Order not saved" });
  }
});

/// route for getting all orders

app.get("/allOrders",async(req,res)=>{
    try {
    let allOrders = await order.find({})
    res.json(allOrders);
    } catch (err) {
        console.error(" Error fetching orders:", err);
        res.status(500).json({ error: "Failed to fetch orders" });
    }
})


/// route to delete an order by id

app.delete("/deleteOrder/:id", async (req, res) => {
  try {
    const orderId = req.params.id;
    await order.findByIdAndDelete(orderId);
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (err) {
    console.error(" Error deleting order:", err);
    res.status(500).json({ error: "Failed to delete order" });
  }
});


//// route for testing user Schema

// app.get("/register",async(req,res)=>{
//     const newuser = new User ({
//         email : "sainipiyushhh",
//         username : "piyushsainiii",
//     })
//     await User.register(newuser,"mypassword123")
//     .then((u)=>{
//         console.log("User registered :",u);
//         res.send("User registered successfully");
//     }).catch((err)=>{
//         console.log(err);
//         res.send("User registration failed");
//     })

// })


//// post route for signup


app.post("/signup",async(req,res)=>{
    try{
        const{username,password,email} = req.body;
        const newuser = new User({
            username: username,
            email: email,
        });
        await User.register(newuser,password);
        res.status(201).json({message : "User registered successfully"});
    }
    catch(err){
        console.error(" User registration error:", err);
        res.status(500).json({error : "User registration failed"});
    }
})


/// post route for login

app.post("/login",passport.authenticate("local" , {failureRedirect: "/login"}),(req,res)=>{
    res.status(200).json({message : "User logged in successfully"});
})


app.listen (port,()=>{
    console.log(`Server is running`);
})  

