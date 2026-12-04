import {categoryNames, metalNames, stoneNames} from './products';

export const normalizeText = (value = '') => String(value).toLocaleLowerCase('uk')
  .normalize('NFKC').replace(/[’`ʼ']/g, '').replace(/ґ/g,'г').replace(/ё/g,'е')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

// Українські пошукові фрази, відмінки, синоніми й англійські назви.
const aliases = {
 rings:['каблучка','каблучки','каблучок','кільце','кільця','кольца','ring','rings','обручка'],
 earrings:['сережки','сережка','сережок','сереженьки','earrings','earring'],
 pendants:['підвіска','підвіски','підвісок','кулон','кулони','підвіски','pendant','pendants'],
 bracelets:['браслет','браслети','браслетів','bracelet','bracelets'],
 chains:['ланцюжок','ланцюжки','ланцюжків','ланцюг','ланцюги','chain','chains'],
 necklaces:['кольє','намисто','ожерелля','necklace','necklaces'],
 sets:['набір','набори','комплект','комплекти','set','sets','jewellery set'],
 diamond:['діамант','діаманти','брильянт','diamond','diamonds'],
 zircon:['фіаніт','фіаніти','циркон','zircon'],
 sapphire:['сапфір','сапфіри','sapphire'],
 ruby:['рубін','рубіни','ruby'],
 pearl:['перлина','перли','перлиною','pearl','pearls'],
 gold:['золото','золота','золоті','золотий','gold'],
 silver:['срібло','срібні','срібна','срібний','silver'],
 'white-gold':['біле золото','білого золота','white gold']
};
const roots = {каблуч:'rings',кільц:'rings',обруч:'rings',сереж:'earrings',підвіс:'pendants',кулон:'pendants',браслет:'bracelets',ланцюж:'chains',ланцюг:'chains',кольє:'necklaces',намист:'necklaces',набор:'sets',набір:'sets',комплект:'sets',діамант:'diamond',брильянт:'diamond',фіаніт:'zircon',сапфір:'sapphire',рубін:'ruby',перл:'pearl',золот:'gold',сріб:'silver'};
const keys = {...categoryNames,...metalNames,...stoneNames};
const fieldText = p => normalizeText([
 p.name,p.nameEn,p.id,p.category,p.metal,p.stone,p.sample,
 ...(keys[p.category]||[]),...(keys[p.metal]||[]),...(keys[p.stone]||[]),
 ...(aliases[p.category]||[]),...(aliases[p.metal]||[]),...(aliases[p.stone]||[])
].join(' '));
export function matchesProduct(product, input) {
 const query = normalizeText(input);
 if (!query) return true;
 const haystack = fieldText(product);
 return query.split(/\s+/).every(token => {
   if(haystack.split(' ').some(word => word === token || (token.length >= 4 && word.startsWith(token)))) return true;
   const alias = Object.entries(roots).find(([stem])=>token.startsWith(stem));
   if(alias) return [product.category,product.stone,product.metal].includes(alias[1]);
   return false;
 });
}
