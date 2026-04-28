/* ================================================================
   DOMINIC CAFE & BISTRO — MENU DATA
   Trilingual: English / Türkçe / Polski
   Images: VISUALLY VERIFIED (Unsplash CDN + TheMealDB)
   ================================================================ */

// Helper: Unsplash CDN URL
const _u = (id) => `https://images.unsplash.com/photo-${id}?w=900&h=650&fit=crop&q=80&auto=format`;
// Helper: TheMealDB CDN URL (curated dish photos)
const _m = (path) => `https://www.themealdb.com/images/media/meals/${path}.jpg`;
// Helper: Pexels CDN URL
const _p = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?w=900&h=650&fit=crop&q=80&auto=format`;

/* ====== VERIFIED IMAGE LIBRARY ======
   Each entry was downloaded and visually inspected before use. */
const IMG = {
  // Breakfast
  fullEnglish:  _m("sqrtwu1511721265"),                 // huge full English plate
  englishBfast: _m("utxryw1511721587"),                 // classic English breakfast
  eggOnToast:   _u("1533089860892-a7c6f0a88666"),       // egg on toast
  avocadoToast: _u("1525351484163-7529414344d8"),       // avocado toast w/ egg
  avocadoEgg:   _u("1541519227354-08fa5d50c44d"),       // avocado on rye + egg
  eggsBenedict: _u("1608039829572-78524f79c4c7"),       // poached egg + hollandaise
  smokedSalmon: _u("1551183053-bf91a1d81141"),          // smoked salmon plate
  turkishBfast: _u("1565299585323-38d6b0865b47"),       // sujuk/turkish foods

  // Toast & buttered bread
  butterToast:      _p("30660275"),                      // plain toast with butter
  beansToast:       _u("1708509360429-e5824ae38b86"),    // beans on toast
  jamToast:         _u("1468577760773-139c2f1c335f"),    // toast with strawberry jam
  marmaladeToast:   _u("1737053566442-81cfe61f3357"),    // toast with orange marmalade
  marmiteToast:     "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Marmite_thick_spread_toasted_bread.jpg/1280px-Marmite_thick_spread_toasted_bread.jpg",
  peanutToast:      _p("6659873"),                       // peanut butter on toast
  peanutJamToast:   _p("6659689"),                       // peanut butter and jam toast

  // Omelette
  frenchOmel:   _m("yvpuuy1511797244"),                 // classic French omelette

  // Jacket potato
  potatoes:     _p("34495400"),                         // split baked potato with cheese and bacon
  potatoCheese: _p("31807807"),                         // baked potato with cheese and greens

  // Lunch / Mains
  grillChicken: _u("1532550907401-a500c9a57435"),       // chicken steak plate
  roastChicken: _u("1598103442097-8b74394b95c6"),       // whole roast chicken
  steak:        _u("1565299715199-866c917206bb"),       // beef steak with rosemary
  chickenWings: _u("1567620832903-9fc6debc209f"),       // BBQ wings
  fishChips:    _u("1580217593608-61931cefc821"),       // fish & chips
  lasagne:      _u("1574894709920-11b28e7367e3"),       // lasagna plate
  falafel:      _u("1593001874117-c99c800e3eb8"),       // falafel balls
  filoPastry:   _u("1601050690597-df0568f70950"),       // samosa-style triangles
  chickenStrip: _u("1562967914-608f82629710"),          // chicken bites

  // Wrap
  wrap:         _u("1626700051175-6818013e1d4f"),       // chicken wrap on board

  // Burger
  burger1:      _u("1568901346375-23c9450c58cd"),       // double cheeseburger
  burger2:      _u("1571091718767-18b5b1457add"),       // classic burger
  burgerAvo:    _u("1550547660-d9450f859349"),          // gourmet burger w/ avocado

  // Sandwich
  clubSandwich: _u("1567234669003-dce7a7a88821"),       // club sandwich
  veggieSand:   _u("1592415486689-125cbbfcbee2"),       // veggie stacked sandwich
  deliSand:     _u("1481070414801-51fd732d7184"),       // deli sandwich

  // Panini / toastie
  toastie:      _u("1528735602780-2552fd46c7af"),       // pressed toastie
  panini:       _u("1509722747041-616f39b57569"),       // sub/panini

  // Soup
  soupBowl:     _u("1604152135912-04a022e23696"),       // pumpkin soup bowl

  // Salad
  saladRainbow: _u("1540420773420-3366772f4999"),       // rainbow salad bowl
  saladSimple:  _u("1546069901-ba9599a7e63c"),          // tofu salad bowl

  // Picnic
  picnic:       _p("5852322"),                          // packed picnic/lunch box

  // Hot drinks
  cappuccino:   _u("1509042239860-f550ce710b93"),       // cappuccino w/ plants
  threeCoffees: _u("1495474472287-4d71bcdd2085"),       // 3 cups
  latte:        _u("1561882468-9110e03e0f78"),          // latte glass
  espresso:     _u("1610632380989-680fe40816c6"),       // espresso with beans
  hotChoc:      _u("1517701604599-bb29b565090c"),       // mocha/hot chocolate

  // Iced
  icedCoffee:   _u("1517701604599-bb29b565090c"),       // iced coffee glass

  // Tea
  teapot:       _u("1564890369478-c89ca6d9cde9"),       // teapot + cup

  // Cold drinks
  soda:         _u("1625772299848-391b6a87d7b3"),       // assorted soda bottles
  cokeDrink:    _u("1567103472667-6898f3a79cf2"),       // Coca-Cola bottle
  fantaDrink:   _u("1624517452488-04869289c4ca"),       // Fanta can
  lemonade:     _u("1673382429206-78e8fdef7307"),       // lemonade glass
  waterBottle:  _u("1676809108409-8f4f9d5bfdfc"),       // water bottle and glass
  orangeJuice:  _u("1600271886742-f049cd451bba"),       // OJ

  // Milkshakes
  shakeChoc:    _u("1572490122747-3968b75cc699"),       // chocolate milkshake
  shakeGlass:   _u("1553787499-6f9133860278"),          // milkshake glass
  smoothieMango: _p("6493405"),                         // mango smoothie glass
  smoothieStraw: _p("13273194"),                        // strawberry smoothie glass

  // Sides
  fries:        _u("1573080496219-bb080dd4f877"),       // truffle fries
  onionRings:   _u("1630825533949-74f62f54553a"),       // battered onion rings
  mozzarellaSticks: _p("9650081"),                      // mozzarella sticks with dip
  jalapenoBites: _p("4096902"),                         // breaded jalapeno bites
  sujukSlices:  "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Fried_sucuk.jpg/1280px-Fried_sucuk.jpg",
  halloumiGrilled: _p("8751408"),                       // grilled halloumi slices
  sweetFries:   _u("1598679253544-2c97992403ea"),       // sweet potato fries
  hummus:       _p("5852261"),                          // hummus with vegetable sticks

  // Desserts
  iceCream:     _u("1488477181946-6428a0291777"),       // ice cream cone in hand
  tiramisu:     _u("1571877227200-a0d98ea607e9"),       // tiramisu cake slice
  applePie:     _u("1568571780765-9276ac8b75a2"),       // pie/scone
  fruitScone:   _u("1763390896467-1ca4a95c6261"),       // scone with jam and clotted cream
  teaCake:      _p("34634294"),                         // toasted teacakes with tea
  baklava:      _u("1610508500445-a4592435e27e"),       // sesame baklava

  // Kids
  kids:         _u("1607013251379-e6eecfffe234"),       // kids food plate
};

/* Per-category fallback used by app.js for hard fail */
window.CATEGORY_FALLBACK = {
  breakfast:  IMG.englishBfast,
  toast:      IMG.butterToast,
  omelette:   IMG.frenchOmel,
  jacket:     IMG.potatoes,
  lunch:      IMG.grillChicken,
  wraps:      IMG.wrap,
  burgers:    IMG.burger1,
  sandwiches: IMG.clubSandwich,
  panini:     IMG.toastie,
  soup:       IMG.soupBowl,
  salads:     IMG.saladRainbow,
  picnic:     IMG.picnic,
  hot:        IMG.cappuccino,
  teas:       IMG.teapot,
  iced:       IMG.icedCoffee,
  cold:       IMG.cokeDrink,
  shakes:     IMG.shakeChoc,
  sides:      IMG.fries,
  kids:       IMG.kids,
  desserts:   IMG.iceCream,
};

window.MENU_DATA = [

  /* ===================== BREAKFAST SET ===================== */
  {
    id: "breakfast",
    fallbackKey: "breakfast",
    name:    { en: "Breakfast Set",      tr: "Kahvaltı",                   pl: "Śniadanie" },
    tagline: { en: "Served with a slice of toast",
               tr: "Tost dilimiyle servis edilir",
               pl: "Podawane z kromką tosta" },
    items: [
      {
        name: { en: "All Day Breakfast", tr: "Tüm Gün Kahvaltı", pl: "Śniadanie Cały Dzień" },
        desc: {
          en: "2x bacon, 2x sausage, egg, 2x hash brown & grilled tomato",
          tr: "2x bacon, 2x sosis, yumurta, 2x patates köftesi ve ızgara domates",
          pl: "2x bekon, 2x kiełbaska, jajko, 2x hash brown i grillowany pomidor"
        },
        price: "£11.00",
        image: _m("utxryw1511721587")
      },
      {
        name: { en: "Full English Breakfast", tr: "Tam İngiliz Kahvaltısı", pl: "Pełne Angielskie Śniadanie" },
        desc: {
          en: "2x bacon, 2x sausage, 2x egg, 2x black pudding, 2x hash brown, grilled tomato, mushrooms & beans",
          tr: "2x bacon, 2x sosis, 2x yumurta, 2x kan sosisi, 2x patates köftesi, ızgara domates, mantar ve fasulye",
          pl: "2x bekon, 2x kiełbaska, 2x jajko, 2x kaszanka, 2x hash brown, grillowany pomidor, pieczarki i fasola"
        },
        price: "£13.95",
        image: _m("sqrtwu1511721265")
      },
      {
        name: { en: "Sunrise Breakfast", tr: "Gün Doğumu Kahvaltısı", pl: "Śniadanie o Wschodzie" },
        desc: {
          en: "2x bacon, sausage, egg, hash brown & beans",
          tr: "2x bacon, sosis, yumurta, patates köftesi ve fasulye",
          pl: "2x bekon, kiełbaska, jajko, hash brown i fasola"
        },
        price: "£9.20",
        image: _u("1655979283362-535e6a167a53")
      },
      {
        name: { en: "Veggie Breakfast", tr: "Vejetaryen Kahvaltı", pl: "Śniadanie Wegetariańskie" },
        desc: {
          en: "2x egg, mushrooms, grilled tomato, 2x hash brown, beans & 2x veggie sausage",
          tr: "2x yumurta, mantar, ızgara domates, 2x patates köftesi, fasulye ve 2x vejetaryen sosis",
          pl: "2x jajko, pieczarki, grillowany pomidor, 2x hash brown, fasola i 2x kiełbaska wege"
        },
        price: "£11.60",
        image: _u("1513442542250-854d436a73f2")
      },
      {
        name: { en: "Halloumi Breakfast", tr: "Hellimli Kahvaltı", pl: "Śniadanie z Halloumi" },
        desc: {
          en: "Grilled halloumi, avocado, mushrooms, grilled tomato & beans",
          tr: "Izgara hellim, avokado, mantar, ızgara domates ve fasulye",
          pl: "Grillowane halloumi, awokado, pieczarki, grillowany pomidor i fasola"
        },
        price: "£9.95",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Halloumi_Breakfast_-_Fine_Eat_Kitchen_2025-01-26.jpg"
      },
      {
        name: { en: "Scrambled Breakfast", tr: "Çırpılmış Yumurtalı Kahvaltı", pl: "Śniadanie z Jajecznicą" },
        desc: {
          en: "Scrambled egg, beans, grilled tomato & side salad",
          tr: "Çırpılmış yumurta, fasulye, ızgara domates ve yan salata",
          pl: "Jajecznica, fasola, grillowany pomidor i sałatka"
        },
        price: "£8.50",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Full_breakfast_with_Breakfast_sausage%2C_Scrambled_eggs%2C_Grilled_chicken_fillet%2C_Fried_fish_fillet%2C_Hash_brown%2C_Roasted_tomato_and_Baked_beans.JPG"
      },
      {
        name: { en: "Classic English Breakfast", tr: "Klasik İngiliz Kahvaltısı", pl: "Klasyczne Angielskie Śniadanie" },
        desc: {
          en: "Egg, 2x bacon, mushrooms, grilled tomato & chips",
          tr: "Yumurta, 2x bacon, mantar, ızgara domates ve patates kızartması",
          pl: "Jajko, 2x bekon, pieczarki, grillowany pomidor i frytki"
        },
        price: "£8.95",
        image: _u("1563636247809-c76f873625ee")
      },
      {
        name: { en: "Turkish Breakfast", tr: "Türk Kahvaltısı", pl: "Tureckie Śniadanie" },
        desc: {
          en: "Sujuk, halloumi, börek, jam, olives, feta cheese & scrambled egg with side salad",
          tr: "Sucuk, hellim, börek, reçel, zeytin, beyaz peynir ve menemen ile yan salata",
          pl: "Sucuk, halloumi, börek, dżem, oliwki, ser feta i jajecznica z sałatką"
        },
        price: "£13.95",
        image: _u("1565299585323-38d6b0865b47")
      },
      {
        name: { en: "Dominic's Special", tr: "Dominic'in Özel Kahvaltısı", pl: "Specjał Dominika" },
        desc: {
          en: "Scrambled egg, 2x bacon, 2x sausage, 2x hash brown, beans, grilled tomato and chips",
          tr: "Çırpılmış yumurta, 2x bacon, 2x sosis, 2x patates köftesi, fasulye, ızgara domates ve patates kızartması",
          pl: "Jajecznica, 2x bekon, 2x kiełbaska, 2x hash brown, fasola, grillowany pomidor i frytki"
        },
        price: "£13.50",
        image: _u("1670275466352-3f17571fae5e")
      },
      {
        name: { en: "Eggs Benedict", tr: "Eggs Benedict", pl: "Jajka Benedict" },
        desc: {
          en: "Toasted English muffin, 2x poached egg, ham & hollandaise sauce",
          tr: "Kızarmış İngiliz muffin, 2x poşe yumurta, jambon ve hollandez sos",
          pl: "Tostowany angielski muffin, 2x jajka w koszulkach, szynka i sos holenderski"
        },
        price: "£9.25",
        image: _u("1608039829572-78524f79c4c7")
      },
      {
        name: { en: "Eggs Royale", tr: "Eggs Royale", pl: "Jajka Royale" },
        desc: {
          en: "Toasted English muffin, 2x poached egg, smoked salmon & hollandaise sauce",
          tr: "Kızarmış İngiliz muffin, 2x poşe yumurta, füme somon ve hollandez sos",
          pl: "Tostowany angielski muffin, 2x jajka w koszulkach, wędzony łosoś i sos holenderski"
        },
        price: "£9.95",
        image: _u("1720357146513-305314ada2a0")
      }
    ]
  },

  /* ===================== ON TOAST ===================== */
  {
    id: "on-toast",
    fallbackKey: "toast",
    name:    { en: "On Toast",            tr: "Tost Üzerinde",                   pl: "Na Tostach" },
    tagline: { en: "Served on 2 slices of toast",
               tr: "2 dilim tost üzerinde servis edilir",
               pl: "Podawane na 2 kromkach tosta" },
    items: [
      {
        name: { en: "The Sourdough Royale", tr: "Sourdough Royale", pl: "Sourdough Royale" },
        desc: {
          en: "1 slice of toasted sourdough bread topped with smashed avocado, smoked salmon & side salad",
          tr: "Ezilmiş avokado, füme somon ve yan salata ile kızarmış 1 dilim ekşi maya ekmek",
          pl: "Kromka tostowanego chleba na zakwasie z awokado, wędzonym łososiem i sałatką"
        },
        price: "£11.50",
        image: _u("1610439901577-cf832e5c2320")
      },
      {
        name: { en: "The Halloumi Harvest", tr: "Hellim Hasadı", pl: "Halloumi Harvest" },
        desc: {
          en: "1 slice of toasted sourdough bread topped with smashed avocado, grilled halloumi cheese & poached egg served with side salad",
          tr: "Ezilmiş avokado, ızgara hellim peyniri ve poşe yumurta ile kızarmış 1 dilim ekşi maya ekmek",
          pl: "Kromka tostowanego chleba na zakwasie z awokado, grillowanym halloumi i jajkiem w koszulce"
        },
        price: "£9.75",
        image: _u("1761027101486-d0403a229f88")
      },
      {
        name: { en: "The Sourdough Grill", tr: "Sourdough Grill", pl: "Sourdough Grill" },
        desc: {
          en: "1 slice of toasted sourdough bread topped with smashed avocado, grilled halloumi cheese & grilled tomato served with side salad",
          tr: "Ezilmiş avokado, ızgara hellim ve ızgara domates ile kızarmış 1 dilim ekşi maya ekmek",
          pl: "Kromka tostowanego chleba na zakwasie z awokado, grillowanym halloumi i pomidorem"
        },
        price: "£10.95",
        image: _u("1525351484163-7529414344d8")
      },
      { name: { en: "Beans on Toast", tr: "Tost Üzerinde Fasulye", pl: "Fasola na Toście" },
        desc: { en: "Classic baked beans on toasted sourdough", tr: "Kızarmış ekmek üzerinde fırın fasulyesi", pl: "Klasyczna fasola w sosie na tostach" },
        price: "£5.95", image: _u("1708509360429-e5824ae38b86") },
      { name: { en: "Scrambled Egg on Toast", tr: "Tost Üzerinde Çırpılmış Yumurta", pl: "Jajecznica na Toście" },
        desc: { en: "From 2 eggs, served on 2 slices of toast", tr: "2 yumurtadan, 2 dilim tost üzerinde", pl: "Z 2 jaj, na 2 kromkach tosta" },
        price: "£5.95", image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Scrambled_egg_on_toast_-_Loro%27s_Cafe_2025-08-13.jpg" },
      { name: { en: "Poached Egg on Toast", tr: "Tost Üzerinde Poşe Yumurta", pl: "Jajko w Koszulce na Toście" },
        desc: { en: "From 2 eggs, served on 2 slices of toast", tr: "2 yumurtadan, 2 dilim tost üzerinde", pl: "Z 2 jaj, na 2 kromkach tosta" },
        price: "£6.30", image: _u("1687276287139-88f7333c8ca4") },
      { name: { en: "Cheese on Toast", tr: "Tost Üzerinde Peynir", pl: "Ser na Toście" },
        desc: { en: "Grilled & melted cheese on sourdough", tr: "Ekşi maya üzerinde ızgara erimiş peynir", pl: "Stopiony ser na chlebie na zakwasie" },
        price: "£5.95", image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Cheese_on_toast-11.jpg" },
      { name: { en: "Beans & Cheese on Toast", tr: "Tost Üzerinde Fasulye ve Peynir", pl: "Fasola i Ser na Toście" },
        desc: { en: "Baked beans with melted cheese", tr: "Erimiş peynirli fırın fasulyesi", pl: "Fasola z roztopionym serem" },
        price: "£6.75", image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Beans_on_Toast%2C_with_grated_cheddar_cheese_and_bacon_%2815980839697%29.jpg" },
      { name: { en: "Toast with Butter", tr: "Tereyağlı Tost", pl: "Tost z Masłem" },
        desc: { en: "Classic toasted sourdough with butter", tr: "Klasik tereyağlı kızarmış ekşi maya", pl: "Klasyczny tost z masłem" },
        price: "£2.45", image: _p("30660275") },
      { name: { en: "Toast with Strawberry Jam & Butter", tr: "Çilek Reçeli ve Tereyağlı Tost", pl: "Tost z Dżemem Truskawkowym i Masłem" },
        desc: { en: "Sourdough toast with strawberry preserve", tr: "Çilek reçelli kızarmış ekşi maya", pl: "Tost z dżemem truskawkowym" },
        price: "£2.95", image: _u("1468577760773-139c2f1c335f") },
      { name: { en: "Toast with Marmalade & Butter", tr: "Marmelat ve Tereyağlı Tost", pl: "Tost z Marmoladą i Masłem" },
        desc: { en: "Sourdough toast with orange marmalade", tr: "Portakal marmelatlı kızarmış ekmek", pl: "Tost z marmoladą pomarańczową" },
        price: "£2.95", image: _u("1737053566442-81cfe61f3357") },
      { name: { en: "Toast with Marmite & Butter", tr: "Marmite ve Tereyağlı Tost", pl: "Tost z Marmite i Masłem" },
        desc: { en: "A British classic — love it or hate it", tr: "Bir İngiliz klasiği — ya seversin ya nefret edersin", pl: "Brytyjski klasyk — kochasz albo nienawidzisz" },
        price: "£2.95", image: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Marmite_thick_spread_toasted_bread.jpg" },
      { name: { en: "Toast with Peanut Butter & Butter", tr: "Fıstık Ezmesi ve Tereyağlı Tost", pl: "Tost z Masłem Orzechowym" },
        desc: { en: "Smooth peanut butter on toasted sourdough", tr: "Kızarmış ekşi maya üzerinde yumuşak fıstık ezmesi", pl: "Gładkie masło orzechowe na toście" },
        price: "£3.95", image: _p("6659873") },
      { name: { en: "Toast with Peanut Butter & Strawberry Jam", tr: "Fıstık Ezmesi ve Çilek Reçelli Tost", pl: "Tost z Masłem Orzechowym i Dżemem" },
        desc: { en: "American classic on British sourdough", tr: "Amerikan klasiği, İngiliz ekşi mayasında", pl: "Amerykański klasyk na brytyjskim chlebie" },
        price: "£3.95", image: _p("6659689") }
    ]
  },

  /* ===================== OMELETTES ===================== */
  {
    id: "omelettes",
    fallbackKey: "omelette",
    name:    { en: "Omelettes", tr: "Omletler", pl: "Omlety" },
    tagline: { en: "Made from 3 eggs · Served with chips and salad",
               tr: "3 yumurtadan · Patates kızartması ve salata ile",
               pl: "Z 3 jaj · Podawane z frytkami i sałatką" },
    items: [
      { name: { en: "Plain Omelette", tr: "Sade Omlet", pl: "Omlet Naturalny" },
        desc: { en: "Classic 3-egg omelette", tr: "Klasik 3 yumurta omlet", pl: "Klasyczny omlet z 3 jaj" },
        price: "£7.50", image: _m("yvpuuy1511797244") },
      { name: { en: "Cheese Omelette", tr: "Peynirli Omlet", pl: "Omlet z Serem" },
        desc: { en: "Filled with melted mature cheese", tr: "Erimiş kaşar peyniri ile", pl: "Z roztopionym serem" },
        price: "£9.00", image: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Cheese_%26_Mushroom_Omelette_-_The_Bystander_Cafe_2023-08-07.jpg" },
      { name: { en: "Bacon Omelette", tr: "Bacon Omlet", pl: "Omlet z Bekonem" },
        desc: { en: "Crispy bacon folded in", tr: "Çıtır bacon ile katlanmış", pl: "Z chrupiącym bekonem" },
        price: "£8.50", image: "https://upload.wikimedia.org/wikipedia/commons/4/48/Omelette_of_cheese%2C_bacon%2C_and_mushroom_-_Dunedin%2C_New_Zealand.jpg" },
      { name: { en: "Ham Omelette", tr: "Jambonlu Omlet", pl: "Omlet z Szynką" },
        desc: { en: "Sliced ham folded in", tr: "Dilimlenmiş jambonla", pl: "Z plastrami szynki" },
        price: "£8.50", image: "https://upload.wikimedia.org/wikipedia/commons/6/61/Omelette_with_Ham_and_Bacon.jpg" },
      { name: { en: "Bacon & Cheese Omelette", tr: "Bacon ve Peynirli Omlet", pl: "Omlet z Bekonem i Serem" },
        desc: { en: "Crispy bacon and melted cheese", tr: "Çıtır bacon ve erimiş peynir", pl: "Chrupiący bekon i roztopiony ser" },
        price: "£9.50", image: "https://upload.wikimedia.org/wikipedia/commons/4/4a/2023-01-27_10_09_09_Shredded_cheddar_cheese_omelette_and_bacon_strips_at_Capital_Health_Medical_Center_-_Hopewell_in_Hopewell_Township%2C_Mercer_County%2C_New_Jersey.jpg" },
      { name: { en: "Ham & Cheese Omelette", tr: "Jambon ve Peynirli Omlet", pl: "Omlet z Szynką i Serem" },
        desc: { en: "Ham and melted cheese", tr: "Jambon ve erimiş peynir", pl: "Szynka i roztopiony ser" },
        price: "£9.50", image: "https://upload.wikimedia.org/wikipedia/commons/2/20/Cheese_n_ham_Omelette.jpg" },
      { name: { en: "Turkish Veggie Omelette", tr: "Türk Veggie Omlet", pl: "Turecki Omlet Wegetariański" },
        desc: { en: "With Turkish pepper and tomato", tr: "Türk biberi ve domates ile (menemen tarzı)", pl: "Z tureckim pieprzem i pomidorem" },
        price: "£9.35", image: "https://upload.wikimedia.org/wikipedia/commons/e/e7/Turkish_egg_dish_Menemen.jpg" },
      { name: { en: "Turkish Omelette", tr: "Sucuklu Omlet", pl: "Turecki Omlet (Sucuk)" },
        desc: { en: "With sujuk — spicy Turkish sausage", tr: "Sucuk ile — baharatlı Türk sucuğu", pl: "Z sucukiem — pikantna turecka kiełbasa" },
        price: "£9.60", image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Menemen_in_pan.jpg" },
      { name: { en: "Extra Filling", tr: "Ekstra Malzeme", pl: "Dodatkowy Składnik" },
        desc: { en: "Cheese, mushroom, onion, tomato, bacon or ham", tr: "Peynir, mantar, soğan, domates, bacon veya jambon", pl: "Ser, pieczarki, cebula, pomidor, bekon lub szynka" },
        price: "£1.50", image: _u("1622059558435-5a09bcfb83a7") }
    ]
  },

  /* ===================== JACKET POTATO ===================== */
  {
    id: "jacket-potato",
    fallbackKey: "jacket",
    name:    { en: "Jacket Potato", tr: "Fırın Patates (Kumpir)", pl: "Pieczone Ziemniaki" },
    tagline: { en: "Served with coleslaw & salad",
               tr: "Coleslaw ve salata ile",
               pl: "Z surówką coleslaw i sałatką" },
    items: [
      { name: { en: "Plain", tr: "Sade", pl: "Naturalny" },
        desc: { en: "Oven-baked potato with butter", tr: "Fırında pişmiş patates, tereyağlı", pl: "Pieczony ziemniak z masłem" },
        price: "£5.80", image: _p("31807807") },
      { name: { en: "Beans", tr: "Fasulyeli", pl: "Z Fasolą" },
        desc: { en: "With baked beans", tr: "Fırın fasulyesi ile", pl: "Z pieczoną fasolą" },
        price: "£6.50", image: _p("34495400") },
      { name: { en: "Cheese", tr: "Peynirli", pl: "Z Serem" },
        desc: { en: "With melted cheese", tr: "Erimiş peynirli", pl: "Z roztopionym serem" },
        price: "£6.50", image: _u("1723473623397-05a40f0329b3") },
      { name: { en: "Bacon", tr: "Bacon", pl: "Z Bekonem" },
        desc: { en: "With crispy bacon", tr: "Çıtır bacon ile", pl: "Z chrupiącym bekonem" },
        price: "£7.65", image: _u("1761712826074-5f1bab2b2f32") },
      { name: { en: "Tuna Mayo", tr: "Ton Balıklı", pl: "Z Tuńczykiem i Majonezem" },
        desc: { en: "Tuna with mayonnaise", tr: "Ton balığı ve mayonez", pl: "Tuńczyk z majonezem" },
        price: "£7.00", image: _u("1639389808572-0d3a1fcd6846") },
      { name: { en: "Prawn", tr: "Karidesli", pl: "Z Krewetkami" },
        desc: { en: "Prawns in seafood sauce", tr: "Deniz mahsulü soslu karides", pl: "Krewetki w sosie morskim" },
        price: "£8.50", image: _u("1625180328852-beb39d277edd") },
      { name: { en: "Sausage", tr: "Sosisli", pl: "Z Kiełbaską" },
        desc: { en: "With grilled sausage", tr: "Izgara sosis ile", pl: "Z grillowaną kiełbaską" },
        price: "£7.65", image: _u("1665931040985-88ceff0fd38e") },
      { name: { en: "Add Extra Topping", tr: "Ekstra Malzeme", pl: "Dodatkowy Dodatek" },
        desc: { en: "Add any extra topping to your jacket potato", tr: "Patatesinize ekstra malzeme ekleyin", pl: "Dodaj dowolny dodatek" },
        price: "£1.50", image: _u("1629157319198-71f8b7137790") }
    ]
  },

  /* ===================== LUNCH ===================== */
  {
    id: "lunch",
    fallbackKey: "lunch",
    name:    { en: "Lunch", tr: "Öğle Yemeği", pl: "Obiad" },
    tagline: { en: "Hearty plates from our kitchen",
               tr: "Mutfağımızdan doyurucu tabaklar",
               pl: "Sycące dania z naszej kuchni" },
    items: [
      { name: { en: "Chicken Grill", tr: "Izgara Tavuk", pl: "Grillowany Kurczak" },
        desc: { en: "Served with chips & salad", tr: "Patates kızartması ve salata ile", pl: "Z frytkami i sałatką" },
        price: "£12.95", image: _u("1532550907401-a500c9a57435") },
      { name: { en: "Chicken Steak", tr: "Tavuk Steak", pl: "Stek z Kurczaka" },
        desc: { en: "Tender chicken steak with chips & salad", tr: "Yumuşak tavuk steak, patates ve salata ile", pl: "Delikatny stek z kurczaka z frytkami i sałatką" },
        price: "£12.95", image: _u("1598515214211-89d3c73ae83b") },
      { name: { en: "BBQ Chicken Steak", tr: "BBQ Tavuk Steak", pl: "Stek z Kurczaka BBQ" },
        desc: { en: "Grilled chicken breast topped with bacon, BBQ sauce & cheese, served with chips & salad",
                tr: "Bacon, BBQ sos ve peynir ile kaplı ızgara tavuk göğsü, patates ve salata ile",
                pl: "Grillowana pierś z kurczaka z bekonem, sosem BBQ i serem, z frytkami i sałatką" },
        price: "£15.35", image: _u("1567620832903-9fc6debc209f") },
      { name: { en: "2x Sausage, Chips & Beans", tr: "2x Sosis, Patates ve Fasulye", pl: "2x Kiełbaska, Frytki i Fasola" },
        desc: { en: "Comforting British classic", tr: "Rahatlatıcı İngiliz klasiği", pl: "Kojący brytyjski klasyk" },
        price: "£7.95", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Veggie_sausages_with_chips_and_beans_cc_flickr_user_ewan_m.jpg" },
      { name: { en: "2x Sausage, 2x Eggs, Chips & Beans", tr: "2x Sosis, 2x Yumurta, Patates ve Fasulye", pl: "2x Kiełbaska, 2x Jajka, Frytki i Fasola" },
        desc: { en: "All the trimmings", tr: "Tüm tamamlayıcılarla", pl: "Pełen zestaw" },
        price: "£9.45", image: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Sausage%2C_egg_and_chips_%288332202685%29.jpg" },
      { name: { en: "Egg, 2x Bacon, Chips & Beans", tr: "Yumurta, 2x Bacon, Patates ve Fasulye", pl: "Jajko, 2x Bekon, Frytki i Fasola" },
        desc: { en: "Simple and satisfying", tr: "Sade ve doyurucu", pl: "Proste i sycące" },
        price: "£8.25", image: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Cat_and_Cucumber%2C_Bermondsey%2C_London_%285624165821%29.jpg" },
      { name: { en: "Fish and Chips with Peas", tr: "Bezelyeli Fish and Chips", pl: "Ryba z Frytkami i Groszkiem" },
        desc: { en: "Beer-battered cod, chips and mushy peas — a true British classic",
                tr: "Bira hamurlu morina balığı, patates ve püre bezelye — gerçek bir İngiliz klasiği",
                pl: "Dorsz w cieście piwnym, frytki i mushy peas — prawdziwy brytyjski klasyk" },
        price: "£14.95", image: _u("1594299414720-16b2842a0fc4") },
      { name: { en: "Scampi and Chips with Peas", tr: "Bezelyeli Scampi ve Patates", pl: "Scampi z Frytkami i Groszkiem" },
        desc: { en: "Breaded scampi, chips and peas", tr: "Galetalı scampi, patates ve bezelye", pl: "Scampi w panierce, frytki i groszek" },
        price: "£12.95", image: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Scampi_and_chips_with_peas_in_Pelton_Arms%2C_Greenwich%2C_London_%286845877873%29.jpg" },
      { name: { en: "Gammon Delight", tr: "Gammon Tabağı", pl: "Gammon Delight" },
        desc: { en: "Gammon, egg, mushrooms, peas & chips", tr: "Gammon, yumurta, mantar, bezelye ve patates", pl: "Gammon, jajko, pieczarki, groszek i frytki" },
        price: "£14.95", image: _u("1565299715199-866c917206bb") },
      { name: { en: "Falafel", tr: "Falafel", pl: "Falafel" },
        desc: { en: "Served with hummus, chips & salad", tr: "Humus, patates ve salata ile", pl: "Z hummusem, frytkami i sałatką" },
        price: "£10.95", image: _u("1593001874117-c99c800e3eb8") },
      { name: { en: "Chilli Con Carne", tr: "Chilli Con Carne", pl: "Chilli Con Carne" },
        desc: { en: "With chips, jacket potato or bread", tr: "Patates, kumpir veya ekmek ile", pl: "Z frytkami, pieczonym ziemniakiem lub chlebem" },
        price: "£11.95", image: _u("1591386767153-987783380885") },
      { name: { en: "Lasagne and Chips", tr: "Lazanya ve Patates", pl: "Lasagne z Frytkami" },
        desc: { en: "Classic beef lasagne with chips", tr: "Patates ile klasik dana lazanya", pl: "Klasyczna lasagne z wołowiną i frytkami" },
        price: "£11.95", image: _u("1574894709920-11b28e7367e3") },
      { name: { en: "Chicken Strips (5pcs) and Chips", tr: "Tavuk Strip (5 adet) ve Patates", pl: "Paski z Kurczaka (5 szt.) z Frytkami" },
        desc: { en: "Crispy chicken strips with chips", tr: "Çıtır tavuk stripleri, patates ile", pl: "Chrupiące paski z kurczaka z frytkami" },
        price: "£11.95", image: _u("1562967914-608f82629710") },
      { name: { en: "Popcorn Chicken (15pcs) and Chips", tr: "Popcorn Tavuk (15 adet) ve Patates", pl: "Popcorn Chicken (15 szt.) z Frytkami" },
        desc: { en: "Bite-sized fried chicken pieces", tr: "Lokmalık kızarmış tavuk parçaları", pl: "Małe kawałki smażonego kurczaka" },
        price: "£11.95", image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Popcorn_chicken%2C_chips%2C_and_baked_beans_meal_at_Chicken_Cottage%2C_High_Street%2C_Chatham%2C_Kent%2C_England.png" },
      { name: { en: "Chicken Nuggets (8pcs) and Chips", tr: "Tavuk Nugget (8 adet) ve Patates", pl: "Nuggetsy z Kurczaka (8 szt.) z Frytkami" },
        desc: { en: "Golden nuggets and chips", tr: "Altın renkli nugget ve patates", pl: "Złociste nuggetsy i frytki" },
        price: "£11.95", image: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Fish_and_chips%2C_chicken_nuggets_-_Captains.jpg" }
    ]
  },

  /* ===================== WRAPS ===================== */
  {
    id: "wraps",
    fallbackKey: "wraps",
    name:    { en: "Wraps", tr: "Sarmalar", pl: "Wrapy" },
    tagline: { en: "Served with chips or salad",
               tr: "Patates kızartması veya salata ile",
               pl: "Z frytkami lub sałatką" },
    items: [
      { name: { en: "Grilled Chicken Wrap", tr: "Izgara Tavuk Sarması", pl: "Wrap z Grillowanym Kurczakiem" },
        desc: { en: "Grilled chicken, fresh salad & sauce", tr: "Izgara tavuk, taze salata ve sos", pl: "Grillowany kurczak, świeża sałata i sos" },
        price: "£12.50", image: _u("1626700051175-6818013e1d4f") },
      { name: { en: "Chicken Strips Wrap", tr: "Tavuk Strip Sarması", pl: "Wrap z Paskami Kurczaka" },
        desc: { en: "Crispy chicken strips with salad", tr: "Çıtır tavuk stripleri, salata ile", pl: "Chrupiące paski z kurczaka z sałatą" },
        price: "£12.45", image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Classic_Crispy_Jack_Wrap_-_January_2024_-_Sarah_Stierch.jpg" },
      { name: { en: "Falafel Wrap", tr: "Falafel Sarma", pl: "Wrap Falafel" },
        desc: { en: "Falafel, hummus and fresh salad", tr: "Falafel, humus ve taze salata", pl: "Falafel, hummus i świeża sałata" },
        price: "£11.95", image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Falafel_Melt_Wrap_-_We_Love_Falafel_2023-09-27.jpg" },
      { name: { en: "Halloumi Wrap", tr: "Hellim Sarma", pl: "Wrap z Halloumi" },
        desc: { en: "Grilled halloumi with salad", tr: "Izgara hellim, salata ile", pl: "Grillowane halloumi z sałatką" },
        price: "£10.50", image: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Fried_halloumi-style_cheese_wrap_and_chips_at_The_Bright_Helm_pub%2C_Brighton_1.jpg" },
      { name: { en: "Avocado & Halloumi Wrap", tr: "Avokado ve Hellim Sarma", pl: "Wrap z Awokado i Halloumi" },
        desc: { en: "Smashed avocado, grilled halloumi and salad", tr: "Ezilmiş avokado, ızgara hellim ve salata", pl: "Awokado, grillowane halloumi i sałata" },
        price: "£12.95", image: _u("1721980743519-01f627e7b4b6") },
      { name: { en: "The Sunrise Stack Wrap", tr: "Sunrise Stack Sarma", pl: "Wrap Sunrise Stack" },
        desc: { en: "Bacon, sausage, hash brown, scrambled egg, cheese, grilled onion & spicy mayo",
                tr: "Bacon, sosis, patates köftesi, çırpılmış yumurta, peynir, ızgara soğan ve acılı mayonez",
                pl: "Bekon, kiełbaska, hash brown, jajecznica, ser, grillowana cebula i pikantny majonez" },
        price: "£14.95", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Breakfast_Burrito_-_1UP_Cafe_2024-02-18.jpg" }
    ]
  },

  /* ===================== BURGERS ===================== */
  {
    id: "burgers",
    fallbackKey: "burgers",
    name:    { en: "Burgers", tr: "Burgerler", pl: "Burgery" },
    tagline: { en: "Served with chips and salad",
               tr: "Patates kızartması ve salata ile",
               pl: "Z frytkami i sałatką" },
    items: [
      { name: { en: "Double Smash Beef Burger with Cheese", tr: "Çift Smash Dana Burger Peynirli", pl: "Double Smash Burger z Serem" },
        desc: { en: "Two smashed beef patties with melted cheese", tr: "İki ezilmiş dana köfte ve erimiş peynir", pl: "Dwa kotlety smash z roztopionym serem" },
        price: "£12.50", image: _u("1568901346375-23c9450c58cd") },
      { name: { en: "Double Smash Beef Burger with Cheese & Bacon", tr: "Çift Smash Dana Burger Peynirli ve Bacon", pl: "Double Smash Burger z Serem i Bekonem" },
        desc: { en: "Smash patties, cheese and crispy bacon", tr: "Smash köfteler, peynir ve çıtır bacon", pl: "Kotlety smash, ser i chrupiący bekon" },
        price: "£13.95", image: _u("1571091718767-18b5b1457add") },
      { name: { en: "Double Smash Beef Burger with Cheese, Smashed Avocado & Bacon", tr: "Çift Smash Burger Peynir, Avokado ve Bacon", pl: "Double Smash Burger z Serem, Awokado i Bekonem" },
        desc: { en: "Loaded with avocado and bacon", tr: "Avokado ve bacon ile dolu", pl: "Z awokado i bekonem" },
        price: "£14.25", image: _u("1550547660-d9450f859349") },
      { name: { en: "Smashing Party Beef Burger", tr: "Smashing Party Burger", pl: "Smashing Party Burger" },
        desc: { en: "Triple patty, triple cheese & bacon", tr: "Üçlü köfte, üçlü peynir ve bacon", pl: "Potrójny kotlet, potrójny ser i bekon" },
        price: "£15.50", image: _u("1734774204115-941fb31c25c8") },
      { name: { en: "Veggie Burger", tr: "Vejetaryen Burger", pl: "Burger Wegetariański" },
        desc: { en: "House-made vegetable patty", tr: "Ev yapımı sebze köfte", pl: "Domowy kotlet warzywny" },
        price: "£9.50", image: _u("1610970878459-a0e464d7592b") },
      { name: { en: "Halloumi Chicken Burger", tr: "Hellimli Tavuk Burger", pl: "Burger z Kurczakiem i Halloumi" },
        desc: { en: "Grilled chicken with halloumi cheese", tr: "Izgara tavuk ve hellim peyniri", pl: "Grillowany kurczak z halloumi" },
        price: "£12.85", image: _u("1662452883375-9226ea22c765") },
      { name: { en: "Add Extra", tr: "Ekstra Ekle", pl: "Dodatek" },
        desc: { en: "Cheese, avocado, bacon, mushroom or egg", tr: "Peynir, avokado, bacon, mantar veya yumurta", pl: "Ser, awokado, bekon, pieczarki lub jajko" },
        price: "£1.50", image: _u("1530554764233-e79e16c91d08") }
    ]
  },

  /* ===================== SANDWICHES & BAPS ===================== */
  {
    id: "sandwiches",
    fallbackKey: "sandwiches",
    name:    { en: "Sandwiches & Baps", tr: "Sandviçler ve Baps", pl: "Kanapki i Baps" },
    tagline: { en: "Served with side salad",
               tr: "Yan salata ile",
               pl: "Z sałatką" },
    items: [
      { name: { en: "Bacon, Brie & Cranberry Sauce", tr: "Bacon, Brie ve Kızılcık Sosu", pl: "Bekon, Brie i Sos Żurawinowy" },
        desc: { en: "Crispy bacon, melted brie, sweet cranberry", tr: "Çıtır bacon, erimiş brie, tatlı kızılcık", pl: "Bekon, brie i słodka żurawina" },
        price: "£6.50", image: _u("1619096252214-ef06c45683e3") },
      { name: { en: "Brie & Cranberry Sauce", tr: "Brie ve Kızılcık Sosu", pl: "Brie i Sos Żurawinowy" },
        desc: { en: "Creamy brie with cranberry", tr: "Kremalı brie ve kızılcık", pl: "Kremowy brie z żurawiną" },
        price: "£5.50", image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Toasties_of_Tucked_Away_2024-05-18.jpg" },
      { name: { en: "BLT with Mayo", tr: "BLT (Mayonezli)", pl: "BLT z Majonezem" },
        desc: { en: "Bacon, lettuce, tomato and mayo", tr: "Bacon, marul, domates ve mayonez", pl: "Bekon, sałata, pomidor i majonez" },
        price: "£6.30", image: _u("1567234669003-dce7a7a88821") },
      { name: { en: "Tuna Mayo & Cucumber", tr: "Ton Balıklı ve Salatalıklı", pl: "Tuńczyk z Majonezem i Ogórkiem" },
        desc: { en: "Tuna mayo with fresh cucumber", tr: "Ton balığı mayonezi, taze salatalık", pl: "Tuńczyk z majonezem i świeżym ogórkiem" },
        price: "£6.30", image: _u("1754652327590-634bfebc7cf0") },
      { name: { en: "Ham", tr: "Jambonlu", pl: "Z Szynką" },
        desc: { en: "Sliced ham sandwich", tr: "Dilimlenmiş jambonlu sandviç", pl: "Kanapka z plastrami szynki" },
        price: "£5.00", image: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Ham_sandwich.jpg" },
      { name: { en: "Cheese & Tomato", tr: "Peynir ve Domates", pl: "Ser i Pomidor" },
        desc: { en: "Mature cheese with tomato", tr: "Eskitilmiş peynir ve domates", pl: "Dojrzewający ser z pomidorem" },
        price: "£6.30", image: "https://upload.wikimedia.org/wikipedia/commons/2/24/Blue_cheese_and_tomato_sandwiches.jpg" },
      { name: { en: "Chicken Salad with Mayo", tr: "Mayonezli Tavuk Salata", pl: "Kurczak z Sałatą i Majonezem" },
        desc: { en: "Roast chicken, salad and mayo", tr: "Fırın tavuk, salata ve mayonez", pl: "Pieczony kurczak, sałata i majonez" },
        price: "£6.50", image: _u("1558985250-27a406d64cb3") },
      { name: { en: "New York Deli", tr: "New York Deli", pl: "New York Deli" },
        desc: { en: "Beef pastrami, cheese, pickled cabbage, mustard & lettuce",
                tr: "Pastırma, peynir, turşu lahana, hardal ve marul",
                pl: "Pastrami, ser, kapusta kiszona, musztarda i sałata" },
        price: "£6.30", image: _u("1481070414801-51fd732d7184") },
      { name: { en: "Smoked Salmon with Cream Cheese & Dill", tr: "Füme Somon, Krem Peynir ve Dereotu", pl: "Wędzony Łosoś z Twarożkiem i Koperkiem" },
        desc: { en: "Delicate smoked salmon classic", tr: "Zarif füme somon klasiği", pl: "Delikatny klasyk z wędzonym łososiem" },
        price: "£6.95", image: _u("1601585099780-6b176dc702af") },
      { name: { en: "Mozzarella, Pesto & Tomato", tr: "Mozzarella, Pesto ve Domates", pl: "Mozzarella, Pesto i Pomidor" },
        desc: { en: "Italian-inspired classic", tr: "İtalyan esinli klasik", pl: "Klasyk inspirowany Włochami" },
        price: "£5.95", image: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Aubergine_parmigiana_focaccia%2C_basil_pesto%2C_roasted_tomato%2C_mozzarella_-_Djanogly_Caf%C3%A9%2C_Tate_Britain_2026-03-24.jpg" },
      { name: { en: "Chicken Caesar", tr: "Caesar Tavuk", pl: "Caesar z Kurczakiem" },
        desc: { en: "Chicken, bacon, lettuce & mayo", tr: "Tavuk, bacon, marul ve mayonez", pl: "Kurczak, bekon, sałata i majonez" },
        price: "£6.95", image: _u("1666819476544-38ea4e57a3d0") },
      { name: { en: "Sujuk & Cheese with Mayo", tr: "Sucuklu ve Peynirli Mayonezli", pl: "Sucuk i Ser z Majonezem" },
        desc: { en: "Spicy Turkish sausage with melted cheese", tr: "Acılı Türk sucuğu ve erimiş peynir", pl: "Pikantna turecka kiełbasa z roztopionym serem" },
        price: "£6.95", image: "https://upload.wikimedia.org/wikipedia/commons/a/ae/Bazlama_tostu.jpg" },
      { name: { en: "Halloumi & Avocado", tr: "Hellim ve Avokado", pl: "Halloumi i Awokado" },
        desc: { en: "With lettuce & mayo", tr: "Marul ve mayonez ile", pl: "Z sałatą i majonezem" },
        price: "£7.50", image: "https://upload.wikimedia.org/wikipedia/commons/4/47/Hot_honey_halloumi_%26_mushrooms_on_pitta_-_Trading_Post_Coffee_Roasters_2025-12-31.jpg" },
      { name: { en: "Sujuk & Halloumi", tr: "Sucuk ve Hellim", pl: "Sucuk i Halloumi" },
        desc: { en: "With lettuce & mayo", tr: "Marul ve mayonez ile", pl: "Z sałatą i majonezem" },
        price: "£7.50", image: _u("1673534409216-91c3175b9b2d") },
      { name: { en: "Bacon Bap", tr: "Bacon Bap", pl: "Bap z Bekonem" },
        desc: { en: "Crispy bacon in a soft bap", tr: "Yumuşak bap ekmekte çıtır bacon", pl: "Chrupiący bekon w miękkiej bułce" },
        price: "£5.20", image: "https://upload.wikimedia.org/wikipedia/commons/0/06/Bacon_butty_roll_at_Easton_Lodge_Gardens%2C_Little_Easton%2C_Essex%2C_England_02_softer.jpg" },
      { name: { en: "Sausage Bap", tr: "Sosisli Bap", pl: "Bap z Kiełbaską" },
        desc: { en: "Grilled sausage in a soft bap", tr: "Yumuşak bap ekmekte ızgara sosis", pl: "Grillowana kiełbaska w miękkiej bułce" },
        price: "£5.20", image: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Sausage_bap_-_Cadence_Clubhouse%2C_Newhaven_Fort_2025-05-06.jpg" },
      { name: { en: "Sausage & Bacon Bap", tr: "Sosis ve Bacon Bap", pl: "Bap z Kiełbaską i Bekonem" },
        desc: { en: "Sausage and bacon together", tr: "Sosis ve bacon birlikte", pl: "Kiełbaska i bekon razem" },
        price: "£7.30", image: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Fully_Loaded_Breakfast_Bap_-_Finch_2025-12-23.jpg" },
      { name: { en: "Egg Bap", tr: "Yumurtalı Bap", pl: "Bap z Jajkiem" },
        desc: { en: "Fried egg in a soft bap", tr: "Yumuşak bap ekmekte sahanda yumurta", pl: "Smażone jajko w miękkiej bułce" },
        price: "£5.20", image: _u("1694103198478-1f6d40027768") },
      { name: { en: "Egg & Bacon Bap", tr: "Yumurta ve Bacon Bap", pl: "Bap z Jajkiem i Bekonem" },
        desc: { en: "Egg with crispy bacon", tr: "Yumurta ve çıtır bacon", pl: "Jajko z chrupiącym bekonem" },
        price: "£6.80", image: _u("1627308595325-182f10f20126") },
      { name: { en: "Egg & Sausage Bap", tr: "Yumurta ve Sosis Bap", pl: "Bap z Jajkiem i Kiełbaską" },
        desc: { en: "Egg with grilled sausage", tr: "Yumurta ve ızgara sosis", pl: "Jajko z grillowaną kiełbaską" },
        price: "£6.80", image: _u("1614597547184-69891309204a") },
      { name: { en: "Egg, Sausage & Bacon Bap", tr: "Yumurta, Sosis ve Bacon Bap", pl: "Bap z Jajkiem, Kiełbaską i Bekonem" },
        desc: { en: "The full bap loaded", tr: "Tam dolu bap", pl: "Bap z wszystkim" },
        price: "£7.30", image: _u("1559962933-34eb34bc9fd1") },
      { name: { en: "Egg & Cheese Bap", tr: "Yumurta ve Peynir Bap", pl: "Bap z Jajkiem i Serem" },
        desc: { en: "Egg with melted cheese", tr: "Yumurta ve erimiş peynir", pl: "Jajko z roztopionym serem" },
        price: "£7.30", image: _u("1528736235302-52922df5c122") }
    ]
  },

  /* ===================== PANINI / TOASTIE ===================== */
  {
    id: "panini",
    fallbackKey: "panini",
    name:    { en: "Panini & Toastie", tr: "Panini ve Tostie", pl: "Panini i Toastie" },
    tagline: { en: "Served with side salad · £6.99 each",
               tr: "Yan salata ile · Adet £6.99",
               pl: "Z sałatką · Każde £6.99" },
    items: [
      { name: { en: "Bacon & Cheese Panini", tr: "Bacon ve Peynir Panini", pl: "Panini Bekon i Ser" },
        desc: { en: "Crispy bacon and melted cheese", tr: "Çıtır bacon ve erimiş peynir", pl: "Chrupiący bekon i roztopiony ser" },
        price: "£6.99", image: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Pigs_Under_Blankets_Panini_-_Caff%C3%A8_Nero_2025-12-20.jpg" },
      { name: { en: "Bacon, Brie & Cranberry Panini", tr: "Bacon, Brie ve Kızılcık Panini", pl: "Panini Bekon, Brie i Żurawina" },
        desc: { en: "Crispy bacon, brie and cranberry", tr: "Çıtır bacon, brie ve kızılcık", pl: "Bekon, brie i żurawina" },
        price: "£6.99", image: _u("1509722747041-616f39b57569") },
      { name: { en: "Brie & Cranberry Panini", tr: "Brie ve Kızılcık Panini", pl: "Panini Brie i Żurawina" },
        desc: { en: "Creamy brie with cranberry sauce", tr: "Kremalı brie ve kızılcık sosu", pl: "Kremowy brie z żurawiną" },
        price: "£6.99", image: _u("1705917668646-e16339a40351") },
      { name: { en: "Bacon & Sausage Panini", tr: "Bacon ve Sosis Panini", pl: "Panini Bekon i Kiełbaska" },
        desc: { en: "Bacon and grilled sausage", tr: "Bacon ve ızgara sosis", pl: "Bekon i grillowana kiełbaska" },
        price: "£6.99", image: _u("1591336267386-e58747848e74") },
      { name: { en: "Ham & Cheese Panini", tr: "Jambon ve Peynir Panini", pl: "Panini Szynka i Ser" },
        desc: { en: "Classic ham and melted cheese", tr: "Klasik jambon ve erimiş peynir", pl: "Klasyczna szynka i ser" },
        price: "£6.99", image: _u("1727233429440-02ef6b0e4e7b") },
      { name: { en: "Chicken & Cheese Panini", tr: "Tavuk ve Peynir Panini", pl: "Panini Kurczak i Ser" },
        desc: { en: "Chicken with melted cheese", tr: "Tavuk ve erimiş peynir", pl: "Kurczak z roztopionym serem" },
        price: "£6.99", image: _u("1639744093378-b2fde867b4d8") },
      { name: { en: "Cheese & Tomato Panini", tr: "Peynir ve Domates Panini", pl: "Panini Ser i Pomidor" },
        desc: { en: "Melted cheese with fresh tomato", tr: "Erimiş peynir ve taze domates", pl: "Roztopiony ser ze świeżym pomidorem" },
        price: "£6.99", image: _u("1673534751361-a610db445eef") },
      { name: { en: "Tuna Melt Panini", tr: "Ton Balıklı Eritme Panini", pl: "Panini Tuna Melt" },
        desc: { en: "Tuna mayo with melted cheese", tr: "Ton balığı mayonezi ve erimiş peynir", pl: "Tuńczyk z majonezem i serem" },
        price: "£6.99", image: _u("1678969405738-323f9acb3c18") },
      { name: { en: "Sujuk & Cheese Panini", tr: "Sucuklu Peynirli Panini", pl: "Panini Sucuk i Ser" },
        desc: { en: "Turkish sujuk with melted cheese & mayo", tr: "Türk sucuğu, erimiş peynir ve mayonez", pl: "Sucuk z roztopionym serem i majonezem" },
        price: "£6.99", image: _u("1619531038896-deaff53d151a") },
      { name: { en: "Sujuk & Halloumi Panini", tr: "Sucuk ve Hellim Panini", pl: "Panini Sucuk i Halloumi" },
        desc: { en: "Sujuk with halloumi & mayo", tr: "Sucuk, hellim ve mayonez", pl: "Sucuk z halloumi i majonezem" },
        price: "£6.99", image: _u("1612827788868-c8632040ab64") },
      { name: { en: "Mozzarella, Pesto & Tomato Panini", tr: "Mozzarella, Pesto ve Domates Panini", pl: "Panini Mozzarella, Pesto i Pomidor" },
        desc: { en: "Italian classic", tr: "İtalyan klasiği", pl: "Włoski klasyk" },
        price: "£6.99", image: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Panini_%28Mozzarella%2C_Pesto_%26_Tomato%29_-_Dyke_Road_Park_Cafe.jpg" },
      { name: { en: "Halloumi & Avocado Panini", tr: "Hellim ve Avokado Panini", pl: "Panini Halloumi i Awokado" },
        desc: { en: "Halloumi and avocado with mayo", tr: "Hellim, avokado ve mayonez", pl: "Halloumi i awokado z majonezem" },
        price: "£6.99", image: _u("1765177331837-5ae6e9bd2061") },
      { name: { en: "Halloumi, Pesto & Tomato Panini", tr: "Hellim, Pesto ve Domates Panini", pl: "Panini Halloumi, Pesto i Pomidor" },
        desc: { en: "Halloumi with pesto and tomato", tr: "Hellim, pesto ve domates", pl: "Halloumi z pesto i pomidorem" },
        price: "£6.99", image: _u("1621852004158-f3bc188ace2d") }
    ]
  },

  /* ===================== SOUP ===================== */
  {
    id: "soup",
    fallbackKey: "soup",
    name:    { en: "Soup of the Day", tr: "Günün Çorbası", pl: "Zupa Dnia" },
    tagline: { en: "Seasonal · comes with bread and butter",
               tr: "Mevsimsel · ekmek ve tereyağı ile",
               pl: "Sezonowa · z chlebem i masłem" },
    items: [
      { name: { en: "Soup of the Day", tr: "Günün Çorbası", pl: "Zupa Dnia" },
        desc: { en: "Ask our team for today's seasonal soup. Served with bread and butter.",
                tr: "Bugünün mevsimsel çorbası için ekibimize sorun. Ekmek ve tereyağı ile.",
                pl: "Zapytaj zespół o dzisiejszą sezonową zupę. Z chlebem i masłem." },
        price: "£6.50", image: _u("1604152135912-04a022e23696") }
    ]
  },

  /* ===================== SALADS ===================== */
  {
    id: "salads",
    fallbackKey: "salads",
    name:    { en: "Salads", tr: "Salatalar", pl: "Sałatki" },
    tagline: { en: "Fresh, vibrant and seasonal",
               tr: "Taze, canlı ve mevsimsel",
               pl: "Świeże, żywe i sezonowe" },
    items: [
      { name: { en: "Greek Salad", tr: "Yunan Salatası", pl: "Sałatka Grecka" },
        desc: { en: "Mixed leaf salad, onion, cucumber, olives, feta cheese, drizzle of olive oil and pomegranate dressing",
                tr: "Karışık yeşillik, soğan, salatalık, zeytin, beyaz peynir, zeytinyağı ve nar ekşisi sosu",
                pl: "Sałata mix, cebula, ogórek, oliwki, feta, oliwa z oliwek i sos granatowy" },
        price: "£7.95", image: _u("1540420773420-3366772f4999") },
      { name: { en: "Halloumi & Avocado Salad", tr: "Hellim ve Avokado Salatası", pl: "Sałatka z Halloumi i Awokado" },
        desc: { en: "Grilled halloumi cheese, sliced avocado, mixed leaf salad, onion, tomato, cucumber, drizzle of olive oil and pomegranate dressing",
                tr: "Izgara hellim, avokado, karışık yeşillik, soğan, domates, salatalık, zeytinyağı ve nar ekşisi",
                pl: "Grillowane halloumi, awokado, sałata mix, cebula, pomidor, ogórek, oliwa i sos granatowy" },
        price: "£9.95", image: _u("1546069901-ba9599a7e63c") },
      { name: { en: "Chicken Caesar Salad", tr: "Caesar Tavuk Salatası", pl: "Sałatka Cezar z Kurczakiem" },
        desc: { en: "Grilled chicken, mixed leaf salad, onion, tomato, cucumber, drizzle of Caesar sauce and olive oil",
                tr: "Izgara tavuk, karışık yeşillik, soğan, domates, salatalık, Caesar sos ve zeytinyağı",
                pl: "Grillowany kurczak, sałata mix, cebula, pomidor, ogórek, sos cezar i oliwa" },
        price: "£9.95", image: _u("1574926054530-540288c8e678") },
      { name: { en: "Prawn Island Salad", tr: "Karides Salatası", pl: "Sałatka z Krewetkami" },
        desc: { en: "Prawn, mixed leaf salad, tomato, cucumber, drizzle of Thousand Island sauce and olive oil with coleslaw on side",
                tr: "Karides, karışık yeşillik, domates, salatalık, Thousand Island sos, zeytinyağı ve coleslaw",
                pl: "Krewetki, sałata mix, pomidor, ogórek, sos Thousand Island i coleslaw" },
        price: "£10.50", image: _u("1739436776460-35f309e3f887") },
      { name: { en: "Smoked Salmon Feast Salad", tr: "Füme Somon Salata Şöleni", pl: "Sałatka z Wędzonym Łososiem" },
        desc: { en: "Smoked salmon, avocado, olives, mixed leaf salad, onion, tomato, drizzle of olive oil",
                tr: "Füme somon, avokado, zeytin, karışık yeşillik, soğan, domates, zeytinyağı",
                pl: "Wędzony łosoś, awokado, oliwki, sałata mix, cebula, pomidor, oliwa" },
        price: "£10.45", image: _u("1745443710730-2aeb22acea81") }
    ]
  },

  /* ===================== PICNIC BOX ===================== */
  {
    id: "picnic",
    fallbackKey: "picnic",
    name:    { en: "Picnic Box", tr: "Piknik Kutusu", pl: "Zestaw Piknikowy" },
    tagline: { en: "Perfect for warm summer days",
               tr: "Sıcak yaz günleri için mükemmel",
               pl: "Idealne na ciepłe letnie dni" },
    items: [
      { name: { en: "Dominic Picnic Box", tr: "Dominic Piknik Kutusu", pl: "Zestaw Piknikowy Dominic" },
        desc: { en: "Comes with sandwich of your choice, hummus with carrot and cucumber sticks, crisps, 2 pcs of baklava and 1 bottle of water",
                tr: "Seçtiğiniz sandviç, havuç ve salatalık çubuklu humus, cips, 2 adet baklava ve 1 şişe su",
                pl: "Wybrana kanapka, hummus z marchewką i ogórkiem, chipsy, 2 sztuki baklawy i butelka wody" },
        price: "£9.95", image: _p("5852322") }
    ]
  },

  /* ===================== HOT DRINKS ===================== */
  {
    id: "hot-drinks",
    fallbackKey: "hot",
    name:    { en: "Hot Drinks", tr: "Sıcak İçecekler", pl: "Gorące Napoje" },
    tagline: { en: "Speciality coffee, brewed with care",
               tr: "Özel kahveler, özenle hazırlanır",
               pl: "Specjalna kawa, parzona z troską" },
    items: [
      { name: { en: "Cappuccino", tr: "Cappuccino", pl: "Cappuccino" },
        desc: { en: "Espresso with steamed milk and a thick layer of foam", tr: "Espresso, buharda süt ve kalın köpük katmanı", pl: "Espresso z parzonym mlekiem i grubą warstwą pianki" },
        price: "£3.35", image: _u("1509042239860-f550ce710b93") },
      { name: { en: "Latte", tr: "Latte", pl: "Latte" },
        desc: { en: "Espresso with silky steamed milk", tr: "Espresso ile ipeksi buharlı süt", pl: "Espresso z jedwabistym mlekiem" },
        price: "£3.35", image: _u("1561882468-9110e03e0f78") },
      { name: { en: "Chai Latte", tr: "Chai Latte", pl: "Chai Latte" },
        desc: { en: "Spiced black tea with steamed milk", tr: "Baharatlı siyah çay ve buharlı süt", pl: "Korzenna czarna herbata z mlekiem" },
        price: "£4.20", image: _u("1578899952107-9c390f1af1b7") },
      { name: { en: "Espresso", tr: "Espresso", pl: "Espresso" },
        desc: { en: "Bold and intense single shot", tr: "Yoğun ve sert tek shot", pl: "Mocny i intensywny shot" },
        price: "£2.30", image: _u("1610632380989-680fe40816c6") },
      { name: { en: "Double Espresso", tr: "Double Espresso", pl: "Podwójne Espresso" },
        desc: { en: "Two shots of pure espresso", tr: "İki shot saf espresso", pl: "Dwa shoty czystego espresso" },
        price: "£2.85", image: _u("1593231362449-aed8e71f1c2b") },
      { name: { en: "Macchiato", tr: "Macchiato", pl: "Macchiato" },
        desc: { en: "Espresso 'marked' with a touch of foamed milk", tr: "Bir miktar köpürtülmüş süt ile 'işaretlenmiş' espresso", pl: "Espresso 'zaznaczone' odrobiną pianki" },
        price: "£2.95", image: _u("1604298458655-ae6e04213678") },
      { name: { en: "Flat White", tr: "Flat White", pl: "Flat White" },
        desc: { en: "Espresso with velvety microfoam milk", tr: "Espresso ve kadife mikroköpük süt", pl: "Espresso z aksamitnym mikropianką" },
        price: "£3.35", image: _u("1727080409436-356bdc609899") },
      { name: { en: "White Americano", tr: "Sütlü Americano", pl: "Americano z Mlekiem" },
        desc: { en: "Long black with a splash of milk", tr: "Bir miktar süt ile uzun siyah", pl: "Long black z mlekiem" },
        price: "£2.85", image: _u("1728383587835-668155eca4f6") },
      { name: { en: "Black Americano", tr: "Sade Americano", pl: "Americano Czarne" },
        desc: { en: "Espresso topped with hot water", tr: "Sıcak su ile espresso", pl: "Espresso z gorącą wodą" },
        price: "£2.65", image: _u("1663683462505-c12f9445d2aa") },
      { name: { en: "Mocha", tr: "Mocha", pl: "Mocha" },
        desc: { en: "Espresso, chocolate and steamed milk", tr: "Espresso, çikolata ve buharlı süt", pl: "Espresso, czekolada i mleko" },
        price: "£3.85", image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Mocha_coffee.jpg" },
      { name: { en: "Hot Chocolate", tr: "Sıcak Çikolata", pl: "Gorąca Czekolada" },
        desc: { en: "Rich, velvety hot chocolate", tr: "Yoğun, kadife sıcak çikolata", pl: "Bogata, aksamitna gorąca czekolada" },
        price: "£3.85", image: _u("1517701604599-bb29b565090c") },
      { name: { en: "Affogato", tr: "Affogato", pl: "Affogato" },
        desc: { en: "Vanilla ice cream 'drowned' in espresso", tr: "Espresso ile 'boğulmuş' vanilyalı dondurma", pl: "Lody waniliowe 'utopione' w espresso" },
        price: "£4.00", image: _u("1543255006-d6395b6f1171") }
    ]
  },

  /* ===================== TEAS ===================== */
  {
    id: "teas",
    fallbackKey: "teas",
    name:    { en: "Teas Served in Pot", tr: "Demlik Çaylar", pl: "Herbaty z Imbryczka" },
    tagline: { en: "Loose-leaf teas brewed traditionally · £3.45 each",
               tr: "Geleneksel olarak demlenen yaprak çaylar · Adet £3.45",
               pl: "Tradycyjnie parzone herbaty liściaste · £3.45 każda" },
    items: [
      { name: { en: "English Breakfast Tea", tr: "İngiliz Kahvaltı Çayı", pl: "English Breakfast" },
        desc: { en: "Robust black tea, the British staple", tr: "Yoğun siyah çay, İngiliz klasiği", pl: "Mocna czarna herbata, brytyjski klasyk" },
        price: "£3.45", image: _u("1564890369478-c89ca6d9cde9") },
      { name: { en: "Earl Grey Tea", tr: "Earl Grey", pl: "Earl Grey" },
        desc: { en: "Black tea infused with bergamot", tr: "Bergamot aromalı siyah çay", pl: "Czarna herbata z bergamotką" },
        price: "£3.45", image: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Frisch_aufgebr%C3%BChter_EarlGrey_Tee.jpg" },
      { name: { en: "Decaf Tea", tr: "Kafeinsiz Çay", pl: "Herbata Bezkofeinowa" },
        desc: { en: "All the flavour, none of the caffeine", tr: "Tüm lezzet, kafeinsiz", pl: "Cały smak bez kofeiny" },
        price: "£3.45", image: _u("1605618826115-fb9e775cfb40") },
      { name: { en: "Peppermint Tea", tr: "Nane Çayı", pl: "Herbata Miętowa" },
        desc: { en: "Refreshing pure peppermint", tr: "Ferahlatıcı saf nane", pl: "Orzeźwiająca czysta mięta" },
        price: "£3.45", image: _u("1628556270448-4d4e4148e1b1") },
      { name: { en: "Red Berries Tea", tr: "Kırmızı Meyveli Çay", pl: "Herbata Owoców Leśnych" },
        desc: { en: "Fruity infusion of red berries", tr: "Kırmızı meyvelerin meyveli demlemesi", pl: "Owocowy napar z czerwonych jagód" },
        price: "£3.45", image: _u("1563636680-28d36aeb83a4") },
      { name: { en: "Lemon & Ginger Tea", tr: "Limon ve Zencefil Çayı", pl: "Cytryna i Imbir" },
        desc: { en: "Warming and zesty", tr: "Isıtıcı ve canlandırıcı", pl: "Rozgrzewająca i pikantna" },
        price: "£3.45", image: _u("1606444006818-3e66c09f2724") },
      { name: { en: "Chamomile Tea", tr: "Papatya Çayı", pl: "Herbata Rumiankowa" },
        desc: { en: "Calming floral infusion", tr: "Sakinleştirici çiçek demlemesi", pl: "Uspokajający napar kwiatowy" },
        price: "£3.45", image: _u("1632639519728-417854c47d9c") },
      { name: { en: "Jasmine Green Tea", tr: "Yasemin Yeşil Çay", pl: "Zielona Herbata Jaśminowa" },
        desc: { en: "Delicate green tea perfumed with jasmine", tr: "Yasemin kokulu zarif yeşil çay", pl: "Delikatna zielona herbata z jaśminem" },
        price: "£3.45", image: _u("1609016617751-e80552ae6ec2") },
      { name: { en: "Green Tea", tr: "Yeşil Çay", pl: "Zielona Herbata" },
        desc: { en: "Light and refreshing", tr: "Hafif ve ferahlatıcı", pl: "Lekka i orzeźwiająca" },
        price: "£3.45", image: _u("1606377695906-236fdfcef767") }
    ]
  },

  /* ===================== ICED DRINKS ===================== */
  {
    id: "iced-drinks",
    fallbackKey: "iced",
    name:    { en: "Iced Drinks", tr: "Buzlu İçecekler", pl: "Mrożone Napoje" },
    tagline: { en: "Chilled coffee bar",
               tr: "Soğuk kahve barı",
               pl: "Bar z mrożoną kawą" },
    items: [
      { name: { en: "Iced Americano", tr: "Buzlu Americano", pl: "Mrożone Americano" },
        desc: { en: "Espresso shaken over ice", tr: "Buz üzerinde çalkalanmış espresso", pl: "Espresso z lodem" },
        price: "£3.45", image: _u("1581996323441-538096e854b9") },
      { name: { en: "Iced Latte", tr: "Buzlu Latte", pl: "Mrożone Latte" },
        desc: { en: "Espresso with cold milk and ice", tr: "Espresso ile soğuk süt ve buz", pl: "Espresso z zimnym mlekiem i lodem" },
        price: "£3.95", image: _u("1686575669781-74e03080541b") },
      { name: { en: "Iced Mocha", tr: "Buzlu Mocha", pl: "Mrożone Mocha" },
        desc: { en: "Iced espresso with chocolate and milk", tr: "Buzlu espresso, çikolata ve süt", pl: "Mrożone espresso z czekoladą i mlekiem" },
        price: "£4.25", image: _u("1517701550927-30cf4ba1dba5") }
    ]
  },

  /* ===================== COLD DRINKS ===================== */
  {
    id: "cold-drinks",
    fallbackKey: "cold",
    name:    { en: "Cold Drinks", tr: "Soğuk İçecekler", pl: "Zimne Napoje" },
    tagline: { en: "Refreshments and freshly squeezed juice",
               tr: "Serinletici içecekler ve taze sıkılmış suyu",
               pl: "Napoje orzeźwiające i świeżo wyciskany sok" },
    items: [
      { name: { en: "Freshly Squeezed Orange Juice 100%", tr: "Taze Sıkılmış %100 Portakal Suyu", pl: "Świeżo Wyciskany Sok Pomarańczowy 100%" },
        desc: { en: "Squeezed to order, nothing else added", tr: "Sipariş üzerine sıkılır, hiçbir şey eklenmez", pl: "Wyciskany na zamówienie, bez dodatków" },
        price: "£4.95", image: _u("1600271886742-f049cd451bba") },
      { name: { en: "Coke", tr: "Coca-Cola", pl: "Coca-Cola" }, desc: { en: "Classic Coca-Cola, ice-cold", tr: "Klasik Coca-Cola, buz gibi", pl: "Klasyczna Coca-Cola, lodowata" }, price: "£1.95", image: _u("1567103472667-6898f3a79cf2") },
      { name: { en: "Diet Coke", tr: "Diet Coke", pl: "Coca-Cola Light" }, desc: { en: "Sugar-free Coca-Cola", tr: "Şekersiz Coca-Cola", pl: "Coca-Cola bez cukru" }, price: "£1.95", image: "https://upload.wikimedia.org/wikipedia/commons/8/89/Diet_Coke_Can.jpg" },
      { name: { en: "Coke Zero", tr: "Coke Zero", pl: "Coca-Cola Zero" }, desc: { en: "Zero sugar, full flavour", tr: "Sıfır şeker, tam lezzet", pl: "Zero cukru, pełen smak" }, price: "£1.95", image: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Coke_Zero_can_%28Share_a_Coke_Zero_with_Friend%29.jpg" },
      { name: { en: "Rio", tr: "Rio", pl: "Rio" }, desc: { en: "Tropical fruit drink", tr: "Tropikal meyveli içecek", pl: "Tropikalny napój owocowy" }, price: "£1.95", image: _u("1758471575782-fa7a77928478") },
      { name: { en: "Fanta", tr: "Fanta", pl: "Fanta" }, desc: { en: "Sparkling orange", tr: "Gazlı portakal", pl: "Gazowana pomarańcza" }, price: "£1.95", image: _u("1624517452488-04869289c4ca") },
      { name: { en: "Lemonade", tr: "Limonata", pl: "Lemoniada" }, desc: { en: "Crisp sparkling lemonade", tr: "Çıtır gazlı limonata", pl: "Orzeźwiająca lemoniada" }, price: "£1.95", image: _u("1673382429206-78e8fdef7307") },
      { name: { en: "Still Water", tr: "Sade Su", pl: "Woda Niegazowana" }, desc: { en: "Bottled still water", tr: "Şişede sade su", pl: "Woda niegazowana w butelce" }, price: "£1.50", image: _u("1676809108409-8f4f9d5bfdfc") },
      { name: { en: "Sparkling Water", tr: "Maden Suyu", pl: "Woda Gazowana" }, desc: { en: "Bottled sparkling water", tr: "Şişede maden suyu", pl: "Woda gazowana w butelce" }, price: "£1.50", image: _u("1629743038958-e0aa9b9dde30") },
      { name: { en: "Kids Drinks", tr: "Çocuk İçecekleri", pl: "Napoje dla Dzieci" }, desc: { en: "Selection of kid-friendly drinks", tr: "Çocuklara uygun içecek seçenekleri", pl: "Wybór napojów dla dzieci" }, price: "£1.25", image: _u("1669050198331-9b8c24f8c269") }
    ]
  },

  /* ===================== MILKSHAKES & SMOOTHIES ===================== */
  {
    id: "shakes",
    fallbackKey: "shakes",
    name:    { en: "Milkshakes & Smoothies", tr: "Milkshake ve Smoothieler", pl: "Koktajle Mleczne i Smoothie" },
    tagline: { en: "Thick, creamy, and made to order · Add cream for +65p",
               tr: "Yoğun, kremalı ve sipariş üzerine · +65p ile krema ekle",
               pl: "Gęste, kremowe i robione na zamówienie · Dodaj śmietanę za +65p" },
    items: [
      { name: { en: "Mango & Passion Fruit Smoothie", tr: "Mango ve Çarkıfelek Smoothie", pl: "Smoothie Mango i Marakuja" },
        desc: { en: "Tropical and refreshing", tr: "Tropikal ve ferahlatıcı", pl: "Tropikalne i orzeźwiające" },
        price: "£4.50", image: _p("6493405") },
      { name: { en: "Strawberry Smoothie", tr: "Çilek Smoothie", pl: "Smoothie Truskawkowe" },
        desc: { en: "Pure strawberry blended fresh", tr: "Saf çilek, taze blendırlanmış", pl: "Czyste truskawki świeżo blendowane" },
        price: "£4.50", image: _p("13273194") },
      { name: { en: "Chocolate Milkshake", tr: "Çikolatalı Milkshake", pl: "Koktajl Czekoladowy" },
        desc: { en: "Rich chocolate milkshake", tr: "Yoğun çikolatalı milkshake", pl: "Bogaty koktajl czekoladowy" },
        price: "£4.50", image: _u("1572490122747-3968b75cc699") },
      { name: { en: "Strawberry Milkshake", tr: "Çilekli Milkshake", pl: "Koktajl Truskawkowy" },
        desc: { en: "Sweet strawberry milkshake", tr: "Tatlı çilek milkshake", pl: "Słodki koktajl truskawkowy" },
        price: "£4.50", image: _u("1648178628415-b410fc1d58bc") },
      { name: { en: "Vanilla Milkshake", tr: "Vanilyalı Milkshake", pl: "Koktajl Waniliowy" },
        desc: { en: "Classic vanilla bean milkshake", tr: "Klasik vanilya milkshake", pl: "Klasyczny koktajl waniliowy" },
        price: "£4.50", image: _u("1553787499-6f9133860278") }
    ]
  },

  /* ===================== SIDES ===================== */
  {
    id: "sides",
    fallbackKey: "sides",
    name:    { en: "Sides", tr: "Yan Lezzetler", pl: "Dodatki" },
    tagline: { en: "Perfect partners for any plate",
               tr: "Her tabağa mükemmel eşlikçiler",
               pl: "Idealni partnerzy do każdego dania" },
    items: [
      { name: { en: "Chips", tr: "Patates Kızartması", pl: "Frytki" }, desc: { en: "Golden, crispy chips", tr: "Altın renkli, çıtır patates", pl: "Złote, chrupiące frytki" }, price: "£3.95", image: _u("1573080496219-bb080dd4f877") },
      { name: { en: "Cheesy Chips", tr: "Peynirli Patates", pl: "Frytki z Serem" }, desc: { en: "Chips loaded with melted cheese", tr: "Erimiş peynirle dolu patates", pl: "Frytki z roztopionym serem" }, price: "£5.95", image: _u("1639744210631-209fce3e256c") },
      { name: { en: "Cheesy Chips with Beans", tr: "Peynirli Fasulyeli Patates", pl: "Frytki z Serem i Fasolą" }, desc: { en: "Chips, melted cheese and baked beans", tr: "Patates, erimiş peynir ve fırın fasulyesi", pl: "Frytki, roztopiony ser i fasola" }, price: "£8.00", image: _u("1658822165077-ee11f02507fe") },
      { name: { en: "Mozzarella Sticks (6pcs)", tr: "Mozzarella Çubuk (6 adet)", pl: "Paluszki Mozzarella (6 szt.)" }, desc: { en: "Crispy breaded mozzarella", tr: "Çıtır galetalı mozzarella", pl: "Chrupiące paluszki mozzarella" }, price: "£5.75", image: _p("9650081") },
      { name: { en: "Onion Rings (10pcs)", tr: "Soğan Halkası (10 adet)", pl: "Krążki Cebulowe (10 szt.)" }, desc: { en: "Crispy battered onion rings", tr: "Çıtır kaplamalı soğan halkaları", pl: "Chrupiące krążki cebulowe" }, price: "£5.00", image: _u("1630825533949-74f62f54553a") },
      { name: { en: "Jalapeño Bites (6pcs)", tr: "Jalapeño Bites (6 adet)", pl: "Jalapeño Bites (6 szt.)" }, desc: { en: "Crispy cheese-filled jalapeños", tr: "Çıtır peynir dolgulu jalapeño", pl: "Chrupiące jalapeño z serem" }, price: "£5.95", image: _p("4096902") },
      { name: { en: "Chicken Nuggets (8pcs)", tr: "Tavuk Nugget (8 adet)", pl: "Nuggetsy z Kurczaka (8 szt.)" }, desc: { en: "Golden chicken nuggets", tr: "Altın renkli tavuk nuggetları", pl: "Złociste nuggetsy z kurczaka" }, price: "£5.95", image: "https://upload.wikimedia.org/wikipedia/commons/1/12/Impossible_chicken_nuggets_3.jpg" },
      { name: { en: "Hummus with Carrot & Cucumber Sticks", tr: "Havuç ve Salatalık Çubuklu Humus", pl: "Hummus z Marchewką i Ogórkiem" }, desc: { en: "Creamy chickpea hummus with crudités", tr: "Krema gibi nohut humusu, sebze çubukları ile", pl: "Kremowy hummus z surowymi warzywami" }, price: "£4.95", image: _p("5852261") },
      { name: { en: "Sujuk", tr: "Sucuk", pl: "Sucuk" }, desc: { en: "Turkish sausage with garlic and herbs", tr: "Sarımsaklı ve baharatlı Türk sucuğu", pl: "Turecka kiełbasa z czosnkiem i ziołami" }, price: "£5.95", image: "https://upload.wikimedia.org/wikipedia/commons/9/97/Fried_sucuk.jpg" },
      { name: { en: "Filo Pastry", tr: "Sigara Böreği", pl: "Filo Pastry" }, desc: { en: "Feta cheese and parsley wrapped in filo pastry", tr: "Yufka içinde beyaz peynir ve maydanoz", pl: "Feta i pietruszka zawinięte w ciasto filo" }, price: "£5.95", image: _u("1601050690597-df0568f70950") },
      { name: { en: "Halloumi (Grilled)", tr: "Izgara Hellim", pl: "Grillowane Halloumi" }, desc: { en: "Slices of grilled halloumi cheese", tr: "Izgara hellim peyniri dilimleri", pl: "Plastry grillowanego halloumi" }, price: "£5.75", image: _p("8751408") },
      { name: { en: "Popcorn Chicken (15pcs)", tr: "Popcorn Tavuk (15 adet)", pl: "Popcorn Chicken (15 szt.)" }, desc: { en: "Bite-sized fried chicken", tr: "Lokmalık kızarmış tavuk", pl: "Małe kawałki smażonego kurczaka" }, price: "£6.00", image: _u("1615435312366-2e4ae52255e9") }
    ]
  },

  /* ===================== KIDS MEAL ===================== */
  {
    id: "kids",
    fallbackKey: "kids",
    name:    { en: "Kids Meal", tr: "Çocuk Menüsü", pl: "Menu Dla Dzieci" },
    tagline: { en: "All £7.50 · Comes with a kids drink",
               tr: "Hepsi £7.50 · Çocuk içeceği dahil",
               pl: "Wszystkie £7.50 · Z napojem dla dzieci" },
    items: [
      { name: { en: "Chicken Nuggets (4pcs) and Chips", tr: "Tavuk Nugget (4 adet) ve Patates", pl: "Nuggetsy (4 szt.) z Frytkami" }, desc: { en: "A kids' favourite", tr: "Çocukların favorisi", pl: "Ulubione dziecka" }, price: "£7.50", image: _u("1627662168223-7df99068099a") },
      { name: { en: "Chicken Strips (3pcs) and Chips", tr: "Tavuk Strip (3 adet) ve Patates", pl: "Paski Kurczaka (3 szt.) z Frytkami" }, desc: { en: "Crispy chicken strips with chips", tr: "Çıtır tavuk şeritleri, patates ile", pl: "Chrupiące paski z kurczaka z frytkami" }, price: "£7.50", image: _u("1619019187211-adf2f6119afd") },
      { name: { en: "Scampi (5pcs) and Chips", tr: "Scampi (5 adet) ve Patates", pl: "Scampi (5 szt.) z Frytkami" }, desc: { en: "Breaded scampi with chips", tr: "Galetalı scampi ve patates", pl: "Scampi w panierce z frytkami" }, price: "£7.50", image: "https://upload.wikimedia.org/wikipedia/commons/9/91/Scampi_and_chips_with_salad_in_Black_Friar%2C_Blackfriars%2C_London_%285581176019%29.jpg" },
      { name: { en: "Popcorn Chicken (7pcs) and Chips", tr: "Popcorn Tavuk (7 adet) ve Patates", pl: "Popcorn Chicken (7 szt.) z Frytkami" }, desc: { en: "Bite-sized chicken pieces with chips", tr: "Lokmalık tavuk parçaları ve patates", pl: "Małe kawałki kurczaka z frytkami" }, price: "£7.50", image: _u("1652111866933-bfe06583bf89") },
      { name: { en: "Ham & Cheese Toastie with Chicken Nuggets and Chips", tr: "Jambonlu Peynirli Tost, Nugget ve Patates", pl: "Toast z Szynką i Serem z Nuggetsami i Frytkami" }, desc: { en: "Toastie, nuggets and chips combo", tr: "Tost, nugget ve patates kombinasyonu", pl: "Tost, nuggetsy i frytki" }, price: "£7.50", image: _u("1710106878803-b85a4550c1d8") },
      { name: { en: "Sausage, Egg and Beans or Peas", tr: "Sosis, Yumurta ve Fasulye veya Bezelye", pl: "Kiełbaska, Jajko i Fasola lub Groszek" }, desc: { en: "Mini British classic", tr: "Mini İngiliz klasiği", pl: "Mini brytyjski klasyk" }, price: "£7.50", image: _u("1588503823575-2744851a4b56") },
      { name: { en: "Bacon, Egg and Beans or Peas", tr: "Bacon, Yumurta ve Fasulye veya Bezelye", pl: "Bekon, Jajko i Fasola lub Groszek" }, desc: { en: "Bacon, egg with sides", tr: "Bacon, yumurta ve garnitür", pl: "Bekon, jajko z dodatkami" }, price: "£7.50", image: "https://upload.wikimedia.org/wikipedia/commons/1/11/Bacon_egg_sausage_beans_at_Starmugs_Cafe_on_Lordship_Lane_Tottenham_London_England.jpg" },
      { name: { en: "Sausage, Chips and Beans or Peas", tr: "Sosis, Patates ve Fasulye veya Bezelye", pl: "Kiełbaska, Frytki i Fasola lub Groszek" }, desc: { en: "Simple and tasty", tr: "Sade ve lezzetli", pl: "Proste i smaczne" }, price: "£7.50", image: "https://upload.wikimedia.org/wikipedia/commons/5/52/Exmouth_Arms%2C_Somers_Town%2C_London_%284092315906%29.jpg" }
    ]
  },

  /* ===================== DESSERTS ===================== */
  {
    id: "desserts",
    fallbackKey: "desserts",
    name:    { en: "Desserts", tr: "Tatlılar", pl: "Desery" },
    tagline: { en: "Sweet endings to every meal",
               tr: "Her yemek için tatlı bir son",
               pl: "Słodkie zakończenie każdego posiłku" },
    items: [
      { name: { en: "Fruit Scone with Jam & Butter", tr: "Meyveli Scone, Reçel ve Tereyağı", pl: "Owocowy Scone z Dżemem i Masłem" }, desc: { en: "Traditional British fruit scone", tr: "Geleneksel İngiliz meyveli scone", pl: "Tradycyjny brytyjski scone" }, price: "£3.25", image: _u("1763390896467-1ca4a95c6261") },
      { name: { en: "Cheese Scone with Butter", tr: "Peynirli Scone, Tereyağı ile", pl: "Serowy Scone z Masłem" }, desc: { en: "Savoury cheese scone, warm and buttery", tr: "Tuzlu peynirli scone, sıcak ve tereyağlı", pl: "Wytrawny serowy scone z masłem" }, price: "£3.25", image: _u("1698944933706-8b6f1330f47e") },
      { name: { en: "Tea Cake", tr: "Tea Cake", pl: "Tea Cake" }, desc: { en: "Toasted tea cake with butter", tr: "Tereyağlı kızarmış tea cake", pl: "Tostowany tea cake z masłem" }, price: "£3.00", image: _p("34634294") },
      { name: { en: "Cream Tea", tr: "Cream Tea", pl: "Cream Tea" }, desc: { en: "Pot of tea with fruit scone, jam and clotted cream", tr: "Demlik çay, meyveli scone, reçel ve clotted cream", pl: "Imbryczek herbaty z owocowym scone, dżemem i bitą śmietaną" }, price: "£6.95", image: _u("1705775552986-a98435a979fa") },
      { name: { en: "Baklava", tr: "Baklava", pl: "Baklawa" }, desc: { en: "Layers of filo, pistachio and syrup — Turkish classic", tr: "Yufka, fıstık ve şerbet katmanları — Türk klasiği", pl: "Warstwy ciasta filo, pistacji i syropu — turecki klasyk" }, price: "£5.75", image: _u("1598110750624-207050c4f28c") },
      { name: { en: "Ice Cream Sundae", tr: "Dondurma Sundae", pl: "Lody Sundae" }, desc: { en: "3 scoops topped with whipped cream and drizzled sauce", tr: "3 top dondurma, krema ve sos ile", pl: "3 gałki z bitą śmietaną i sosem" }, price: "£5.50", image: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Strawberry_Ice_Cream_Sundae_%2826853326174%29.jpg" },
      { name: { en: "Ice Cream", tr: "Dondurma", pl: "Lody" }, desc: { en: "Chocolate, vanilla or strawberry", tr: "Çikolata, vanilya veya çilek", pl: "Czekoladowe, waniliowe lub truskawkowe" }, price: "£2.00", image: _u("1646318754907-dc7c0d236a97") },
      { name: { en: "Ice Cream with Chocolate Flake", tr: "Çikolata Soslu Dondurma", pl: "Lody z Czekoladą" }, desc: { en: "Ice cream with a Cadbury Flake", tr: "Cadbury Flake ile dondurma", pl: "Lody z Cadbury Flake" }, price: "£2.85", image: _u("1560008581-09826d1de69e") },
      { name: { en: "Ice Cream in Cone", tr: "Külahta Dondurma", pl: "Lody w Wafelku" }, desc: { en: "Classic ice cream cone", tr: "Klasik külahta dondurma", pl: "Klasyczne lody w wafelku" }, price: "£2.00", image: _u("1745914412106-dbdcf0a41377") },
      { name: { en: "Add Syrups (Caramel, Hazelnut, Vanilla)", tr: "Şurup Ekle (Karamel, Fındık, Vanilya)", pl: "Dodaj Syrop (Karmel, Orzech, Wanilia)" }, desc: { en: "Add to any ice cream or hot drink", tr: "Herhangi bir dondurma veya sıcak içeceğe ekle", pl: "Dodaj do lodów lub gorącego napoju" }, price: "+85p", image: _u("1710683994911-c59ddf25c5c0") },
      { name: { en: "Add Marshmallow & Cream", tr: "Marshmallow ve Krema Ekle", pl: "Dodaj Piankę i Śmietanę" }, desc: { en: "Top your hot drink", tr: "Sıcak içeceğinizin üstüne", pl: "Na wierzch gorącego napoju" }, price: "+65p", image: "https://upload.wikimedia.org/wikipedia/commons/5/5b/Crazy_hot_chocolate_-_Red_Fish_Art_%26_Coffee_2024-04-23.jpg" },
      { name: { en: "Tiramisu", tr: "Tiramisu", pl: "Tiramisu" }, desc: { en: "Classic Italian coffee dessert", tr: "Klasik İtalyan kahveli tatlısı", pl: "Klasyczny włoski deser kawowy" }, price: "£5.50", image: _u("1571877227200-a0d98ea607e9") }
    ]
  }

];
