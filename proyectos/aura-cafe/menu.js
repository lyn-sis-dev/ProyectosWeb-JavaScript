// Imagen que se muestra si la foto de un producto no carga.
const IMAGEN_RESPALDO = 'data:image/svg+xml,' + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <rect width="400" height="300" fill="#EADBC8"/>
        <g fill="none" stroke="#8A5A3C" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M140 130h100v45a40 40 0 0 1-40 40h-20a40 40 0 0 1-40-40z"/>
            <path d="M240 142h14a20 20 0 0 1 0 40h-15"/>
            <path d="M170 108c-8-12 8-16 0-28M208 108c-8-12 8-16 0-28"/>
        </g>
    </svg>`);

// Para cambiar una foto, reemplaza el enlace de "image" en su producto.
// También sirve un archivo tuyo, por ejemplo: image: 'img/matcha.jpg'
// Data Structure for Aura Café Menu (Prices in Quetzales GT - Q)
const menuItems = [
    // MATCHA CATEGORY
    {
        id: 'item-m1',
        category: 'matcha',
        title: 'Matcha Laté Caliente',
        price: 35.00,
        tag: 'Popular',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&crop=top&w=800&h=600&q=80',
        desc: 'Matcha ceremonial pura con microespuma de leche de avena o almendra vaporizada.',
        hasMilkOption: true
    },
    {
        id: 'item-m2',
        category: 'matcha',
        title: 'Iced Strawberry Matcha',
        price: 42.00,
        tag: 'Recomendado',
        image: 'https://images.pexels.com/photos/8134134/pexels-photo-8134134.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Base de puré de fresas casero, leche fría y vertido de matcha verde intenso sobre hielo.',
        hasMilkOption: true
    },
    {
        id: 'item-m3',
        category: 'matcha',
        title: 'Iced Vanilla Matcha Cream',
        price: 40.00,
        tag: 'Frío',
        image: 'https://images.pexels.com/photos/35852545/pexels-photo-35852545.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Matcha frío infundido con vainilla natural y topped con crema suave de leche.',
        hasMilkOption: true
    },

    // SPECIALTY COFFEE CATEGORY
    {
        id: 'item-c1',
        category: 'cafe',
        title: 'Aura Rose Latte',
        price: 38.00,
        tag: 'Firma Aura',
        image: 'https://images.pexels.com/photos/29261560/pexels-photo-29261560.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Doble espresso especialidad, infusión de agua de rosas y jarabe suave de vainilla orgánica.',
        hasMilkOption: true
    },
    {
        id: 'item-c2',
        category: 'cafe',
        title: 'Flat White de Origen',
        price: 34.00,
        tag: 'Clásico',
        image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=800&h=600&q=80',
        desc: 'Dos shots de espresso ristretto cubiertos con una capa fina de leche aterciopelada.',
        hasMilkOption: true
    },
    {
        id: 'item-c3',
        category: 'cafe',
        title: 'Filtrado V60 Artesanal',
        price: 32.00,
        tag: 'Especialidad',
        image: 'https://images.pexels.com/photos/9784908/pexels-photo-9784908.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Extracción limpia en goteo que resalta notas a jazmín, miel y durazno.',
        hasMilkOption: false
    },

    // COLD DRINKS
    {
        id: 'item-f1',
        category: 'frias',
        title: 'Iced Espresso Tonic',
        price: 35.00,
        tag: 'Refrescante',
        image: 'https://images.pexels.com/photos/12540640/pexels-photo-12540640.png?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Agua tónica artesanal con hielo, shot doble espresso frío y toque de rodaja de naranja.',
        hasMilkOption: false
    },
    {
        id: 'item-f2',
        category: 'frias',
        title: 'Cold Brew Rose Cloud',
        price: 38.00,
        tag: 'Firma',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&h=600&q=80',
        desc: 'Café macerado en frío durante 18 horas con una nube de crema rosada de almendras.',
        hasMilkOption: true
    },

    // BAKERY & BRUNCH
    {
        id: 'item-b1',
        category: 'reposteria',
        title: 'Croissant de Almendras',
        price: 30.00,
        tag: 'Recién Horneado',
        image: 'https://images.pexels.com/photos/5436431/pexels-photo-5436431.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=600',
        desc: 'Crujiente hojaldre francés relleno de crema frangipane y láminas tostadas de almendra.',
        hasMilkOption: false,
        hasSweetnessOption: false
    },
    {
        id: 'item-b2',
        category: 'reposteria',
        title: 'Avocado Toast & Huevos Pochados',
        price: 60.00,
        tag: 'Brunch',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&h=600&q=80',
        desc: 'Pan de masa madre con crema de aguacate fresco, semillas, brotes y huevo orgánico.',
        hasMilkOption: false,
        hasSweetnessOption: false
    }
];
