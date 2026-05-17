const router = require("express").Router();

const {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");


// CREATE
router.post("/", createProduct);

// GET ALL
router.get("/", getProducts);

// GET ONE
router.get("/:id", getProduct);

// UPDATE
router.patch("/:id", updateProduct);

// DELETE
router.delete("/:id", deleteProduct);


module.exports = router;