// Data Structure for Aura Café Menu (Prices in Quetzales GT - Q)
const menuItems = [
    // MATCHA CATEGORY
    {
        id: 'item-m1',
        category: 'matcha',
        title: 'Matcha Laté Caliente',
        price: 35.00,
        tag: 'Popular',
        image: 'https://images.unsplash.com/photo-1515823689200-0b22e7cb8def?auto=format&fit=crop&w=600&q=80',
        desc: 'Matcha ceremonial pura con microespuma de leche de avena o almendra vaporizada.',
        hasMilkOption: true
    },
    {
        id: 'item-m2',
        category: 'matcha',
        title: 'Iced Strawberry Matcha',
        price: 42.00,
        tag: 'Recomendado',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
        desc: 'Base de puré de fresas casero, leche fría y vertido de matcha verde intenso sobre hielo.',
        hasMilkOption: true
    },
    {
        id: 'item-m3',
        category: 'matcha',
        title: 'Iced Vanilla Matcha Cream',
        price: 40.00,
        tag: 'Frío',
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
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
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
        desc: 'Doble espresso especialidad, infusión de agua de rosas y jarabe suave de vainilla orgánica.',
        hasMilkOption: true
    },
    {
        id: 'item-c2',
        category: 'cafe',
        title: 'Flat White de Origen',
        price: 34.00,
        tag: 'Clásico',
        image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=600&q=80',
        desc: 'Dos shots de espresso ristretto cubiertos con una capa fina de leche aterciopelada.',
        hasMilkOption: true
    },
    {
        id: 'item-c3',
        category: 'cafe',
        title: 'Filtrado V60 Artesanal',
        price: 32.00,
        tag: 'Especialidad',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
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
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
        desc: 'Agua tónica artesanal con hielo, shot doble espresso frío y toque de rodaja de naranja.',
        hasMilkOption: false
    },
    {
        id: 'item-f2',
        category: 'frias',
        title: 'Cold Brew Rose Cloud',
        price: 38.00,
        tag: 'Firma',
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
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
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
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
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
        desc: 'Pan de masa madre con crema de aguacate fresco, semillas, brotes y huevo orgánico.',
        hasMilkOption: false,
        hasSweetnessOption: false
    }
];
