import ShopProductCard from '../ShopProductCard';
import {products} from '../../data/products';
import {useShop} from '../../context/ShopContext';
import './Popular.css';
export default function Popular(){const s=useShop();return <section className="vg-popular"><div className="vg-popular-inner"><h2 className="vg-popular-title">{s.t('Популярне','Popular')}</h2><div className="shop-products-four">{products.slice(0,4).map(p=><ShopProductCard product={p} key={p.id}/>)}</div><a href="/catalog" className="vg-popular-all">{s.t('Дивитися всі','View all')} →</a></div></section>}
