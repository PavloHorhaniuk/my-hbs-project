import './style.css'

import Handlebars from 'handlebars';
import { products } from './js/data.js';
import templateSource from './templates/product.hbs?raw'; // імпорт як текст

const template = Handlebars.compile(templateSource);
const html = template({ products });

document.getElementById('products-container').innerHTML = html;