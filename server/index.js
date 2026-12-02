import express from 'express'
import mysql from 'mysql'
import cors from 'cors'
import dotenv from 'dotenv'
import session from 'express-session'
import cookieParser from 'cookie-parser'
import bodyParser  from 'body-parser'
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["POST", "GET", "DELETE", "PUT"],
    credentials: true
    }));
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.json());
app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'Lax',
        secure: false,
        maxAge: 1000*60*60*24
    }
}))

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "rental"
    
})

app.get('/', (req,res)=>{
    if(req.session.name){
        return res.json({valid: true, name: req.session.name, role: req.session.role})
    }
    else{
        return res.json({valid: false})
    }
})

app.post('/logout', (req,res)=>{
    req.session.destroy((err)=>{
        if(err){
            console.log(err);
            return res.json({message: "logout failed"})
        }
        res.clearCookie('connect.sid');
        return res.json({message: "Logged out successfully"})
    })
})

app.post('/create', (req,res)=>{
    const sql = "INSERT INTO users(`email`, `name`, `role`, `password`) VALUES(?)"
    const values = [
        req.body.email,
        req.body.name,
        req.body.role,
        req.body.password
    ]
    db.query(sql, [values], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.post('/receive', (req,res)=>{
    const sql = "SELECT * FROM users WHERE `email` = ? AND `password` = ?"
    const values = [
        req.body.email,
        req.body.password,
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            req.session.name = data[0].name;
            req.session.role = data[0].role;
            return res.status(200).json({status:"Success", role: data[0].role})
        }
        else{
            return res.status(200).json({status:"Fail"});
        }
    })
})

app.get('/collect', (req,res)=>{
    const sql = "SELECT * FROM users"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            res.status(200).json({status: "Success", role: data[0].role, name: data[0].name})
        }
        else{
            return res.status(200).json({status: "Fail"})
        }
    })
})

app.get('/fetch-users', (req,res)=>{
    const sql = "SELECT * FROM users"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.json("Error")
        }
        if(data.length > 0){
            return res.json(data)
        }
        else{
            return res.json({status: "Fail"})
        }
    })
})

app.get('/fetch-payments', (req,res)=>{
    const sql = "SELECT * FROM payments"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(400).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({status: "Fail"})
        }
    })
})

app.post('/houses', (req,res)=>{
    const sql = "INSERT INTO Houses(`house_number`,`type`,`rent`,`status`)VALUES(?)"
    const values = [
        req.body.house_number,
        req.body.type,
        req.body.rent,
        req.body.status
    ]
    db.query(sql,[values],(err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.get('/fetch-houses', (req,res)=>{
    const sql = "SELECT * FROM Houses"
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(400).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({status: "Fail"})
        }
    })
})

app.get('/fetch', (req,res)=>{
    const sql ="SELECT tenants.id AS tenant_id,tenants.name,tenants.phone,tenants.house_id,tenants.move_in,Houses.id AS house_id,Houses.house_number,Houses.type,Houses.status,Houses.rent FROM tenants LEFT JOIN Houses ON tenants.house_id = Houses.id ORDER BY tenants.name DESC "
    db.query(sql, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            res.status(200).json(data)
        }
        else{
            return res.status(200).json({status: "Fail", error:"No data found"})
        }
    })
})

app.delete('/tenantdelete/:id', async (req,res)=>{
    const sql = "DELETE FROM tenants WHERE id = ?"
    const tenantID = req.params.id

    try {
    await db.query(sql, [tenantID]);
    res.json("Tenant deleted successfully")
    } catch (err) {
        console.log(err)
        res.status(500).json("Error while deleting Tenant")
    }
  
})

app.delete ('/housedelete/:id', async (req,res)=>{
    const sql = "DELETE FROM Houses WHERE id = ?"
    const houseID = req.params.id
    try {
        await db.query(sql, [houseID]);
        return res.json("House deleted successfully")
    } catch (error) {
        console.log(error)
        return res.status(500).json("Error while deleting House")
    }

})

app.get('/house/:id', (req,res)=>{
    const HouseID = req.params.id
    const sql = "SELECT * FROM Houses WHERE id = ?"
    db.query(sql, [HouseID], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(400).json({message: "Failed to fetch data"})
        }
    })
})

app.put('/updatehouse/:id', (req,res)=>{
    const HouseID = req.params.id
    const sql = "UPDATE Houses SET`house_number`=?,`type`=?,`rent`=?,`status`=? WHERE id = ?"
    const values = [
        req.body.house_number,
        req.body.type,
        req.body.rent,
        req.body.status,
        HouseID
    ]
    db.query(sql,values,(err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json({message: "Failed to update Houses"})
        }
        return res.status(200).json(data)
    })
})

app.post('/apply', (req,res)=>{
    const sql = "INSERT INTO tenants(`name`,`phone`,`house_id`,`move_in`) VALUES(?,?,?,?)"
    const values = [
        req.body.name,
        req.body.phone,
        req.body.house_id,
        req.body.move_in
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(400).json(err)
        }
        return res.status(200).json(data)
    })
})


app.get('/apply/:id', (req,res)=>{
    const HouseID = req.params.id
    const sql = "SELECT * FROM Houses WHERE id = ?"
    db.query(sql, [HouseID], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(400).json({message: "Failed to fetch data"})
        }
    })
})

app.get('/pay/:id', (req,res)=>{
    const payID = req.params.id
    const sql = "SELECT Houses.*, tenants.id AS tenant_id, tenants.name,tenants.phone,tenants.move_in FROM tenants JOIN Houses ON tenants.house_id = Houses.id WHERE tenants.id = ?"
    db.query(sql, [payID], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        if(data.length > 0){
            return res.status(200).json(data)
        }
        else{
            return res.status(200).json({message: "Failed to get data"})
        }
    })
})

app.get('/properties', (req,res)=>{
    const name = req.session.name;
    if(!name) return res.json({valid: false, message: "Not logged in"})
        const sql = "SELECT Houses.*,  tenants.id as tenant_id, tenants.name,tenants.phone,tenants.move_in FROM tenants JOIN Houses ON tenants.house_id = Houses.id WHERE tenants.name = ?"

    db.query(sql, [name], (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.post('/pay', (req,res)=>{
    const sql = "INSERT INTO payments(`tenant_id`, `amount`, `month_paid`, `method`, `payment_date`) VALUES(?,?,?,?,?)"
    const values = [
        req.body.tenant_id,
        req.body.amount,
        req.body.month_paid,
        req.body.method,
        req.body.payment_date
    ]
    db.query(sql, values, (err,data)=>{
        if(err){
            console.log(err)
            return res.status(500).json("Error")
        }
        return res.status(200).json(data)
    })
})

app.listen(PORT, ()=>{
    console.log(`Server running on ${PORT}`)
})