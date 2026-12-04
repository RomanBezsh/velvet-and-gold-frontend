import './About.css';
import {useShop} from '../context/ShopContext';
import aboutTeamPhoto from '../assets/about-team.png';

const Diamond = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 17h32l-16 22L8 17Zm0 0 8-9h16l8 9M16 8l8 31 8-31M8 17h32M16 8l8 9 8-9"/></svg>;
const Scale = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 7v32M12 40h24M16 11h16M8 15h32M12 15 5 29h14l-7-14Zm24 0-7 14h14l-7-14ZM5 29c2 5 12 5 14 0m10 0c2 5 12 5 14 0"/></svg>;
const Heart = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 39 8 23C-1 13 12 3 24 16 36 3 49 13 40 23L24 39Z"/><path d="m15 25 7-5 5 5 6-4"/></svg>;

const principles = [
  { title: 'Якість', description: 'Уважно ставимося до вибору кожної прикраси', Icon: Diamond },
  { title: 'Чесність', description: 'Відкрито розповідаємо про прикраси та їхню вартість', Icon: Scale },
  { title: 'Турбота', description: 'Допомагаємо знайти прикрасу до душі', Icon: Heart },
];

export default function About() {
  const {t,lang}=useShop();
  return <main className="about-page">
    <div className="about-container">
      <nav className="about-breadcrumbs" aria-label="Навігаційний шлях"><a href="/">{t("Головна","Home")}</a> / {t("Про нас","About us")}</nav>
      <header className="about-intro"><h1>{t("Про нас","About us")}</h1><span className="about-line"/><p>{t("Прикраси, створені з любов’ю до деталей","Jewellery made with love for detail")}</p></header>
      <section className="about-story" aria-labelledby="about-story-heading">
        <div className="about-story-copy"><h2 id="about-story-heading">{t("Наша історія","Our story")}</h2><span className="about-line"/><p>{t("Ми — троє одногрупників і засновники Velvet & Gold. Нас об’єднують дружба, захоплення ювелірними прикрасами та любов до краси й вишуканості. Ми тільки починаємо свій шлях у цій справі, але вже знаємо, яким хочемо бачити наш магазин: затишним місцем, де кожен знайде щось особливе.","We are three classmates and the founders of Velvet & Gold. We share a passion for jewellery, beauty and elegance. We are just beginning our journey as shop owners, and we want to make our store a welcoming place where everyone can find something special.")}</p><p>{t("Ми цінуємо прикраси, які підкреслюють індивідуальність і дарують приємні емоції. Для нас важливі гарний вибір, уважне ставлення до покупців і щира любов до своєї справи.","We love jewellery that expresses personality and brings joy. A thoughtful selection, friendly service and genuine enthusiasm for what we do are at the heart of our shop.")}</p></div>
        <div className="about-story-frame"><img className="about-story-photo" src={aboutTeamPhoto} alt="Спільна фотографія команди на заході" /></div>
      </section>
    </div>
    <section className="about-stats" aria-label="Наші досягнення"><div className="about-stats-inner"><div><strong>3</strong><span>{t("ЗАСНОВНИКИ МАГАЗИНУ","SHOP FOUNDERS")}</span></div><div><strong>2026</strong><span>{t("ПОЧАТОК НАШОЇ ІСТОРІЇ","OUR STORY BEGINS")}</span></div><div><strong>585</strong><span>{t("ПРОБА ЗОЛОТА","GOLD FINENESS")}</span></div><div><strong>{t("14 ДНІВ","14 DAYS")}</strong><span>{t("НА ПОВЕРНЕННЯ","RETURNS")}</span></div></div></section>
    <div className="about-container"><section className="about-principles" aria-labelledby="principles-heading"><h2 id="principles-heading">{t("Наші принципи","Our values")}</h2><span className="about-line"/><div className="about-principles-grid">{principles.map(({title,description,Icon}) => <article className="about-principle" key={title}><Icon/><h3>{lang==="en"?({"Якість":"Quality","Чесність":"Honesty","Турбота":"Care"}[title]):title}</h3><p>{lang==="en"?({"Якість":"Thoughtful selection of every piece","Чесність":"Clear information and transparent prices","Турбота":"Friendly help in finding the right piece"}[title]):description}</p></article>)}</div></section>
      <section className="about-cta"><div><h2>{t("Знайдіть прикрасу, яка розповість вашу історію","Find jewellery that tells your story")}</h2><a href="/catalog">{t("ДИВИТИСЯ КАТАЛОГ","VIEW CATALOG")}</a></div></section>
    </div>
  </main>;
}
