import express from "express"
import Redis from "ioredis"
const app = express();
const redis = new Redis('redis://localhost:6379');
const bannerkey = "app:banner"

// app.get("/redis", async (req, res) => {
//     const reply = await redis.g;
//     res.json({redis: reply});   
// })
app.use(express.json());
app.post("/banner", async (req, res) => {

    await redis.set(bannerkey, req.body.message || "welcome to chai aur code ");

    res.json({ success: true });

})
//get banner endpoint
app.get("/banner", async (req, res) => {


    const reply = await redis.get(bannerkey);
    res.json({ reply });

})
app.delete("/banner", async (req, res) => {


    await redis.del(bannerkey);
    res.json({ success: true });

})
app.get("/banner/exists", async (req, res) => {


    const exist = await redis.exists(bannerkey);
    res.json({ exists: exist });

})
app.listen(3000, () => {
    console.log("Server started on port 3000");
})

