import {useShop} from '../../context/ShopContext';
import './Reviews.css'

const reviews = [
  { initials: 'ОК', name: 'Олена К.', date: '12 вересня 2026', item: 'Золоте кільце з діамантом', rating: 5, text: 'Замовляла каблучку на заручини. Приїхала за два дні, у подарунковій коробці, з сертифікатом. Діамант виблискує навіть краще, ніж на фото. Дуже задоволена якістю роботи та швидкістю доставки.' },
  { initials: 'АМ', name: 'Андрій М.', date: '3 жовтня 2026', item: 'Сережки-підвіски', rating: 5, text: 'Подарував дружині сережки на річницю. Менеджер допоміг із розміром і швидко відповів на всі питання. Дуже задоволений!' },
  { initials: 'ІЛ', name: 'Ірина Л.', date: '28 вересня 2026', item: 'Браслет із золота', rating: 4, text: 'Гарний браслет, виглядає дорого. Єдине, що довелося трохи почекати на доставку, але вартує того.' },
]

export default function Reviews() {
 const {lang,t}=useShop();const english=[{name:"Olena K.",date:"12 September 2026",item:"Gold diamond ring",text:"I ordered an engagement ring. It arrived in a gift box with a certificate. The diamond sparkles beautifully and the service was quick."},{name:"Andriy M.",date:"3 October 2026",item:"Drop earrings",text:"Bought earrings as an anniversary gift. The team answered all my questions. Very pleased!"},{name:"Iryna L.",date:"28 September 2026",item:"Gold bracelet",text:"A lovely bracelet with an elegant look. Shipping took a little longer but it was worth the wait."}];
  return <section className="vg-reviews" id="reviews" aria-labelledby="vg-reviews-title">
    <div className="vg-reviews-inner">
      <h2 id="vg-reviews-title" className="vg-reviews-title">{t("Відгуки наших клієнтів","Customer reviews")}</h2>
      <div className="vg-reviews-grid">{reviews.map((item,i) => {const review=lang==="en"?{...item,...english[i]}:item;return <article className="vg-review" key={review.name}>
        <span className="vg-review-quote" aria-hidden="true">“</span>
        <p className="vg-review-text">{review.text}</p>
        <div className="vg-review-bottom">
          <div className="vg-review-person"><span className="vg-review-avatar">{review.initials}</span><div><div className="vg-review-name">{review.name} <span aria-label="Підтверджений покупець" title="Підтверджений покупець">✓</span></div><div className="vg-review-item">{review.item}</div></div></div>
          <time className="vg-review-date">{review.date}</time>
        </div>
        <div className="vg-review-stars" aria-label={`${review.rating} із 5 зірок`}>{Array.from({length: 5}, (_, i) => <span className={i < review.rating ? 'is-active' : ''} key={i}>★</span>)}</div>
      </article>})}</div>
    </div>
  </section>
}
