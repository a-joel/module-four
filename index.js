const express = require("express");
const app = express();
const createProductRouter = require("./routes/createProduct");

const products = [
  {
    "name": "Galaxy S25 Ultra",
    "price": 170000,
    "category": "Phone",
    "stock": 399
  },
  {
    "name": "Galaxy S24 Ultra",
    "price": 170000,
    "category": "Phone",
    "stock": 399
  },
  {
    "name": "iPhone 16",
    "price": 70000,
    "category": "Phone",
    "stock": 299
  },
  {
    "name": "Mac Book 4 Pro",
    "price": 170000,
    "category": "Laptop",
    "stock": 299
  },
  {
    "name": "Galaxy Book 4 Pro",
    "price": 170000,
    "category": "Laptop",
    "stock": 399
  }
];
let nextId = 1;
app.use(express.json());
app.use(createProductRouter);

//This is the root path which gives the information of this API
app.get("/", (req, res) => {
  console.log("Home Page");
  res.status(200).send({
    message: "Welcome to the Home page!",
    data: products,
    adddata: "To add a product, POST to /products with JSON body.",
  });
});

//this middleware used to pass the array into another file
app.use((req, res, next) => {
  req.product = products;
  req.nextId = nextId;
  next();
});

//This is the main end point. It accept the request and add the data in the array
//Create Operation
app.post("/add-product", (req, res) => {
  console.log("Add Product here");

  const { name, price, category, stock } = req.body;

  if (!name) return res.send({ message: "Name Error" });
  if (!price) return res.send({ message: "Price Error" });
  if (!category) return res.send({ message: "category Error" });
  if (!stock) return res.send({ message: "Stock Error" });

  const newProduct = {
    id: String(nextId++),
    name: String(name),
    price: parseFloat(price),
    category: String(category),
    stock: parseInt(stock),
  };

  products.push(newProduct);
  return res
    .status(201)
    .send({ message: "Data added successfully", data: products });
});
console.log(products[nextId]);


//This middleware is the products show end point. Here you see all the created product.
//Read Operation
app.get("/show-product", (req, res) => {
  res.status(200).send({ message: "This the products data", data: products });
});


//This middle update a data in the array
//Update Operation
app.patch('/update-product/:id', (req, res) => {
    const id = req.params.id;
    const updateProduct = req.body;

    if(isNaN(id) || id <= 0) {
        return res.status(400).send({message: "Invalid ID"});
    }

    products[id] = {...products[id], ...updateProduct};

    //Printing the data for confirmation
    console.log(products[id]);
    console.log(id);

    //after confrimation sending request
    res.status(200).send({message: "Successfully updated", update: updateProduct, data: products});
})


//In this midleware we have implemented the delete
//Delete Operation
app.delete('/delete-product/:id', (req, res) => {
    const id = req.params.id;

    if(isNaN(id) || id <= 0) {
        return res.status(400).send({message: "Invalid ID"});
    }

    products.splice(id, 1);
    res.status(200).send({message: "The data deleted successfully.", deleted: products[id], data: products});
});


//This middle is used to make our 8080 port running in the server
app.listen(8080, (req, res) => {
  console.log("Server running on http://localhost:8080 ");
});
