/* eslint-disable react-refresh/only-export-components */
import {createContext,useContext,useEffect,useState} from 'react';
const ShopContext=createContext(null);
const load=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem('vg_'+key));return v??fallback}catch{return fallback}};
const hashPassword=async(password,salt)=>{const bytes=new TextEncoder().encode(salt+':'+password);const digest=await crypto.subtle.digest('SHA-256',bytes);return Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,'0')).join('')};
export function ShopProvider({children}){
 const [lang,setLang]=useState(()=>load('lang','uk'));
 const [user,setUser]=useState(()=>load('user',null));
 const [favorites,setFavorites]=useState(()=>load('favorites',[]));
 const [cart,setCart]=useState(()=>load('cart',[]));
 const [orders,setOrders]=useState(()=>load('orders',[]));
 const [notice,setNotice]=useState('');
 useEffect(()=>{Object.entries({lang,user,favorites,cart,orders}).forEach(([key,value])=>localStorage.setItem('vg_'+key,JSON.stringify(value)))},[lang,user,favorites,cart,orders]);
 const t=(uk,en)=>lang==='en'?en:uk;
 const toggleFavorite=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const addCart=(id,size=17,quantity=1)=>{setCart(old=>{const key=id+'-'+size;const found=old.find(x=>x.key===key);return found?old.map(x=>x.key===key?{...x,quantity:x.quantity+quantity}:x):[...old,{key,id,size,quantity}]});setNotice(t('Товар додано до кошика','Added to cart'))};
 const setQuantity=(key,qty)=>setCart(old=>old.map(x=>x.key===key?{...x,quantity:Math.max(1,qty)}:x));
 const removeCart=key=>setCart(old=>old.filter(x=>x.key!==key));
 const register=async({first,last,email,phone,password})=>{const accounts=load('accounts',[]);if(accounts.some(x=>x.email===email.toLowerCase()))throw Error(t('Такий email уже зареєстрований','Email already registered'));const salt=crypto.randomUUID();const item={id:crypto.randomUUID(),first,last,email:email.toLowerCase(),phone,salt,hash:await hashPassword(password,salt)};localStorage.setItem('vg_accounts',JSON.stringify([...accounts,item]));};
 const login=async(email,password)=>{const item=load('accounts',[]).find(x=>x.email===email.toLowerCase());if(!item||item.hash!==await hashPassword(password,item.salt))throw Error(t('Неправильна пошта або пароль','Invalid email or password'));setUser({id:item.id,first:item.first,last:item.last,email:item.email,phone:item.phone});};
 const logout=()=>setUser(null);
 const updateUser=values=>{setUser(old=>({...old,...values}));const accounts=load('accounts',[]);localStorage.setItem('vg_accounts',JSON.stringify(accounts.map(a=>a.id===user.id?{...a,...values}:a)))};
 const changePassword=async(oldPass,newPass)=>{const accounts=load('accounts',[]);const a=accounts.find(x=>x.id===user?.id);if(!a||a.hash!==await hashPassword(oldPass,a.salt))throw Error(t('Неправильний поточний пароль','Incorrect current password'));a.salt=crypto.randomUUID();a.hash=await hashPassword(newPass,a.salt);localStorage.setItem('vg_accounts',JSON.stringify(accounts));};
 const createOrder=details=>{const list=load('orders',[]);let id;do{id='VG-'+new Date().getFullYear()+'-'+crypto.randomUUID().slice(0,8).toUpperCase()}while(list.some(x=>x.id===id));const order={id,created:new Date().toISOString(),status:'new',userId:user?.id||null,...details,items:cart.map(x=>({...x}))};setOrders([...orders,order]);setCart([]);return id};
 return <ShopContext.Provider value={{lang,setLang,user,favorites,cart,orders,notice,setNotice,t,toggleFavorite,addCart,setQuantity,removeCart,register,login,logout,updateUser,changePassword,createOrder}}>{children}</ShopContext.Provider>
}
export const useShop=()=>useContext(ShopContext);
