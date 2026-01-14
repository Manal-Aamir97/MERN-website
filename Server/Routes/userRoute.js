import express from "express";
import {create, getUsers} from "../Controller/userController.js";

const route = express.Router();

route.post("/user", create);
route.get("/", (req, res) => {
    return res.send("API is working");
});
route.get("/users", getUsers);


export default route;