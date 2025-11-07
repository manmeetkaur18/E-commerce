import express from "express";
const router = express.Router();

import userSignUpController from "../controller/user/userSignUp.js";
import userSignInController from "../controller/user/userSignIn.js";
import userDetailsController from "../controller/user/userDetails.js";
import authToken from "../middleware/authToken.js";
import userLogout from "../controller/user/userLogout.js";
import allUsers from "../controller/user/allUsers.js";
import updateUser from "../controller/user/updateUser.js";

import UploadProductController from "../controller/product/uploadProduct.js";
import getProductController from "../controller/product/getProduct.js";
import updateProductController from "../controller/product/updateProduct.js";
import getCategoryProduct from "../controller/product/getCategoryProductOne.js";
import getCategoryWiseProduct from "../controller/product/getCategoryWiseProduct.js";
import getProductDetails from "../controller/product/getProductDetails.js";
import searchProduct from "../controller/product/searchProduct.js";
import filterProductController from "../controller/product/filterProduct.js";

import addToCartController from "../controller/user/addToCartController.js";
import countAddToCartProduct from "../controller/user/countAddToCartProduct.js";
import addToCartViewProduct from "../controller/user/addToCartViewProduct.js";
import updateAddToCartProduct from "../controller/user/updateAddToCartProduct.js";
import deleteAddToCartProduct from "../controller/user/deleteAddToCartProduct.js";

// ✅ Auth Routes
router.post("/signup", userSignUpController);
router.post("/signin", userSignInController);
router.get("/user-details", authToken, userDetailsController);
router.get("/logout", authToken, userLogout);

// ✅ Admin Routes
router.get("/all-users", authToken, allUsers);
router.put("/update-user", authToken, updateUser);

// ✅ Product Routes
router.post("/products", authToken, UploadProductController);
router.get("/products", getProductController);
router.put("/products/:id", authToken, updateProductController);
router.get("/products/categories", getCategoryProduct);
router.get("/products/category/:category", getCategoryWiseProduct);
router.get("/products/:id", getProductDetails);
router.get("/search", searchProduct);
router.post("/products/filter", filterProductController);

// ✅ Cart Routes
router.post("/cart", authToken, addToCartController);
router.get("/cart/count", authToken, countAddToCartProduct);
router.get("/cart", authToken, addToCartViewProduct);
router.put("/cart/:id", authToken, updateAddToCartProduct);
router.delete("/cart/:id", authToken, deleteAddToCartProduct);

export default router;
