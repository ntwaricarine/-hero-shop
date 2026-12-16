"use client";
import { useState } from "react";
const products = [
 {id:1,name:"Essential Hoodie",type:"Clothing",price:28500,image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85",tag:"BEST SELLER"},
 {id:2,name:"Urban Runner Sneakers",type:"Shoes",price:42000,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85",tag:"NEW"},
 {id:3,name:"Classic Street Jacket",type:"Clothing",price:56000,image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85",tag:"POPULAR"},
 {id:4,name:"Court Classic Sneakers",type:"Shoes",price:39000,image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85",tag:"SALE"},
 {id:5,name:"Relaxed Fit T-Shirt",type:"Clothing",price:18000,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85",tag:"EVERYDAY"},
 {id:6,name:"Street Kicks",type:"Shoes",price:47500,image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=85",tag:"TRENDING"},
 {id:7,name:"Modern Denim Jeans",type:"Clothing",price:35000,image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=85",tag:"JUST IN"},
 {id:8,name:"Leather Shoes",type:"Shoes",price:52000,image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=85",tag:"PREMIUM"},
 {id:9,name:"Everyday White Shirt",type:"Clothing",price:22000,image:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=85",tag:"NEW"},
 {id:10,name:"Classic Denim Jacket",type:"Clothing",price:49000,image:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&q=85",tag:"POPULAR"},
 {id:11,name:"Casual Black T-Shirt",type:"Clothing",price:19000,image:"https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=800&q=85",tag:"EVERYDAY"},
 {id:12,name:"Smart Casual Trainers",type:"Shoes",price:44500,image:"https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=85",tag:"TRENDING"},
 {id:13,name:"Weekend Hoodie",type:"Clothing",price:32000,image:"https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=800&q=85",tag:"COMFORT"},
 {id:14,name:"Sport Sneakers",type:"Shoes",price:48000,image:"https://images.unsplash.com/photo-1461886573748-f3d7be1edba5?auto=format&fit=crop&w=800&q=85",tag:"ACTIVE"},
 {id:15,name:"Relaxed Casual Trousers",type:"Clothing",price:38000,image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=85",tag:"JUST IN"},
 {id:16,name:"Minimal Leather Trainers",type:"Shoes",price:55000,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=800&q=85",tag:"PREMIUM"}
];
const money=(n:number)=>"RWF "+n.toLocaleString("en-US");
export default function Home(){
 const [filter,setFilter]=useState("All"),[bag,setBag]=useState<number[]>([]),[menu,setMenu]=useState(false);
 const shown=products.filter(p=>filter==="All"||p.type===filter);
 return <main>
  <div className="announcement">FRESH STYLE FOR EVERY DAY ✦ FREE DELIVERY OVER RWF 100,000</div>
  <header><a className="logo" href="#">HERO<span>SHOP.</span></a><button className="hamburger" onClick={()=>setMenu(!menu)}>☰</button><nav className={menu?"open":""}><a href="#shop">Shop all</a><a href="#shop" onClick={()=>setFilter("Clothing")}>Clothing</a><a href="#shop" onClick={()=>setFilter("Shoes")}>Shoes</a><a href="#story">Our story</a></nav><a className="bag" href="#shop">BAG ({bag.length}) ↗</a><div className="header-contact"><a href="tel:+250799608144">CALL US</a><a href="https://wa.me/250799608144" target="_blank" rel="noreferrer">WHATSAPP</a></div></header>
  <section className="hero"><div className="hero-copy"><p className="eyebrow">THE NEW EVERYDAY UNIFORM</p><h1>STYLE THAT<br/><i>moves</i> WITH YOU.</h1><p>Good clothes. Great shoes. Unstoppable confidence. Find your next favourite look at HeroShop.</p><a className="button" href="#shop">EXPLORE THE DROP ↗</a><small>✳ MADE FOR YOUR EVERY DAY</small></div><div className="hero-photo"><span>NEW SEASON<br/>NO. 01 / 26</span></div></section>
  <div className="ticker">FIND YOUR FIT ✳ OWN YOUR LOOK ✳ STEP OUT BOLD ✳ FIND YOUR FIT ✳ OWN YOUR LOOK ✳</div>
  <section className="shop" id="shop"><div className="heading"><div><p className="eyebrow">CURATED FOR YOU</p><h2>The good stuff<span>.</span></h2></div><p>Fresh fits and footwear to take you wherever you are going.</p></div><div className="filters">{["All","Clothing","Shoes"].map(x=><button className={filter===x?"active":""} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div>
  <div className="grid">{shown.map(p=><article className="product" key={p.id}><div className="product-photo"><img src={p.image} alt={p.name}/><b>{p.tag}</b><button onClick={()=>setBag(v=>[...v,p.id])} aria-label={"Add "+p.name+" to bag"}>+</button></div><div className="product-info"><div><small>{p.type}</small><h3>{p.name}</h3></div><strong>{money(p.price)}</strong></div></article>)}</div><p className="feedback" aria-live="polite">{bag.length?bag.length+" item(s) in your bag — nice choice!":""}</p></section>
  <section className="story" id="story"><div className="story-photo"/><div className="story-copy"><p className="eyebrow">MORE THAN A LOOK</p><h2>Show up as<br/><i>yourself.</i></h2><p>HeroShop is about feeling good in what you wear. From your new sneakers to your favourite everyday tee, find pieces that feel like you.</p><a href="#shop">FIND YOUR EVERYDAY ↗</a></div></section>
  <section className="newsletter"><p className="eyebrow">GOOD THINGS, OCCASIONALLY</p><h2>Stay in the <i>loop.</i></h2><p>New drops, fresh looks and little surprises.</p><form onSubmit={e=>{e.preventDefault();alert("Thanks for joining HeroShop!");}}><input type="email" placeholder="Your email address" required/><button>COUNT ME IN ↗</button></form></section>
  <footer><a className="logo" href="#">HERO<span>SHOP.</span></a><p>Wear your confidence. © 2026 HeroShop.</p><div className="footer-contact"><a href="tel:+250799608144">Call: +250 799 608 144</a><a href="https://wa.me/250799608144" target="_blank" rel="noreferrer">WhatsApp: +250 799 608 144</a></div></footer><a className="whatsapp-float" href="https://wa.me/250799608144" target="_blank" rel="noreferrer" aria-label="Chat with HeroShop on WhatsApp">WhatsApp ↗</a>
 </main>;
}
