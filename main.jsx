import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowDown, ArrowUpRight, Menu, X, ShoppingBag, Plus, Minus, Trash2, Instagram, Search, Check } from "lucide-react";
import "./style.css";

const WA_NUMBER = "5583999999999"; // Troque pelo WhatsApp comercial da loja.
const products = [
  {id:1,name:"T-shirt Essential",category:"Camisetas",price:89.90,tag:"BEST SELLER",color:"Off-white",sizes:["P","M","G","GG"],image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=85"},
  {id:2,name:"Jaqueta Urban",category:"Jaquetas",price:249.90,tag:"NOVO",color:"Preto",sizes:["P","M","G","GG"],image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85"},
  {id:3,name:"Camisa Oversized",category:"Camisetas",price:119.90,tag:"DROP 09",color:"Areia",sizes:["P","M","G","GG"],image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85"},
  {id:4,name:"Denim Straight",category:"Calças",price:189.90,tag:"ESSENCIAL",color:"Azul",sizes:["36","38","40","42","44"],image:"https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1000&q=85"},
  {id:5,name:"Look Monochrome",category:"Moda feminina",price:219.90,tag:"SELEÇÃO 09",color:"Preto",sizes:["P","M","G"],image:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85"},
  {id:6,name:"Streetwear Set",category:"Moda masculina",price:199.90,tag:"LIMITED",color:"Cinza",sizes:["P","M","G","GG"],image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85"}
];
const money = n => n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});

function App(){
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [filter,setFilter]=useState("Todos");
  const [selected,setSelected]=useState(null);
  const [size,setSize]=useState("M");
  const [toast,setToast]=useState("");
  const [email,setEmail]=useState("");
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>30);window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn)},[]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),2400);return()=>clearTimeout(t)},[toast]);
  const visible=useMemo(()=>filter==="Todos"?products:products.filter(p=>p.category===filter),[filter]);
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const count=cart.reduce((s,i)=>s+i.qty,0);
  function add(p,chosen=size){setCart(old=>{const found=old.find(i=>i.id===p.id&&i.size===chosen);return found?old.map(i=>i.id===p.id&&i.size===chosen?{...i,qty:i.qty+1}:i):[...old,{...p,size:chosen,qty:1}]});setToast("Produto adicionado à sacola");setSelected(null);setCartOpen(true)}
  function change(id,sz,delta){setCart(old=>old.map(i=>i.id===id&&i.size===sz?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0))}
  function checkout(){if(!cart.length)return;const lines=cart.map(i=>`${i.qty}x ${i.name} (${i.size}) — ${money(i.price*i.qty)}`).join("\\n");const msg=encodeURIComponent(`Olá! Quero finalizar meu pedido na 09 Multimarcas:\\n${lines}\\n\\nSubtotal: ${money(total)}`);window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`,"_blank")}
  const categories=["Todos","Camisetas","Calças","Jaquetas","Moda feminina","Moda masculina"];
  return <div>
    <div className="announcement">DROP 09 • NOVA COLEÇÃO DISPONÍVEL <span>ENTRE NO UNIVERSO 09</span></div>
    <header className={scrolled?"header scrolled":"header"}>
      <button className="icon-btn mobile" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen?<X/>:<Menu/>}</button>
      <nav className="nav-left"><a href="#colecao">COLEÇÃO</a><a href="#manifesto">MANIFESTO</a><a href="#novidades">NOVIDADES</a></nav>
      <a className="logo" href="#">09<span>.</span><small>MULTIMARCAS</small></a>
      <div className="nav-right"><a href="#colecao" className="search-link"><Search size={16}/> BUSCAR</a><button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/> <span>SACOLA</span><b>{count}</b></button></div>
    </header>
    {menuOpen&&<div className="mobile-menu"><a onClick={()=>setMenuOpen(false)} href="#colecao">Coleção</a><a onClick={()=>setMenuOpen(false)} href="#manifesto">Manifesto</a><a onClick={()=>setMenuOpen(false)} href="#novidades">Novidades</a></div>}
    <main>
      <section className="hero">
        <div className="hero-image"></div><div className="hero-shade"></div>
        <div className="hero-meta"><span>EST. 2026 — BRASIL</span><span>MODA COM IDENTIDADE</span></div>
        <div className="hero-copy"><p className="eyebrow reveal">NÃO É SÓ SOBRE VESTIR.</p><h1>VISTA<br/><i>SUA</i> IDENTIDADE<span>.</span></h1><p className="hero-sub">Uma curadoria de peças para quem transforma presença em expressão.</p><a className="button button-light" href="#colecao">EXPLORAR COLEÇÃO <ArrowUpRight size={17}/></a></div>
        <div className="hero-bottom"><span>01 / 09 — NEW ERA</span><a href="#manifesto">SCROLL PARA DESCOBRIR <ArrowDown size={15}/></a><span>09 MULTIMARCAS</span></div>
      </section>
      <section className="ticker"><div>STYLE IS AN ATTITUDE <b>✳</b> BE ORIGINAL <b>✳</b> DEFINE YOURSELF <b>✳</b> STYLE IS AN ATTITUDE <b>✳</b> BE ORIGINAL <b>✳</b></div></section>
      <section className="manifesto section-pad" id="manifesto">
        <div className="section-kicker"><span>01 — NOSSA ESSÊNCIA</span><span>09 / MULTIMARCAS</span></div>
        <div className="manifesto-grid"><p className="side-note">A MODA MUDA.<br/>A ATITUDE FICA.</p><div><h2>ESTILO É A<br/><em>FORMA</em> DE<br/>SE EXPRESSAR.</h2><p className="manifesto-text">A 09 reúne peças que acompanham seu ritmo e traduzem sua personalidade. Uma seleção feita para ir além do óbvio — com autenticidade, liberdade e atitude em cada detalhe.</p><a className="text-link" href="#colecao">CONHEÇA A SELEÇÃO <ArrowUpRight size={16}/></a></div><div className="manifesto-photo"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85" alt="Editorial de moda"/><span>THE 09 POINT OF VIEW</span></div></div>
      </section>
      <section className="collection section-pad" id="colecao">
        <div className="section-kicker"><span>02 — CURADORIA 09</span><span>PEÇAS QUE FALAM POR VOCÊ</span></div>
        <div className="collection-heading"><div><p className="eyebrow">THE NEW SEASON</p><h2>DROP <i>09</i><span>.</span></h2></div><p>Descubra os essenciais da temporada.<br/>Escolha o que combina com sua versão.</p></div>
        <div className="filters">{categories.map(c=><button key={c} className={filter===c?"active":""} onClick={()=>setFilter(c)}>{c}</button>)}</div>
        <div className="products">{visible.map((p,i)=><article className="product" key={p.id} style={{"--delay":`${i*80}ms`}}><button className="product-image" onClick={()=>{setSelected(p);setSize(p.sizes.includes("M")?"M":p.sizes[0])}}><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><span className="quick-view">VER PEÇA <ArrowUpRight size={15}/></span></button><div className="product-info"><div><h3>{p.name}</h3><p>{p.color} · {p.category}</p></div><strong>{money(p.price)}</strong></div></article>)}</div>
      </section>
      <section className="campaign" id="novidades"><div className="campaign-image"></div><div className="campaign-content"><p className="eyebrow">03 — EDITORIAL / 2026</p><h2>BE<br/><i>YOUR</i><br/>OWN<br/>ICON<span>.</span></h2><p>Não siga o ritmo. Crie o seu.</p><a href="#colecao" className="button button-light">ENCONTRE SEU ESTILO <ArrowUpRight size={17}/></a></div><span className="campaign-caption">09 MULTIMARCAS — CAMPAIGN Nº 01</span></section>
      <section className="values section-pad"><div className="section-kicker"><span>04 — EXPERIÊNCIA 09</span><span>FEITO PARA VOCÊ</span></div><div className="values-grid"><div><span>01</span><h3>CURADORIA<br/>AUTÊNTICA</h3><p>Peças selecionadas para expressar diferentes estilos e personalidades.</p></div><div><span>02</span><h3>SEU ESTILO,<br/>SUAS REGRAS</h3><p>Encontre combinações que acompanham você em todos os momentos.</p></div><div><span>03</span><h3>ATENDIMENTO<br/>PRÓXIMO</h3><p>Uma experiência de compra simples, direta e feita com atenção.</p></div></div></section>
      <section className="newsletter"><p className="eyebrow">GET ON THE LIST</p><h2>ENTRE PARA O<br/><i>UNIVERSO 09.</i></h2><form onSubmit={e=>{e.preventDefault();setToast("Cadastro recebido!");setEmail("")}}><input type="email" required placeholder="SEU MELHOR E-MAIL" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Cadastrar"><ArrowUpRight/></button></form><small>Novidades, lançamentos e conteúdos exclusivos.</small></section>
    </main>
    <footer><div className="footer-top"><a className="logo footer-logo" href="#">09<span>.</span><small>MULTIMARCAS</small></a><p>MODA É IDENTIDADE.<br/>VISTA A SUA.</p><a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer">FALE COM A 09 <ArrowUpRight size={15}/></a></div><div className="footer-bottom"><span>© 2026 09 MULTIMARCAS</span><div><a href="#">INSTAGRAM <Instagram size={13}/></a><a href="#">PRIVACIDADE</a><a href="#">TROCAS E DEVOLUÇÕES</a></div><span>FEITO PARA SER ÚNICO.</span></div></footer>
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><p className="eyebrow">SEU UNIVERSO 09</p><h2>SACOLA <span>({count})</span></h2></div><button className="icon-btn" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="empty"><ShoppingBag size={34}/><p>Sua sacola está esperando por você.</p><button className="text-link" onClick={()=>setCartOpen(false)}>CONTINUAR EXPLORANDO <ArrowUpRight size={15}/></button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={`${i.id}-${i.size}`}><img src={i.image} alt={i.name}/><div className="cart-desc"><h3>{i.name}</h3><p>Tamanho: {i.size}</p><strong>{money(i.price)}</strong><div className="quantity"><button onClick={()=>change(i.id,i.size,-1)}><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>change(i.id,i.size,1)}><Plus size={13}/></button><button className="remove" onClick={()=>change(i.id,i.size,-i.qty)}><Trash2 size={14}/></button></div></div></div>)}</div><div className="cart-footer"><div className="subtotal"><span>SUBTOTAL</span><strong>{money(total)}</strong></div><small>Frete e condições de pagamento serão combinados no atendimento.</small><button className="button button-dark full" onClick={checkout}>FINALIZAR PELO WHATSAPP <ArrowUpRight size={17}/></button></div></>}</aside></div>}
    {selected&&<div className="overlay modal-overlay" onClick={()=>setSelected(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="modal-close icon-btn" onClick={()=>setSelected(null)}><X/></button><img src={selected.image} alt={selected.name}/><div className="modal-info"><p className="eyebrow">{selected.tag}</p><h2>{selected.name}</h2><strong>{money(selected.price)}</strong><p className="modal-desc">Uma peça versátil para compor seu estilo. Escolha seu tamanho e adicione à sacola.</p><label>TAMANHO</label><div className="sizes">{selected.sizes.map(s=><button className={size===s?"chosen":""} key={s} onClick={()=>setSize(s)}>{s}</button>)}</div><button className="button button-dark full" onClick={()=>add(selected,size)}>ADICIONAR À SACOLA <Plus size={16}/></button><p className="secure"><Check size={14}/> Atendimento direto pelo WhatsApp</p></div></div></div>}
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}
createRoot(document.getElementById("root")).render(<App/>);