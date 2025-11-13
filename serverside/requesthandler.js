import userSchema from "./Schema/user.model.js";
import productSchema from "./Schema/product.model.js"
import bcrypt from "bcrypt"
import { Schema } from "mongoose";
import jwt from "jsonwebtoken";

let salt = 10;

export async function register(req, res) {
    try {
        const { name, gender, email, pass, cpass, role } = req.body;
        const hashpass = await bcrypt.hash(pass, salt)

        if (!req.body) {
            res.send("enter datas correctly")
        }
        if (pass != cpass) {
            res.send("password does not matches enter correctly")
        }
        await userSchema.create({ name, gender, email, pass: hashpass, role });
        res.redirect("/");
    } catch (error) {
        res.status(404).send(error)

    };
}




export async function login(req, res) {
    try {
        const { email, pass } = req.body;

        let data = await userSchema.findOne({ email })

        const token = jwt.sign({ id: data._id, role: data.role },process.env.JWT_KEY, { expiresIn: "1d" });


        let com = bcrypt.compare(pass, data.pass);

        if (!data) {
            res.status(404).json({ msg: "invalid data" })
        }
        if (email !== data.email) {
            res.status(404).json({ msg: "invalid email" })
        }
        if (com == false) {
            res.status(404).json({ msg: "invalid password" })
        }
        if (data.role == 'buyer') {
            res.status(200).json({ msg: "success", role: data.role, token })
        }
        if (data.role == "seller") {
            res.status(200).json({ msg: "sellerlogin success", role: data.role, token })
        }


    } catch (error) {
        res.status(404).json({ msg: "error" })

    };
}

// products 



export async function add(req, res) {
    try {
        const { product, category, price } = req.body;
        await productSchema.create({ product, category, price });
        res.redirect("./homesell.html");
    } catch (error) {
        res.status(404).send(error)
    };
}


export async function display(req, res) {
    try {
        const data = await productSchema.find();
        res.status(200).send(data);
    } catch (error) {
        res.status(404).send(error)
    }
}



export async function deleted(req, res) {
    try {
        const { id } = req.body;
        await productSchema.deleteOne({ _id: id });
        res.redirect("/homesell.html");
    } catch (error) {
        res.status(500).send(error)
    }

}



export async function edited(req, res) {
    try {
        const { id, product, category, price } = req.body;
        let data = { product, category, price }
        await productSchema.updateOne({ _id: id }, { $set: data });
        res.redirect("/homesell.html")
    }
    catch (error) {
        res.send(error)
    }

}