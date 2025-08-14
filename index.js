const express=require("express");
const app=express();
const path=require("path");
const {v4:uuidv4}=require("uuid");
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
let port=8080;

let posts=[
    {
        id: uuidv4(),
        name:"Shraddha Khapra",
        Content:" I Love coding"
    },
    {
         id:uuidv4(),
        name:"Physics wallah",
        Content:" I Love coding and to play cricket"
    },
    {
         id:uuidv4(),
        name:"Aman Dhattarwal",
        Content:" I Love nothing and scare people"
    }
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>{
        return p.id===id;
    });
    res.render("show.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newContent=req.body.Content;
    let post=posts.find((p)=>{
        return id===p.id;
    });
    post.Content=newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=>{
        return id===p.id;
    });
    res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p)=>{
       return id!==p.id;
    });
    res.redirect("/posts");
});

app.post("/posts",(req,res)=>{
    let {name,Content}=req.body;
    let id=uuidv4();
    posts.push({id,name,Content});
    res.redirect("/posts");
});

app.listen(port,()=>{
    console.log(`Listning on ${port}`);
});
