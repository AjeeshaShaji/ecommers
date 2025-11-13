
import { Router } from "express";
import * as rh from "./requesthandler.js" 

const router=Router();

router.route("/register").post(rh.register);

router.route("/login").post(rh.login);

router.route("/add").post(rh.add);

router.route("/display").get(rh.display);

router.route("/delete").delete(rh.deleted);

router.route("/edits").put(rh.edited);

export default router;
