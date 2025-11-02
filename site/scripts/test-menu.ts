import { loadMenu, listCategories } from '@/lib/menu';
const items = loadMenu();
console.log('items', items.length);
console.log('categories', listCategories(items));
