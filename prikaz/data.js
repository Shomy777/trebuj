window.TREBUJ_NICHES = {
  "ambalaza": {
    slug: "ambalaza",
    shortLabel: "Ambalaža",
    nicheTitle: "HoReCa ambalaža i papirna galanterija",
    supplierName: "BeoPak Veleprodaja",
    supplierCity: "Beograd",
    supplierAddress: "Bulevar oslobođenja 42, Beograd",
    supplierPib: "108452910",
    cutoffHour: 17,
    cutoffMinute: 0,
    minOrderRsd: 6000,
    categories: ["Sve", "Često naručivano", "Kutije", "Posude i čaše", "Papirna galanterija"],
    buyers: [
      {
        id: "napoli",
        name: "Picerija „Napoli“",
        city: "Vračar, Beograd",
        address: "Krunska 58, Beograd",
        pib: "112340981",
        contactName: "Nikola Marković",
        phone: "064/218-44-10",
        paymentTerms: "Odloženo 15 dana",
        deliveryNote: "Dostava na zadnji ulaz iz dvorišta",
        minOrderRsd: null,
        rebatePct: 15,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "AMB-101": 3,
          "AMB-103": 2,
          "AMB-106": 2,
          "AMB-108": 4,
          "AMB-109": 2
        }
      },
      {
        id: "krug",
        name: "Burger Bar „Krug“",
        city: "Dorćol, Beograd",
        address: "Strahinjića bana 24, Beograd",
        pib: "113874215",
        contactName: "Jovana Ilić",
        phone: "063/441-92-30",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "Pozvati pre istovara",
        minOrderRsd: null,
        rebatePct: 10,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "AMB-102": 4,
          "AMB-104": 3,
          "AMB-106": 3,
          "AMB-110": 2
        }
      }
    ],
    products: [
      { sku: "AMB-101", name: "Kutija za picu 32 cm bela", pack: "Karton 100 kom", category: "Kutije", basePrice: 2450, frequent: true },
      { sku: "AMB-102", name: "Kraft kutija za burger M", pack: "Paket 100 kom", category: "Kutije", basePrice: 1890, frequent: true },
      { sku: "AMB-103", name: "Alu posuda 650 ml sa poklopcem", pack: "Paket 100 kom", category: "Posude i čaše", basePrice: 2200, frequent: true },
      { sku: "AMB-104", name: "PP posuda za sos 50 ml", pack: "Paket 250 kom", category: "Posude i čaše", basePrice: 980, frequent: false },
      { sku: "AMB-105", name: "Kraft čaša za kafu 200 ml", pack: "Paket 100 kom", category: "Posude i čaše", basePrice: 1150, frequent: false },
      { sku: "AMB-106", name: "Natron kesa sa ručkom 26x17x28 cm", pack: "Karton 250 kom", category: "Kutije", basePrice: 2850, frequent: true },
      { sku: "AMB-107", name: "Drveni escajg komplet (viljuška, nož, salveta)", pack: "Paket 100 kom", category: "Posude i čaše", basePrice: 1620, frequent: false },
      { sku: "AMB-108", name: "Dvoslojne salvete 33x33 cm bele", pack: "Paket 20x100 kom", category: "Papirna galanterija", basePrice: 2340, frequent: true },
      { sku: "AMB-109", name: "Ubrus u rolni za kuhinju 2 sloja", pack: "Paket 6 rolni", category: "Papirna galanterija", basePrice: 1480, frequent: true },
      { sku: "AMB-110", name: "Folija za pakovanje hrane 30 cm", pack: "Rolna 300 m", category: "Papirna galanterija", basePrice: 1750, frequent: false }
    ],
    initialOrders: [
      {
        id: "TRB-2401",
        buyerName: "Picerija „Napoli“",
        rebatePct: 15,
        time: "07:15",
        deliveryLabel: "Sutra ujutru",
        note: "Dostava na zadnji ulaz iz dvorišta",
        source: "Portal kupca",
        items: [
          { sku: "AMB-101", qty: 4 },
          { sku: "AMB-106", qty: 2 },
          { sku: "AMB-108", qty: 3 }
        ]
      },
      {
        id: "TRB-2402",
        buyerName: "Burger Bar „Krug“",
        rebatePct: 10,
        time: "07:42",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "AMB-102", qty: 5 },
          { sku: "AMB-104", qty: 4 },
          { sku: "AMB-106", qty: 2 },
          { sku: "AMB-110", qty: 2 }
        ]
      },
      {
        id: "TRB-2403",
        buyerName: "Restoran „Kovač“",
        rebatePct: 12,
        time: "08:05",
        deliveryLabel: "Sutra ujutru",
        note: "Pozvati menadžera pre istovara",
        source: "Portal kupca",
        items: [
          { sku: "AMB-103", qty: 3 },
          { sku: "AMB-107", qty: 2 },
          { sku: "AMB-109", qty: 4 }
        ]
      },
      {
        id: "TRB-2404",
        buyerName: "Kafeterija „Zrno“",
        rebatePct: 10,
        time: "08:20",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Telefonski unos",
        items: [
          { sku: "AMB-105", qty: 6 },
          { sku: "AMB-108", qty: 2 },
          { sku: "AMB-109", qty: 2 }
        ]
      }
    ]
  },

  "pekara": {
    slug: "pekara",
    shortLabel: "Pekare",
    nicheTitle: "Pekara i poslastičarnica veleprodaja",
    supplierName: "Zlatno Zrno HoReCa",
    supplierCity: "Novi Sad",
    supplierAddress: "Futoški put 18, Novi Sad",
    supplierPib: "109234118",
    cutoffHour: 18,
    cutoffMinute: 0,
    minOrderRsd: 4500,
    categories: ["Sve", "Često naručivano", "Peciva", "Torte i kolači", "Smrznuto"],
    buyers: [
      {
        id: "sunce",
        name: "Kafić „Sunce“",
        city: "Centar, Novi Sad",
        address: "Zmaj Jovina 14, Novi Sad",
        pib: "109845122",
        contactName: "Milan Kovačević",
        phone: "062/811-23-45",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "Dostava pre 07:30h",
        minOrderRsd: null,
        rebatePct: 12,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "PEK-201": 3,
          "PEK-203": 2,
          "PEK-206": 2,
          "PEK-207": 2
        }
      },
      {
        id: "lipa",
        name: "Bistro „Lipa“",
        city: "Liman, Novi Sad",
        address: "Narodnog fronta 46, Novi Sad",
        pib: "111904328",
        contactName: "Ana Petrović",
        phone: "065/309-17-82",
        paymentTerms: "Gotovina pri dostavi",
        deliveryNote: "",
        minOrderRsd: null,
        rebatePct: 8,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "PEK-202": 4,
          "PEK-204": 3,
          "PEK-208": 2
        }
      }
    ],
    products: [
      { sku: "PEK-201", name: "Kroasan puter 75 g pečen", pack: "Gajba 20 kom", category: "Peciva", basePrice: 1760, frequent: true },
      { sku: "PEK-202", name: "Burger brioche zemička 90 g", pack: "Paket 24 kom", category: "Peciva", basePrice: 1440, frequent: true },
      { sku: "PEK-203", name: "Kroasan čokolada punjeni", pack: "Gajba 20 kom", category: "Peciva", basePrice: 2100, frequent: true },
      { sku: "PEK-204", name: "Fokača sa ruzmarinom 120 g", pack: "Gajba 15 kom", category: "Peciva", basePrice: 1580, frequent: false },
      { sku: "PEK-205", name: "Mini koktel pecivo mešano", pack: "Kutija 2 kg", category: "Peciva", basePrice: 1650, frequent: false },
      { sku: "PEK-206", name: "Njujork čizkejk sečeni (12 parčadi)", pack: "Kutija 1,8 kg", category: "Torte i kolači", basePrice: 2950, frequent: true },
      { sku: "PEK-207", name: "Čokoladni sufle za podgrevanje", pack: "Paket 12 kom", category: "Torte i kolači", basePrice: 2280, frequent: true },
      { sku: "PEK-208", name: "Tiramisu u porcijama", pack: "Kutija 12 kom", category: "Torte i kolači", basePrice: 2640, frequent: false },
      { sku: "PEK-209", name: "Pita sa višnjom u rolni", pack: "Pleh 2,5 kg", category: "Torte i kolači", basePrice: 1890, frequent: false },
      { sku: "PEK-210", name: "Smrznuti kroasan puter za pečenje", pack: "Karton 60 kom", category: "Smrznuto", basePrice: 3780, frequent: true }
    ],
    initialOrders: [
      {
        id: "TRB-2411",
        buyerName: "Kafić „Sunce“",
        rebatePct: 12,
        time: "06:40",
        deliveryLabel: "Sutra ujutru",
        note: "Dostava pre 07:30h",
        source: "Portal kupca",
        items: [
          { sku: "PEK-201", qty: 3 },
          { sku: "PEK-203", qty: 2 },
          { sku: "PEK-206", qty: 2 }
        ]
      },
      {
        id: "TRB-2412",
        buyerName: "Bistro „Lipa“",
        rebatePct: 8,
        time: "07:10",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "PEK-202", qty: 4 },
          { sku: "PEK-204", qty: 2 },
          { sku: "PEK-208", qty: 2 }
        ]
      },
      {
        id: "TRB-2413",
        buyerName: "Hotel „Park“",
        rebatePct: 15,
        time: "07:35",
        deliveryLabel: "Sutra ujutru",
        note: "Račun na recepciju",
        source: "Portal kupca",
        items: [
          { sku: "PEK-201", qty: 5 },
          { sku: "PEK-205", qty: 3 },
          { sku: "PEK-210", qty: 2 }
        ]
      },
      {
        id: "TRB-2414",
        buyerName: "Igraonica „Oaza“",
        rebatePct: 10,
        time: "08:00",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Telefonski unos",
        items: [
          { sku: "PEK-205", qty: 4 },
          { sku: "PEK-209", qty: 3 },
          { sku: "PEK-207", qty: 2 }
        ]
      }
    ]
  },

  "kafa": {
    slug: "kafa",
    shortLabel: "Kafa i piće",
    nicheTitle: "Pržionica kafe i HoReCa distribucija",
    supplierName: "Pržionica Zora & Piće",
    supplierCity: "Beograd",
    supplierAddress: "Tošin bunar 112, Novi Beograd",
    supplierPib: "107619334",
    cutoffHour: 16,
    cutoffMinute: 0,
    minOrderRsd: 8000,
    categories: ["Sve", "Često naručivano", "Kafa u zrnu", "Sirupi i pirei", "Pića i prateće"],
    buyers: [
      {
        id: "kaldrma",
        name: "Kafe Bar „Kaldrma“",
        city: "Stari grad, Beograd",
        address: "Skadarska 19, Beograd",
        pib: "108734912",
        contactName: "Stefan Đorđević",
        phone: "060/512-88-09",
        paymentTerms: "Odloženo 15 dana",
        deliveryNote: "Ostaviti u šanku kod šefa smene",
        minOrderRsd: null,
        rebatePct: 15,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "KAF-301": 6,
          "KAF-304": 2,
          "KAF-307": 4,
          "KAF-309": 3
        }
      },
      {
        id: "tisa",
        name: "Restoran „Tisa“",
        city: "Zemun, Beograd",
        address: "Kej oslobođenja 31, Zemun",
        pib: "107512389",
        contactName: "Dragan Savić",
        phone: "064/889-12-04",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "",
        minOrderRsd: null,
        rebatePct: 10,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "KAF-302": 5,
          "KAF-305": 2,
          "KAF-308": 4,
          "KAF-310": 2
        }
      }
    ],
    products: [
      { sku: "KAF-301", name: "Espresso blend Zora 80/20 zrno", pack: "Kesa 1 kg", category: "Kafa u zrnu", basePrice: 2350, frequent: true },
      { sku: "KAF-302", name: "100% Arabika Brazil single origin", pack: "Kesa 1 kg", category: "Kafa u zrnu", basePrice: 2890, frequent: true },
      { sku: "KAF-303", name: "Bez kofeina espresso 500 g", pack: "Kesa 500 g", category: "Kafa u zrnu", basePrice: 1490, frequent: false },
      { sku: "KAF-304", name: "Sirup za kafu vanila 1 L", pack: "Boca 1 L", category: "Sirupi i pirei", basePrice: 1280, frequent: true },
      { sku: "KAF-305", name: "Voćni pire mango za limunade", pack: "Boca 1 L", category: "Sirupi i pirei", basePrice: 1420, frequent: false },
      { sku: "KAF-306", name: "Topla čokolada crna klasik", pack: "Kutija 1 kg", category: "Sirupi i pirei", basePrice: 1650, frequent: false },
      { sku: "KAF-307", name: "Bademovo mleko Barista 1 L", pack: "Karton 12 kom", category: "Pića i prateće", basePrice: 2940, frequent: true },
      { sku: "KAF-308", name: "Craft tonik 200 ml staklo", pack: "Paket 24 kom", category: "Pića i prateće", basePrice: 2760, frequent: true },
      { sku: "KAF-309", name: "Šećer za kafu u kesicama 4 g", pack: "Kutija 1.000 kom", category: "Pića i prateće", basePrice: 1550, frequent: true },
      { sku: "KAF-310", name: "Biskvit uz espresso pojedinačni", pack: "Kutija 300 kom", category: "Pića i prateće", basePrice: 1980, frequent: false }
    ],
    initialOrders: [
      {
        id: "TRB-2421",
        buyerName: "Kafe Bar „Kaldrma“",
        rebatePct: 15,
        time: "07:05",
        deliveryLabel: "Sutra ujutru",
        note: "Ostaviti u šanku kod šefa smene",
        source: "Portal kupca",
        items: [
          { sku: "KAF-301", qty: 6 },
          { sku: "KAF-307", qty: 3 },
          { sku: "KAF-309", qty: 2 }
        ]
      },
      {
        id: "TRB-2422",
        buyerName: "Restoran „Tisa“",
        rebatePct: 10,
        time: "07:30",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "KAF-302", qty: 4 },
          { sku: "KAF-308", qty: 4 },
          { sku: "KAF-310", qty: 2 }
        ]
      },
      {
        id: "TRB-2423",
        buyerName: "Kafe „Bulevar“",
        rebatePct: 12,
        time: "08:12",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "KAF-301", qty: 5 },
          { sku: "KAF-304", qty: 3 },
          { sku: "KAF-306", qty: 2 }
        ]
      },
      {
        id: "TRB-2424",
        buyerName: "Koktel Bar „Sava“",
        rebatePct: 10,
        time: "08:40",
        deliveryLabel: "Sutra ujutru",
        note: "Hitno pre 12h",
        source: "Telefonski unos",
        items: [
          { sku: "KAF-305", qty: 4 },
          { sku: "KAF-308", qty: 5 }
        ]
      }
    ]
  },

  "saloni": {
    slug: "saloni",
    shortLabel: "Saloni i ordinacije",
    nicheTitle: "Veleprodaja za salone lepote i ordinacije",
    supplierName: "ProEstetik Distribucija",
    supplierCity: "Beograd",
    supplierAddress: "Kralja Milutina 33, Beograd",
    supplierPib: "110542881",
    cutoffHour: 15,
    cutoffMinute: 0,
    minOrderRsd: 7000,
    categories: ["Sve", "Često naručivano", "Potrošni materijal", "Kozmetika i farbe", "Dezinfekcija"],
    buyers: [
      {
        id: "klara",
        name: "Frizerski studio „Klara“",
        city: "Novi Beograd",
        address: "Bulevar Zorana Đinđića 64, Novi Beograd",
        pib: "112009451",
        contactName: "Klara Nikolić",
        phone: "063/772-19-55",
        paymentTerms: "Odloženo 15 dana",
        deliveryNote: "Zvoni na interfon 4",
        minOrderRsd: null,
        rebatePct: 18,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "SAL-401": 4,
          "SAL-403": 3,
          "SAL-405": 6,
          "SAL-408": 2
        }
      },
      {
        id: "aura",
        name: "Salon lepote „Aura“",
        city: "Voždovac, Beograd",
        address: "Vojvode Stepe 118, Beograd",
        pib: "114203891",
        contactName: "Tamara Jović",
        phone: "069/415-60-22",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "",
        minOrderRsd: null,
        rebatePct: 12,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "SAL-401": 3,
          "SAL-402": 3,
          "SAL-404": 4,
          "SAL-409": 2
        }
      }
    ],
    products: [
      { sku: "SAL-401", name: "Nitrilne rukavice bez pudera M crne", pack: "Kutija 100 kom", category: "Potrošni materijal", basePrice: 980, frequent: true },
      { sku: "SAL-402", name: "Jednokratni papirni prekrivač u rolni", pack: "Paket 6 rolni", category: "Potrošni materijal", basePrice: 2760, frequent: true },
      { sku: "SAL-403", name: "Aluminijumska folija za pramenove 100 m", pack: "Rolna 100 m", category: "Potrošni materijal", basePrice: 1350, frequent: true },
      { sku: "SAL-404", name: "Drvene špatule za depilaciju 15 cm", pack: "Paket 500 kom", category: "Potrošni materijal", basePrice: 1120, frequent: false },
      { sku: "SAL-405", name: "Kremasti hidrogen 9% profesionalni", pack: "Boca 1 L", category: "Kozmetika i farbe", basePrice: 790, frequent: true },
      { sku: "SAL-406", name: "Šampon za dubinsko pranje salona", pack: "Kanister 5 L", category: "Kozmetika i farbe", basePrice: 2890, frequent: false },
      { sku: "SAL-407", name: "Vosak za hladnu depilaciju patrona", pack: "Paket 24 kom", category: "Kozmetika i farbe", basePrice: 3120, frequent: false },
      { sku: "SAL-408", name: "Koncentrat za dezinfekciju instrumenata", pack: "Boca 1 L", category: "Dezinfekcija", basePrice: 1960, frequent: true },
      { sku: "SAL-409", name: "Brzi sprej za dezinfekciju površina", pack: "Kanister 5 L", category: "Dezinfekcija", basePrice: 2450, frequent: true },
      { sku: "SAL-410", name: "Sterilizacione kese samolepljive 90x260", pack: "Kutija 200 kom", category: "Dezinfekcija", basePrice: 1640, frequent: false }
    ],
    initialOrders: [
      {
        id: "TRB-2431",
        buyerName: "Frizerski studio „Klara“",
        rebatePct: 18,
        time: "07:20",
        deliveryLabel: "Sutra ujutru",
        note: "Zvoni na interfon 4",
        source: "Portal kupca",
        items: [
          { sku: "SAL-401", qty: 4 },
          { sku: "SAL-403", qty: 3 },
          { sku: "SAL-405", qty: 5 }
        ]
      },
      {
        id: "TRB-2432",
        buyerName: "Salon lepote „Aura“",
        rebatePct: 12,
        time: "07:55",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "SAL-402", qty: 3 },
          { sku: "SAL-404", qty: 4 },
          { sku: "SAL-409", qty: 2 }
        ]
      },
      {
        id: "TRB-2433",
        buyerName: "Dental ordinacija „Dr Pavlović“",
        rebatePct: 15,
        time: "08:18",
        deliveryLabel: "Sutra ujutru",
        note: "Obavezna faktura uz robu",
        source: "Portal kupca",
        items: [
          { sku: "SAL-401", qty: 6 },
          { sku: "SAL-408", qty: 3 },
          { sku: "SAL-410", qty: 4 }
        ]
      },
      {
        id: "TRB-2434",
        buyerName: "Kozmetički centar „Nika“",
        rebatePct: 10,
        time: "08:45",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Telefonski unos",
        items: [
          { sku: "SAL-402", qty: 2 },
          { sku: "SAL-407", qty: 2 }
        ]
      }
    ]
  },

  "zdrava-hrana": {
    slug: "zdrava-hrana",
    shortLabel: "Zdrava hrana",
    nicheTitle: "Zdrava hrana, orašasti plodovi i začini",
    supplierName: "Rinfuz Plus Veleprodaja",
    supplierCity: "Niš",
    supplierAddress: "Bulevar 12. februara 74, Niš",
    supplierPib: "106891442",
    cutoffHour: 16,
    cutoffMinute: 30,
    minOrderRsd: 10000,
    categories: ["Sve", "Često naručivano", "Orašasti i suvo voće", "Semenke i žitarice", "Začini i ulja"],
    buyers: [
      {
        id: "klas",
        name: "Zdrava hrana „Klas“",
        city: "Medijana, Niš",
        address: "Bulevar Nemanjića 27, Niš",
        pib: "109332176",
        contactName: "Miloš Ranđelović",
        phone: "064/331-78-90",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "Stovariti kod magacinskih vrata",
        minOrderRsd: null,
        rebatePct: 12,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "ZDR-501": 2,
          "ZDR-503": 2,
          "ZDR-505": 3,
          "ZDR-509": 2
        }
      },
      {
        id: "medenjak",
        name: "Poslastičarnica „Medenjak“",
        city: "Palilula, Niš",
        address: "Episkopska 15, Niš",
        pib: "110887432",
        contactName: "Ivana Cvetković",
        phone: "062/901-44-18",
        paymentTerms: "Odloženo 15 dana",
        deliveryNote: "",
        minOrderRsd: null,
        rebatePct: 15,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "ZDR-501": 3,
          "ZDR-502": 2,
          "ZDR-508": 3
        }
      }
    ],
    products: [
      { sku: "ZDR-501", name: "Badem sirovi Kalifornija I klasa", pack: "Kutija 5 kg", category: "Orašasti i suvo voće", basePrice: 5450, frequent: true },
      { sku: "ZDR-502", name: "Lešnik pečeni Turska kalibar 13/15", pack: "Kutija 5 kg", category: "Orašasti i suvo voće", basePrice: 5900, frequent: true },
      { sku: "ZDR-503", name: "Indijski orah W320 sirovi", pack: "Kutija 5 kg", category: "Orašasti i suvo voće", basePrice: 5750, frequent: true },
      { sku: "ZDR-504", name: "Brusnica sušena cela sa sokom jabuke", pack: "Kutija 5 kg", category: "Orašasti i suvo voće", basePrice: 3850, frequent: false },
      { sku: "ZDR-505", name: "Ovsene pahuljice sitne", pack: "Džak 10 kg", category: "Semenke i žitarice", basePrice: 1850, frequent: true },
      { sku: "ZDR-506", name: "Čia seme crno premium", pack: "Džak 5 kg", category: "Semenke i žitarice", basePrice: 2450, frequent: false },
      { sku: "ZDR-507", name: "Golica seme bundeve domaća", pack: "Džak 5 kg", category: "Semenke i žitarice", basePrice: 3400, frequent: false },
      { sku: "ZDR-508", name: "Cejlonski cimet mleveni", pack: "Pakovanje 1 kg", category: "Začini i ulja", basePrice: 2150, frequent: true },
      { sku: "ZDR-509", name: "Kokosovo ulje hladno ceđeno", pack: "Kanta 5 L", category: "Začini i ulja", basePrice: 3600, frequent: true },
      { sku: "ZDR-510", name: "Himalajska so sitna", pack: "Džak 10 kg", category: "Začini i ulja", basePrice: 1290, frequent: false }
    ],
    initialOrders: [
      {
        id: "TRB-2441",
        buyerName: "Zdrava hrana „Klas“",
        rebatePct: 12,
        time: "07:10",
        deliveryLabel: "Sutra ujutru",
        note: "Stovariti kod magacinskih vrata",
        source: "Portal kupca",
        items: [
          { sku: "ZDR-501", qty: 2 },
          { sku: "ZDR-505", qty: 3 },
          { sku: "ZDR-509", qty: 2 }
        ]
      },
      {
        id: "TRB-2442",
        buyerName: "Poslastičarnica „Medenjak“",
        rebatePct: 15,
        time: "07:45",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "ZDR-501", qty: 3 },
          { sku: "ZDR-502", qty: 2 },
          { sku: "ZDR-508", qty: 3 }
        ]
      },
      {
        id: "TRB-2443",
        buyerName: "Pekara „Domaće zrno“",
        rebatePct: 10,
        time: "08:10",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "ZDR-505", qty: 4 },
          { sku: "ZDR-507", qty: 3 },
          { sku: "ZDR-510", qty: 2 }
        ]
      },
      {
        id: "TRB-2444",
        buyerName: "Bio Kutak „Natura“",
        rebatePct: 12,
        time: "08:30",
        deliveryLabel: "Sutra ujutru",
        note: "Dodati deklaracije u paket",
        source: "Telefonski unos",
        items: [
          { sku: "ZDR-503", qty: 2 },
          { sku: "ZDR-504", qty: 2 },
          { sku: "ZDR-506", qty: 2 }
        ]
      }
    ]
  },

  "cvece": {
    slug: "cvece",
    shortLabel: "Cvećare",
    nicheTitle: "Veleprodaja cveća i cvećarskog repromaterijala",
    supplierName: "FloraReprom Veleprodaja",
    supplierCity: "Beograd",
    supplierAddress: "Vodovodska 92, Beograd",
    supplierPib: "107563829",
    cutoffHour: 17,
    cutoffMinute: 30,
    minOrderRsd: 8000,
    categories: ["Sve", "Često naručivano", "Papiri i kutije", "Trake i sunđeri", "Rezano i suvo"],
    buyers: [
      {
        id: "lala",
        name: "Cvećara „Lala“",
        city: "Vračar, Beograd",
        address: "Njegoševa 31, Beograd",
        pib: "110542891",
        contactName: "Jelena Kostić",
        phone: "064/512-33-80",
        paymentTerms: "Odloženo 15 dana",
        deliveryNote: "Dostava pre 08:30h na sporedni ulaz",
        minOrderRsd: null,
        rebatePct: 15,
        lastOrderDate: "Utorak, 05.12.",
        lastOrder: {
          "CVE-601": 3,
          "CVE-603": 2,
          "CVE-606": 2,
          "CVE-607": 2
        }
      },
      {
        id: "iris",
        name: "Cvećara „Iris“",
        city: "Novi Beograd",
        address: "Bulevar Zorana Đinđića 84, Beograd",
        pib: "112764309",
        contactName: "Marko Savić",
        phone: "063/784-19-22",
        paymentTerms: "Po fakturi (7 dana)",
        deliveryNote: "Pozvati 10 min pre dolaska",
        minOrderRsd: null,
        rebatePct: 10,
        lastOrderDate: "Ponedeljak, 04.12.",
        lastOrder: {
          "CVE-602": 3,
          "CVE-604": 2,
          "CVE-609": 4
        }
      }
    ],
    products: [
      { sku: "CVE-601", name: "Krep papir za bukete vodootporni", pack: "Paket 20 listova", category: "Papiri i kutije", basePrice: 1350, frequent: true },
      { sku: "CVE-602", name: "Mat folija dvostrana za bukete", pack: "Paket 20 listova", category: "Papiri i kutije", basePrice: 1480, frequent: true },
      { sku: "CVE-603", name: "Okrugla flower box kutija set 3/1", pack: "Set 3 kom", category: "Papiri i kutije", basePrice: 1950, frequent: true },
      { sku: "CVE-604", name: "Pletena korpa za aranžmane srednja", pack: "Paket 6 kom", category: "Papiri i kutije", basePrice: 2880, frequent: false },
      { sku: "CVE-605", name: "Celofan rolna providna 70 cm", pack: "Rolna 50 m", category: "Papiri i kutije", basePrice: 1620, frequent: false },
      { sku: "CVE-606", name: "Satenska traka 25 mm za bukete", pack: "Kotur 50 m", category: "Trake i sunđeri", basePrice: 890, frequent: true },
      { sku: "CVE-607", name: "Cvećarski sunđer vlažni blok", pack: "Karton 20 kom", category: "Trake i sunđeri", basePrice: 2450, frequent: true },
      { sku: "CVE-608", name: "Žica i cvećarska traka komplet", pack: "Set 10 pak", category: "Trake i sunđeri", basePrice: 1240, frequent: false },
      { sku: "CVE-609", name: "Eukaliptus sveža vezica dekor", pack: "Bunch 10 grana", category: "Rezano i suvo", basePrice: 1580, frequent: true },
      { sku: "CVE-610", name: "Dehidrirane ruže premium glava", pack: "Kutija 6 kom", category: "Rezano i suvo", basePrice: 3900, frequent: false }
    ],
    initialOrders: [
      {
        id: "TRB-2451",
        buyerName: "Cvećara „Lala“",
        rebatePct: 15,
        time: "07:05",
        deliveryLabel: "Sutra ujutru",
        note: "Dostava pre 08:30h na sporedni ulaz",
        source: "Portal kupca",
        items: [
          { sku: "CVE-601", qty: 3 },
          { sku: "CVE-603", qty: 2 },
          { sku: "CVE-607", qty: 2 }
        ]
      },
      {
        id: "TRB-2452",
        buyerName: "Cvećara „Iris“",
        rebatePct: 10,
        time: "07:35",
        deliveryLabel: "Sutra ujutru",
        note: "Pozvati 10 min pre dolaska",
        source: "Portal kupca",
        items: [
          { sku: "CVE-602", qty: 3 },
          { sku: "CVE-604", qty: 2 },
          { sku: "CVE-609", qty: 4 }
        ]
      },
      {
        id: "TRB-2453",
        buyerName: "Studio dekor „Botanika“",
        rebatePct: 12,
        time: "08:00",
        deliveryLabel: "Sutra ujutru",
        note: "",
        source: "Portal kupca",
        items: [
          { sku: "CVE-605", qty: 2 },
          { sku: "CVE-606", qty: 4 },
          { sku: "CVE-610", qty: 2 }
        ]
      },
      {
        id: "TRB-2454",
        buyerName: "Cvećara „Kamelija“",
        rebatePct: 10,
        time: "08:25",
        deliveryLabel: "Sutra ujutru",
        note: "Dodati i zelenu žicu ako ima na stanju",
        source: "Telefonski unos",
        items: [
          { sku: "CVE-601", qty: 2 },
          { sku: "CVE-607", qty: 2 },
          { sku: "CVE-608", qty: 2 }
        ]
      }
    ]
  }
};
