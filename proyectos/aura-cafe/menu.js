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
        image: 'img/matcha-caliente.jpg',
        desc: 'Matcha ceremonial pura con microespuma de leche de avena o almendra vaporizada.',
        hasMilkOption: true
    },
    {
        id: 'item-m2',
        category: 'matcha',
        title: 'Iced Strawberry Matcha',
        price: 42.00,
        tag: 'Recomendado',
        image: 'img/matcha-fresa.jpg',
        desc: 'Base de puré de fresas casero, leche fría y vertido de matcha verde intenso sobre hielo.',
        hasMilkOption: true
    },
    {
        id: 'item-m3',
        category: 'matcha',
        title: 'Iced Vanilla Matcha Cream',
        price: 40.00,
        tag: 'Frío',
        image: 'img/matcha-vainilla.jpg',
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
        image: 'img/rose-latte.jpg',
        desc: 'Doble espresso especialidad, infusión de agua de rosas y jarabe suave de vainilla orgánica.',
        hasMilkOption: true
    },
    {
        id: 'item-c2',
        category: 'cafe',
        title: 'Flat White de Origen',
        price: 34.00,
        tag: 'Clásico',
        image: 'img/flat-white.jpg',
        desc: 'Dos shots de espresso ristretto cubiertos con una capa fina de leche aterciopelada.',
        hasMilkOption: true
    },
    {
        id: 'item-c3',
        category: 'cafe',
        title: 'Filtrado V60 Artesanal',
        price: 32.00,
        tag: 'Especialidad',
        image: 'img/v60.jpg',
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
        image: 'img/espresso-tonic.jpg',
        desc: 'Agua tónica artesanal con hielo, shot doble espresso frío y toque de rodaja de naranja.',
        hasMilkOption: false
    },
    {
        id: 'item-f2',
        category: 'frias',
        title: 'Cold Brew Rose Cloud',
        price: 38.00,
        tag: 'Firma',
        image: 'img/cold-brew.jpg',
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
        image: 'img/croissant.jpg',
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
        image: 'img/avocado-toast.jpg',
        desc: 'Pan de masa madre con crema de aguacate fresco, semillas, brotes y huevo orgánico.',
        hasMilkOption: false,
        hasSweetnessOption: false
    }
];
