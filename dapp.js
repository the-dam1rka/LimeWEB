const SUPABASE_URL = "https://cexmplciidrwrnnpalrj.supabase.co";
const SUPABASE_KEY = "sb_publishable__eDB6Fgynff6VUMgYzkteg_WN7OO7PY";

const GIFT_CLOSED_IMG = "giftcl.png";
const GIFT_OPEN_IMG = "giftop.png";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    global: {headers: {apikey: SUPABASE_KEY}}
});

const SNOW_VARIANTS = {18: 3, 19: 2, 25: 1, 28: 2, 31: 1};
const SNOWY_DAYS = new Set([18, 19, 25, 28, 31]);

const TABLE_DAY = 25;
const TABLE_RAW_DATA = {
    children: [
        {name: "Дамир", age: 17, hobby: "коллекционер"},
        {name: "Макс", age: 11, hobby: "хоббихорсинг"},
        {name: "Дарик", age: 4, hobby: "игра на нервах"},
        {name: "Искандер", age: 16, hobby: "ковыряться в носу"},
        {name: "Егор", age: 17, hobby: "походы в Burger King"},
        {name: "Женя", age: 10, hobby: "плавание"},
        {name: "Андрей", age: 17, hobby: "история"},
        {name: "Лев", age: 79, hobby: "прапорщик"},
        {name: "Ярослав Крючков", age: 14, hobby: "хоббихорсинг"},
        {name: "Айдар", age: 14, hobby: "программирование"},
        {name: "Миша", age: 12, hobby: "йога"},
        {name: "Валера", age: 17, hobby: "бег"},
        {name: "Олег", age: 14, hobby: "хоббихорсинг"},
        {name: "Полина", age: 12, hobby: "музыка"}
    ],
    deeds: [
        {child: "Егор", type: "good", deed: "мытьё посуды"},
        {child: "Дарик", type: "bad", deed: "разлитая краска"},
        {child: "Женя", type: "bad", deed: "сломанный стул"},
        {child: "Олег", type: "good", deed: "мытьё пола"},
        {child: "Айдар", type: "bad", deed: "порванная тетрадь"},
        {child: "Миша", type: "good", deed: "чтение книги"},
        {child: "Олег", type: "bad", deed: "прогул школы"},
        {child: "Миша", type: "bad", deed: "обиженный кот"},
        {child: "Миша", type: "bad", deed: "толчок одноклассника"},
        {child: "Миша", type: "bad", deed: "порванная тетрадь"},
        {child: "Айдар", type: "good", deed: "рисование открытки"},
        {child: "Дарик", type: "good", deed: "мытьё пола"},
        {child: "Миша", type: "good", deed: "помощь младшему"},
        {child: "Валера", type: "bad", deed: "порванная тетрадь"},
        {child: "Дамир", type: "good", deed: "сдача проекта"},
        {child: "Полина", type: "bad", deed: "разлитая краска"},
        {child: "Валера", type: "good", deed: "кормление собаки"},
        {child: "Олег", type: "bad", deed: "опоздание на урок"},
        {child: "Айдар", type: "bad", deed: "сломанный стул"},
        {child: "Миша", type: "good", deed: "мытьё пола"},
        {child: "Валера", type: "bad", deed: "невынесенный мусор"},
        {child: "Ярослав Крючков", type: "good", deed: "мытьё посуды"},
        {child: "Миша", type: "bad", deed: "обман родителей"},
        {child: "Дамир", type: "good", deed: "мытьё посуды"},
        {child: "Егор", type: "good", deed: "сдача проекта"},
        {child: "Дамир", type: "bad", deed: "разлитая краска"},
        {child: "Дарик", type: "bad", deed: "опоздание на урок"},
        {child: "Полина", type: "bad", deed: "порванная тетрадь"},
        {child: "Егор", type: "good", deed: "полив цветов"},
        {child: "Лев", type: "good", deed: "уступка места в транспорте"},
        {child: "Айдар", type: "bad", deed: "обман родителей"},
        {child: "Макс", type: "bad", deed: "грубость учителю"},
        {child: "Искандер", type: "bad", deed: "списанная контрольная"},
        {child: "Женя", type: "bad", deed: "толчок одноклассника"},
        {child: "Миша", type: "bad", deed: "опоздание на урок"},
        {child: "Дарик", type: "bad", deed: "прогул школы"},
        {child: "Дамир", type: "good", deed: "уборка комнаты"},
        {child: "Андрей", type: "bad", deed: "разлитая краска"},
        {child: "Дамир", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Лев", type: "good", deed: "помощь младшему"},
        {child: "Олег", type: "good", deed: "чтение книги"},
        {child: "Искандер", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Миша", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Искандер", type: "bad", deed: "забытая уборка класса"},
        {child: "Егор", type: "bad", deed: "списанная контрольная"},
        {child: "Макс", type: "bad", deed: "подстава друга"},
        {child: "Женя", type: "bad", deed: "порванная тетрадь"},
        {child: "Макс", type: "bad", deed: "обиженный кот"},
        {child: "Олег", type: "good", deed: "уборка комнаты"},
        {child: "Макс", type: "bad", deed: "разбитая ваза"},
        {child: "Женя", type: "bad", deed: "прогул школы"},
        {child: "Лев", type: "bad", deed: "обиженный кот"},
        {child: "Ярослав Крючков", type: "bad", deed: "списанная контрольная"},
        {child: "Макс", type: "bad", deed: "прогул школы"},
        {child: "Егор", type: "good", deed: "чтение книги"},
        {child: "Айдар", type: "bad", deed: "прогул школы"},
        {child: "Ярослав Крючков", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Дамир", type: "bad", deed: "опоздание на урок"},
        {child: "Олег", type: "bad", deed: "подстава друга"},
        {child: "Андрей", type: "good", deed: "выступление на концерте"},
        {child: "Лев", type: "bad", deed: "списанная контрольная"},
        {child: "Макс", type: "bad", deed: "обман родителей"},
        {child: "Искандер", type: "good", deed: "рисование открытки"},
        {child: "Лев", type: "bad", deed: "подстава друга"},
        {child: "Андрей", type: "good", deed: "уборка комнаты"},
        {child: "Андрей", type: "bad", deed: "грубость учителю"},
        {child: "Дарик", type: "bad", deed: "разбитая ваза"},
        {child: "Олег", type: "good", deed: "помощь младшему"},
        {child: "Валера", type: "bad", deed: "разлитая краска"},
        {child: "Макс", type: "good", deed: "сдача проекта"},
        {child: "Андрей", type: "bad", deed: "забытая уборка класса"},
        {child: "Олег", type: "bad", deed: "списанная контрольная"},
        {child: "Миша", type: "good", deed: "сдача проекта"},
        {child: "Полина", type: "bad", deed: "сломанный стул"},
        {child: "Миша", type: "bad", deed: "разлитая краска"},
        {child: "Миша", type: "bad", deed: "разбитая ваза"},
        {child: "Женя", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Олег", type: "bad", deed: "обиженный кот"},
        {child: "Айдар", type: "bad", deed: "грубость учителю"},
        {child: "Лев", type: "good", deed: "вынос мусора"},
        {child: "Ярослав Крючков", type: "bad", deed: "невынесенный мусор"},
        {child: "Женя", type: "good", deed: "полив цветов"},
        {child: "Айдар", type: "bad", deed: "обиженный кот"},
        {child: "Айдар", type: "bad", deed: "разбитая ваза"},
        {child: "Дарик", type: "good", deed: "сдача проекта"},
        {child: "Искандер", type: "bad", deed: "обиженный кот"},
        {child: "Ярослав Крючков", type: "good", deed: "чтение книги"},
        {child: "Искандер", type: "bad", deed: "опоздание на урок"},
        {child: "Миша", type: "bad", deed: "прогул школы"},
        {child: "Миша", type: "good", deed: "уборка комнаты"},
        {child: "Валера", type: "good", deed: "чтение книги"},
        {child: "Егор", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Лев", type: "bad", deed: "сломанный стул"},
        {child: "Дарик", type: "bad", deed: "списанная контрольная"},
        {child: "Ярослав Крючков", type: "bad", deed: "разлитая вода в зале"},
        {child: "Полина", type: "bad", deed: "опоздание на урок"},
        {child: "Ярослав Крючков", type: "bad", deed: "разбитая ваза"},
        {child: "Дарик", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Андрей", type: "bad", deed: "опоздание на урок"},
        {child: "Ярослав Крючков", type: "bad", deed: "опоздание на урок"},
        {child: "Валера", type: "bad", deed: "опоздание на урок"},
        {child: "Женя", type: "bad", deed: "обман родителей"},
        {child: "Лев", type: "good", deed: "спасение корабля от астероидов"},
        {child: "Искандер", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Айдар", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Олег", type: "bad", deed: "порванная тетрадь"},
        {child: "Егор", type: "bad", deed: "опоздание на урок"},
        {child: "Олег", type: "bad", deed: "разбитая ваза"},
        {child: "Дарик", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Валера", type: "good", deed: "полив цветов"},
        {child: "Лев", type: "bad", deed: "разбитая ваза"},
        {child: "Дарик", type: "bad", deed: "обман родителей"},
        {child: "Дарик", type: "bad", deed: "порванная тетрадь"},
        {child: "Лев", type: "bad", deed: "бросок тортом"},
        {child: "Ярослав Крючков", type: "good", deed: "полив цветов"},
        {child: "Полина", type: "bad", deed: "обман родителей"},
        {child: "Дарик", type: "good", deed: "помощь младшему"},
        {child: "Валера", type: "good", deed: "уборка комнаты"},
        {child: "Ярослав Крючков", type: "bad", deed: "порванная тетрадь"},
        {child: "Егор", type: "good", deed: "помощь с математикой"},
        {child: "Макс", type: "bad", deed: "сломанный стул"},
        {child: "Полина", type: "good", deed: "мытьё пола"},
        {child: "Егор", type: "bad", deed: "разлитая краска"},
        {child: "Макс", type: "good", deed: "помощь младшему"},
        {child: "Андрей", type: "bad", deed: "порванная тетрадь"},
        {child: "Ярослав Крючков", type: "good", deed: "выпечка торта"},
        {child: "Дарик", type: "bad", deed: "толчок одноклассника"},
        {child: "Искандер", type: "bad", deed: "грубость учителю"},
        {child: "Егор", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Женя", type: "good", deed: "кормление собаки"},
        {child: "Женя", type: "bad", deed: "невынесенный мусор"},
        {child: "Олег", type: "bad", deed: "грубость учителю"},
        {child: "Полина", type: "bad", deed: "забытая уборка класса"},
        {child: "Искандер", type: "bad", deed: "сломанный стул"},
        {child: "Олег", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Айдар", type: "good", deed: "чтение книги"},
        {child: "Валера", type: "bad", deed: "сломанный стул"},
        {child: "Искандер", type: "bad", deed: "порванная тетрадь"},
        {child: "Олег", type: "bad", deed: "обман родителей"},
        {child: "Айдар", type: "good", deed: "полив цветов"},
        {child: "Дамир", type: "good", deed: "полив цветов"},
        {child: "Макс", type: "bad", deed: "порванная тетрадь"},
        {child: "Лев", type: "bad", deed: "опоздание на урок"},
        {child: "Полина", type: "good", deed: "чтение книги"},
        {child: "Лев", type: "bad", deed: "прогул школы"},
        {child: "Олег", type: "bad", deed: "невынесенный мусор"},
        {child: "Олег", type: "good", deed: "сдача проекта"},
        {child: "Валера", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Полина", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Айдар", type: "bad", deed: "списанная контрольная"},
        {child: "Полина", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Олег", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Женя", type: "good", deed: "сдача проекта"},
        {child: "Макс", type: "good", deed: "уборка комнаты"},
        {child: "Макс", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Лев", type: "bad", deed: "невыполненное ДЗ"},
        {child: "Олег", type: "bad", deed: "сломанный стул"},
        {child: "Женя", type: "good", deed: "мытьё пола"},
        {child: "Миша", type: "bad", deed: "подстава друга"},
        {child: "Андрей", type: "good", deed: "чтение книги"},
        {child: "Ярослав Крючков", type: "good", deed: "сдача проекта"},
        {child: "Полина", type: "good", deed: "уборка комнаты"},
        {child: "Дамир", type: "bad", deed: "невынесенный мусор"},
        {child: "Макс", type: "bad", deed: "списанная контрольная"},
        {child: "Макс", type: "good", deed: "полив цветов"},
        {child: "Андрей", type: "good", deed: "перевести бабку через дорогу"},
        {child: "Полина", type: "bad", deed: "грубость учителю"}
    ]
};


function buildTableConfig(raw) {
    const counts = {};
    raw.children.forEach(c => counts[c.name] = {good: 0, bad: 0});

    const goodDeeds = [];
    const badDeeds = [];

    raw.deeds.forEach(d => {
        if (!counts[d.child]) counts[d.child] = {good: 0, bad: 0};
        if (d.type === "good") {
            counts[d.child].good++;
            goodDeeds.push(d);
        } else {
            counts[d.child].bad++;
            badDeeds.push(d);
        }
    });

    const children = raw.children.map(c => ({
        ...c,
        good: counts[c.name].good,
        bad: counts[c.name].bad
    }));

    return {children, goodDeeds, badDeeds};
}

const TABLE_CONFIGS = {
    [TABLE_DAY]: buildTableConfig(TABLE_RAW_DATA)
};

let tableSortField = null;
let tableSortAsc = true;


const PAGE_TO_SLUG = {
    "home": "",
    "advent": "limedvent",
    "shop": "shop",
    "info": "info",
    "rules": "rules",
    "lore": "lore",
    "mech-crafts": "mech-crafts",
    "mech-brew": "mech-brew",
    "mech-cmds": "mech-cmds"
};

const SLUG_TO_PAGE = {
    "": "home",
    "hub": "home",
    "limedvent": "advent",
    "advent": "advent",
    "shop": "shop",
    "info": "info",
    "rules": "rules",
    "lore": "lore",
    "mech-crafts": "mech-crafts",
    "mech-brew": "mech-brew",
    "mech-cmds": "mech-cmds"
};


const FIND_ANSWER = "найдено";
const FIND_DAY = 24;

const FIND_CONFIGS = {
    24: {
        image_url: "findy.png",
        items: [
            {name: "рэд", x: 69.4, y: 8.0, w: 2.0, h: 4.3},
            {name: "дуолинго", x: 87.2, y: 3.1, w: 2.0, h: 2.9},
            {name: "гусь за жопу кусь", x: 71.6, y: 41.1, w: 5.1, h: 6.8},
            {name: "Крипер", x: 1.1, y: 66.9, w: 2.0, h: 5.8},
            {name: "Аксолотль", x: 8.4, y: 79.0, w: 2.4, h: 3.5},
            {name: "холоунайт", x: 18.2, y: 66.1, w: 2.0, h: 4.3},
            {name: "эндермэн", x: 16.5, y: 33.1, w: 2.0, h: 5.1},
            {name: "Подсолнух", x: 41.0, y: 67.6, w: 2.2, h: 4.5},
            {name: "акула из икеи", x: 39.9, y: 6.8, w: 5.1, h: 6.1},
            {name: "кошкамыш", x: 46.2, y: 69.6, w: 2.5, h: 5.5},
            {name: "зверинец", x: 47.1, y: 90.2, w: 6.7, h: 9.4},
            {name: "Рос", x: 86.5, y: 76.1, w: 2.3, h: 4.5},
            {name: "котейка", x: 91.9, y: 58.6, w: 2.0, h: 4.5}
        ]
    }
};

const PUZZLE_SIZE = 4;
const PUZZLE_EMPTY = 15;
const PUZZLE_DEFAULT_IMG = "canes.png";
const PUZZLE_ANSWER = "собрано";
const PUZZLE_DAY = 30;

let currentUser = JSON.parse(localStorage.getItem("lc_user") || "null");
if (currentUser && !currentUser.token) {
    localStorage.removeItem("lc_user");
    currentUser = null;
}

let tasksCache = [];
let completedDays = [];
let activeTaskDay = null;
let activeShopItem = null;
let ownedWreath = localStorage.getItem("lime_wreath_owned") === "1";
let ownedCosmetics = new Set(JSON.parse(localStorage.getItem("lime_cosmetics") || "[]"));
let currentGradient = localStorage.getItem("lime_gradient") || "";
let starBadgeEnabled = localStorage.getItem("lime_star") === "1";
let previewTimer = null;

const GRADIENTS = [
    {id: "santa_hat", name: "Палитра «Долька Мандаринки»", css: "nick-grad-santa_hat"},
    {id: "candy_cane", name: "Палитра «Под Омелой»", css: "nick-grad-candy_cane"}
];

const SHOP_ITEMS = [
    {
        id: "wreath",
        name: "Рождественский Ободок",
        price: 15,
        type: "accessory",
        typeLabel: "Украшение аватара",
        badge: "Accessory",
        desc: "Когда-то эти рога пренадлежали самому шустрому оленю из банды Санты Клауса, но теперь они тут и будут скрашивать ваши дни!",
        img: "gg.png"
    },
    {
        id: "santa_hat",
        name: "Палитра «Долька Мандаринки»",
        price: 40,
        type: "ui",
        typeLabel: "Стилизация ника",
        badge: "Style",
        desc: "Только с голоду не перепутайте реальный мандарин и ваш ник!",
        img: "gr1.png"
    },
    {
        id: "candy_cane",
        name: "Палитра «Под Омелой»",
        price: 40,
        type: "ui",
        typeLabel: "Стилизация ника",
        badge: "Style",
        desc: "А если вы окажетесь вдвоем?",
        img: "gr2.png"
    },
    {
        id: "merch_blob",
        name: "Новогодняя открытка «Санта-Гаст»",
        price: 150,
        type: "merch",
        typeLabel: "Мерч",
        badge: "МЕРЧ",
        desc: "Реальная открытка, которую можно потрогать в руках. Подробности после покупки",
        img: "fsf.png"
    },
    {
        id: "star",
        name: "Бэйдж «Звезда»",
        price: 75,
        type: "ui",
        typeLabel: "Бэйджик",
        badge: "Style",
        desc: "Жёлтая звёздочка перед вашим ником будет освещать вам путь!",
        img: "star12.png"
    },
    {
        id: "tree2",
        name: "Откроется позже",
        price: 999,
        type: "merch",
        typeLabel: "???",
        badge: "Скоро",
        desc: "Неизвестно..",
        img: "vop.png",
        soon: true
    }
];

const SEASONS_DATA = {
    1: {
        title: "ЛаймКрафт: Начало истории",
        dates: "16.11.2022 - 20.07.2023",
        version: "1.18.2 - 1.19.2",
        desc: "(не) Самый первый сервер. Огромные постройки, эксперименты, новые знакомства и зарождение традиций сервера.",
        saveUrl: "https://mega.nz/file/8rdjTTYb#Hlq9KNtpVmAz33XIMAWNFrSLZcLoB_G84GMruFJjDPk",
        photosUrl: "https://vk.ru/album-214513735_294406657"
    },
    2: {
        title: "ЛаймКрафт 2: Вишневый сад",
        dates: "28.08.2023 - 05.02.2024",
        version: "1.20",
        desc: "Масштабные проекты на спавне, первые крупные ивенты и сюжетные ветки.",
        saveUrl: "https://mega.nz/file/pzk2FIzJ#HoC0zQff6ddF_e4UQQnZLdl09z3XPchrv3ivl9rNuig",
        photosUrl: "https://vk.ru/album-214513735_295609252"
    },
    3: {
        title: "ЛаймКрафт 3: Пески Времени",
        dates: "15.06.2024 - ???",
        version: "1.20.1 - 1.21.1",
        desc: "Кажется на 3 сезоне нас ожидает что-то старое? Что-то, что таит в себе загадку и некую надежду на то что всё обойдется?..\n",
        saveUrl: "Готовится",
        photosUrl: "https://vk.ru/album-214513735_303126852"
    },
    4: {
        title: "ЛаймКрафт: Скайблок",
        dates: "ПРЯМ ЩАС ИДЁТ",
        version: "1.21.6",
        desc: "Чтоооо??? Скайблок???",
        saveUrl: "",
        photosUrl: "https://vk.ru/album-214513735_310533548"
    }
};

function initApp() {
    updateUserUI();
    updateEmailHint();
    selectSeason(1, document.querySelector(".season-tab"));
    renderShopGrid();
    initCraftImages();

    const hashSlug = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const initialPage = SLUG_TO_PAGE[hashSlug] || localStorage.getItem("lc_page") || "home";
    showPage(initialPage, false);

    if (localStorage.getItem("lc_album_open") === "true") toggleAlbum(true);

    document.querySelectorAll('.photo-card img').forEach(img => {
        img.loading = 'lazy';
        img.decoding = 'async';
    });

    if (currentUser) {
        updateWreathUI();
        updateStarUI();
        renderGradList();
        applyNickGradient();
        applyStarBadge();
        loadCosmeticsOwnership();
    } else {
        ownedWreath = false;
        ownedCosmetics = new Set();
        localStorage.removeItem("lime_wreath_owned");
        localStorage.removeItem("lime_cosmetics");
        updateWreathUI();
        updateStarUI();
        renderGradList();
        applyWreath(false);
        applyNickGradient();
    }

    replaceSnowflakes();
    loadAdventData();
}

document.addEventListener("click", () => {
    const menu = document.getElementById("avatar-menu");
    if (menu) menu.classList.remove("open");
});

window.addEventListener('hashchange', () => {
    const hashSlug = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const pageId = SLUG_TO_PAGE[hashSlug] || 'home';
    showPage(pageId, false);
});

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}

function toggleAlbum(open) {
    document.getElementById("album-closed").style.display = open ? "none" : "block";
    document.getElementById("album-opened").classList.toggle("active", open);
    localStorage.setItem("lc_album_open", open ? "true" : "false");
}

function openLightbox(cardEl) {
    const img = cardEl.querySelector("img");
    const cap = cardEl.querySelector(".photo-caption");
    document.getElementById("lightbox-img").src = img.src;
    document.getElementById("lightbox-cap").innerText = cap ? cap.innerText : "";
    openModal("lightbox-modal");
}

function toggleDrawer() {
    document.getElementById("drawer").classList.toggle("open");
    document.getElementById("drawer-overlay").classList.toggle("open");
}

function toggleMech() {
    document.getElementById("mech-sub").classList.toggle("open");
}

function showPage(pageId, updateHash = true) {
    let target = document.getElementById("page-" + pageId);
    if (!target) {
        pageId = "home";
        target = document.getElementById("page-home");
    }
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    target.classList.add("active");
    document.getElementById("top-cover").style.display = (pageId === "home") ? "block" : "none";
    if (document.getElementById("drawer").classList.contains("open")) toggleDrawer();
    localStorage.setItem("lc_page", pageId);
    if (pageId === "shop") updateShopBalanceUI();
    if (pageId === "mech-crafts") initCraftImages();

    if (updateHash) {
        const slug = PAGE_TO_SLUG[pageId] ?? "";
        const targetHash = slug ? `#${slug}` : "";
        if (window.location.hash !== targetHash) {
            if (targetHash) {
                window.location.hash = targetHash;
            } else {
                history.pushState(null, '', window.location.pathname + window.location.search);
            }
        }
    }

    window.scrollTo(0, 0);
}

function openModal(id) {
    document.getElementById(id).classList.add("open");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
    if (id === "task-modal" && typeof stopPuzzleTimer === "function") {
        stopPuzzleTimer();
    }
}

function selectSeason(num, btn) {
    document.querySelectorAll(".season-tabs .season-tab").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    const s = SEASONS_DATA[num];
    document.getElementById("season-content").innerHTML = `
        <h2>${s.title}</h2>
        <p style="margin:14px 0; color:var(--text-muted);">${s.desc}</p>
        <h3 style="margin-top:22px;">Архив</h3>
        <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:12px;">
          ${s.saveUrl ? `<a href="${s.saveUrl}" target="_blank" class="btn">💾 Скачать сейв карты</a>` : `<span style="color:var(--text-muted);font-size:14px;">Сезон ещё идёт!</span>`}
          ${s.photosUrl ? `<a href="${s.photosUrl}" target="_blank" class="btn btn-secondary">📸 Фотоальбом</a>` : ``}
        </div>`;
    document.getElementById("season-infobox").innerHTML = `
        <h4>Сезон #${num}</h4>
        <div class="infobox-row"><span>Период</span><strong>${s.dates}</strong></div>
        <div class="infobox-row"><span>Версия</span><strong>${s.version}</strong></div>
        <div class="infobox-row"><span>Статус</span><strong>${num === 4 ? 'Идёт сейчас' : 'Завершён'}</strong></div>`;
}

function initCraftImages() {
    document.querySelectorAll('.craft-img-wrap img').forEach(img => {
        const check = () => {
            if (img.naturalWidth > 0 && img.naturalWidth <= 64 && img.naturalHeight <= 64) {
                img.classList.add('craft-pixel');
            }
        };
        if (img.complete) check();
        else img.addEventListener('load', check);
    });
}

function setAvatarSafe(id, url) {
    const img = document.getElementById(id);
    if (!img) return;
    img.onerror = () => {
        img.onerror = null;
        img.src = "ccat2.png";
    };
    img.src = url;
}

function previewHead(nick) {
    clearTimeout(previewTimer);
    const clean = nick.trim();
    if (clean.length < 3) {
        setAvatarSafe("login-preview-avatar", "ccat2.png");
        return;
    }
    previewTimer = setTimeout(() => {
        setAvatarSafe("login-preview-avatar", `https://mc-heads.net/avatar/${encodeURIComponent(clean)}/64`);
    }, 450);
}

function getAvatarUrl(user, bustCache = false) {
    if (!user) return "ccat2.png";
    if (user.avatar_url) return user.avatar_url;
    const base = `https://mc-heads.net/avatar/${encodeURIComponent(user.nickname)}/64`;
    return bustCache ? `${base}?t=${Date.now()}` : base;
}

function formatNick(nick) {
    if (!nick) return "";
    const star = (starBadgeEnabled && ownedCosmetics.has("star")) ? "⭐ " : "";
    return star + nick;
}

function updateUserUI() {
    const av = getAvatarUrl(currentUser);
    setAvatarSafe("header-avatar", av);
    setAvatarSafe("side-avatar", av);
    if (currentUser) {
        const nickFormatted = formatNick(currentUser.nickname);
        document.getElementById("header-nick").innerText = nickFormatted;
        document.getElementById("header-bal").innerText = `Баланс: ${currentUser.balance} ❄️`;
        document.getElementById("side-nick").innerText = nickFormatted;
        document.getElementById("side-bal").innerText = `Баланс: ${currentUser.balance} ❄️`;
    } else {
        document.getElementById("header-nick").innerText = "Войти в профиль";
        document.getElementById("header-bal").innerText = "Нажми для входа";
        document.getElementById("side-nick").innerText = "Гость";
        document.getElementById("side-bal").innerText = "Войди, чтобы копить ❄️";
    }
    applyNickGradient();
    updateShopBalanceUI();
    replaceSnowflakes();
}

function updateEmailHint() {
    const hint = document.getElementById("email-reward-hint");
    if (!hint) return;
    if (currentUser && currentUser.email && String(currentUser.email).trim() !== "") {
        hint.style.display = "none";
    } else {
        hint.style.display = "inline";
    }
}

function handleUserClick() {
    if (!currentUser) {
        openModal("auth-modal");
    } else {
        setAvatarSafe("prof-avatar", getAvatarUrl(currentUser));
        document.getElementById("prof-nick").innerText = formatNick(currentUser.nickname);
        document.getElementById("prof-bal").innerText = currentUser.balance;
        updateWreathUI();
        updateStarUI();
        renderGradList();
        applyNickGradient();
        const emailInput = document.getElementById("profile-email");
        if (emailInput) emailInput.value = currentUser.email || "";
        updateEmailHint();
        switchProfileTab("codes");
        openModal("profile-modal");
        loadCosmeticsOwnership();
    }
}

async function loginUser() {
    const nick = document.getElementById("login-nick").value.trim();
    const pin = document.getElementById("login-pin").value.trim();
    const errEl = document.getElementById("auth-error");
    errEl.innerText = "";
    if (nick.length < 3 || pin.length < 4) {
        errEl.innerText = "Введи ник и пароль";
        return;
    }
    const {data, error} = await sb.rpc("auth_user", {p_nick: nick, p_pin: pin});
    if (error || !data) {
        errEl.innerText = "Ошибка соединения с базой.";
        return;
    }
    if (data.status === "wrong_pin") {
        errEl.innerText = "Неверный пароль для этого ника!";
    } else if (data.status === "error") {
        errEl.innerText = data.msg || "Ошибка входа";
    } else {
        currentUser = {...data.user, token: data.token};
        localStorage.setItem("lc_user", JSON.stringify(currentUser));
        await loadWreathOwnership();
        updateUserUI();
        updateEmailHint();
        closeModal("auth-modal");
        await loadAdventData();
    }
}

function logoutUser() {
    if (currentUser && currentUser.token) {
        sb.rpc("logout_session", {p_token: currentUser.token}).then(() => {
        }, () => {
        });
    }
    currentUser = null;
    localStorage.removeItem("lc_user");
    localStorage.removeItem("lime_wreath_owned");
    localStorage.removeItem("lime_wreath");
    localStorage.removeItem("lime_gradient");
    localStorage.removeItem("lime_star");
    localStorage.removeItem("lime_cosmetics");
    tasksCache = [];
    completedDays = [];
    ownedWreath = false;
    ownedCosmetics = new Set();
    currentGradient = "";
    starBadgeEnabled = false;
    updateWreathUI();
    updateStarUI();
    renderGradList();
    applyWreath(false);
    applyNickGradient();
    updateUserUI();
    updateEmailHint();
    closeModal("profile-modal");
    renderDaysGrid();
    loadAdventData();
}

function handleSkinUpload(event) {
    const inputEl = event.target;
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = async function () {
            const canvas = document.createElement("canvas");
            canvas.width = 64;
            canvas.height = 64;
            const ctx = canvas.getContext("2d");
            ctx.imageSmoothingEnabled = false;
            if (img.width === 64 && (img.height === 64 || img.height === 32)) {
                ctx.drawImage(img, 8, 8, 8, 8, 0, 0, 64, 64);
                ctx.drawImage(img, 40, 8, 8, 8, 0, 0, 64, 64);
            } else {
                ctx.drawImage(img, 0, 0, 64, 64);
            }
            const base64 = canvas.toDataURL("image/png");
            await sb.rpc("update_avatar", {p_token: currentUser.token, p_avatar: base64});
            currentUser.avatar_url = base64;
            localStorage.setItem("lc_user", JSON.stringify(currentUser));
            updateUserUI();
            setAvatarSafe("prof-avatar", base64);
            document.getElementById("skin-status").innerText = "Аватар загружен";
            inputEl.value = "";
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

async function refreshAvatarFromMc() {
    if (!currentUser) return;
    const statusEl = document.getElementById("skin-status");
    statusEl.style.color = "var(--text-muted)";
    statusEl.innerText = "Обновляем...";

    const {data, error} = await sb.rpc("reset_avatar", {p_token: currentUser.token});
    if (error || !data || data.status !== "ok") {
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Не удалось обновить (проверь SQL reset_avatar).";
        return;
    }
    currentUser.avatar_url = null;
    localStorage.setItem("lc_user", JSON.stringify(currentUser));
    const freshUrl = getAvatarUrl(currentUser, true);
    setAvatarSafe("header-avatar", freshUrl);
    setAvatarSafe("side-avatar", freshUrl);
    setAvatarSafe("prof-avatar", freshUrl);
    statusEl.style.color = "var(--lime)";
    statusEl.innerText = "Аватар сброшен";
}

async function loadAdventData() {
    const nick = currentUser ? currentUser.nickname : "";
    const {data, error} = await sb.rpc("get_available_tasks", {p_nick: nick});
    if (error || !data) {
        console.error("get_available_tasks error:", error);
        tasksCache = [];
        completedDays = [];
        renderDaysGrid();
        return;
    }
    tasksCache = data.tasks || [];
    completedDays = data.completed_days || [];
    renderDaysGrid();
}

function renderDaysGrid() {
    const grid = document.getElementById("days-grid");
    if (!grid) return;
    grid.innerHTML = "";

    for (let d = 17; d <= 31; d++) {
        const task = tasksCache.find(t => t.day === d);
        const isDone = completedDays.includes(d);
        const box = document.createElement("div");

        if (task) {
            const maxAttempts = task.max_attempts || 5;
            const attemptsUsed = task.attempts_used || 0;
            const attemptsLeft = Math.max(0, maxAttempts - attemptsUsed);

            if (isDone) {
                box.className = "day-box done";
                box.innerHTML = `
                    <span class="day-num">${d} дек</span>
                    <div class="gift-img-wrap"><img src="${GIFT_OPEN_IMG}" alt="Открытый подарок"/></div>
                    <div class="day-status done-label">✅ Открыто</div>`;
                box.onclick = () => openTaskModal(task, isDone);
            } else if (task.expired) {
                box.className = "day-box locked";
                box.innerHTML = `
                    <span class="day-num">${d} дек</span>
                    <div class="gift-img-wrap"><img src="${GIFT_CLOSED_IMG}" alt="Время вышло"/></div>
                    <div class="day-status locked-label">⏳ Время вышло</div>`;
                box.onclick = () => openTaskModal(task, false);
            } else if (attemptsLeft <= 0) {
                box.className = "day-box locked";
                box.innerHTML = `
                    <span class="day-num">${d} дек</span>
                    <div class="gift-img-wrap"><img src="${GIFT_CLOSED_IMG}" alt="Попытки кончились"/></div>
                    <div class="day-status locked-label">❌ Попытки кончились</div>`;
                box.onclick = () => openTaskModal(task, false);
            } else {
                box.className = "day-box open";
                const attemptsBadge = attemptsUsed > 0
                    ? `<div style="font-size:11px; color:var(--text-muted); margin-top:2px;">Попыток: ${attemptsLeft}/${maxAttempts}</div>`
                    : "";
                box.innerHTML = `
                    <span class="day-num">${d} дек</span>
                    <div class="gift-img-wrap"><img src="${GIFT_CLOSED_IMG}" alt="Закрытый подарок"/></div>
                    <div class="day-status open-label">🎁 +${task.reward} ❄️</div>
                    ${attemptsBadge}`;
                box.onclick = () => openTaskModal(task, isDone);
            }
        } else {
            box.className = "day-box locked";
            box.innerHTML = `
                <span class="day-num">${d} дек</span>
                <div class="gift-img-wrap"><img src="${GIFT_CLOSED_IMG}" alt="Закрытый подарок"/></div>
                <div class="day-status locked-label">🔒 Закрыто</div>`;
        }

        if (SNOWY_DAYS.has(d)) {
            box.classList.add("has-snow");
            box.classList.add(`snow-${SNOW_VARIANTS[d] || 1}`);
        }

        grid.appendChild(box);
    }
    replaceSnowflakes(grid);
}

function isPuzzleTask(task) {
    if (!task) return false;
    return task.day === PUZZLE_DAY || task.file_name === "puzzle" || (task.title || "").toLowerCase().includes("пазл");
}

function openTaskModal(task, isDone) {
    if (!currentUser) {
        openModal("auth-modal");
        return;
    }
    activeTaskDay = task.day;

    const maxAttempts = task.max_attempts || 5;
    const attemptsUsed = task.attempts_used || 0;
    const attemptsLeft = Math.max(0, maxAttempts - attemptsUsed);
    const isExpired = !isDone && !!task.expired;
    const noAttempts = !isDone && !isExpired && attemptsLeft <= 0;
    const puzzleTask = isPuzzleTask(task);
    const findTask = isFindTask(task);
    const tableTask = isTableTask(task);

    document.querySelector("#task-modal .modal").classList.toggle("modal-wide", findTask || tableTask);

    const labelEl = document.getElementById("task-day-label");
    if (isDone) {
        labelEl.innerText = `${task.day} декабря • Выполнено`;
    } else if (isExpired) {
        labelEl.innerText = `${task.day} декабря • Время вышло`;
    } else if (noAttempts) {
        labelEl.innerText = `${task.day} декабря • Попытки закончились`;
    } else {
        labelEl.innerText = `${task.day} декабря • Награда: ${task.reward} ❄️ • Попыток: ${attemptsLeft}/${maxAttempts}`;
    }

    document.getElementById("task-title").innerText = task.title;
    setTaskQuestion(task.question);
    document.getElementById("task-reward").innerText = task.reward;
    document.getElementById("task-feedback").innerText = "";
    document.getElementById("task-answer-input").value = "";

    const imgEl = document.getElementById("task-image");
    const puzzleWrap = document.getElementById("task-puzzle-wrap");
    const findWrap = document.getElementById("task-find-wrap");
    const tableWrap = document.getElementById("task-table-wrap");
    const answerBlock = document.getElementById("task-answer-block");
    const fileEl = document.getElementById("task-file");
    const feedback = document.getElementById("task-feedback");

    if (puzzleTask || findTask || tableTask) {
        imgEl.style.display = "none";
    } else if (task.image_url) {
        imgEl.src = task.image_url;
        imgEl.style.display = "block";
    } else {
        imgEl.style.display = "none";
    }

    if (task.file_url && !puzzleTask && !findTask) {
        fileEl.href = task.file_url;
        fileEl.innerText = "📎 " + (task.file_name || "Скачать файл задания");
        fileEl.style.display = "inline-flex";
    } else {
        fileEl.style.display = "none";
    }

    if (isDone) {
        answerBlock.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        feedback.style.color = "var(--lime)";
        feedback.innerText = "✅ Ты уже решил это задание и получил снежкоины!";
    } else if (isExpired) {
        answerBlock.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        feedback.style.color = "#f87171";
        feedback.innerText = "⏳ Время на выполнение этого задания истекло!";
    } else if (noAttempts) {
        answerBlock.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        feedback.style.color = "#f87171";
        feedback.innerText = "❌ Попытки закончились! Этот день больше недоступен.";
    } else if (puzzleTask) {
        answerBlock.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "block";
        initPuzzleForTask(task);
    } else if (findTask) {
        answerBlock.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "block";
        stopPuzzleTimer();
        initFindForTask(task);
    } else if (tableTask) {
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "block";
        answerBlock.style.display = "block"; // поле для ввода имени!
        stopPuzzleTimer();
        initTableForTask(task);
    } else {
        if (puzzleWrap) puzzleWrap.style.display = "none";
        if (findWrap) findWrap.style.display = "none";
        if (tableWrap) tableWrap.style.display = "none";
        answerBlock.style.display = "block";
        stopPuzzleTimer();
    }

    openModal("task-modal");
    replaceSnowflakes(document.getElementById("task-modal"));
}

async function sendAnswer() {
    const ans = document.getElementById("task-answer-input").value.trim();
    const fb = document.getElementById("task-feedback");
    if (!ans) return;

    const {data, error} = await sb.rpc("submit_answer", {
        p_token: currentUser.token,
        p_day: activeTaskDay,
        p_answer: ans
    });
    if (error || !data) {
        fb.style.color = "#f87171";
        fb.innerText = "Ошибка соединения.";
        return;
    }
    if (data.status === "correct") {
        currentUser.balance = data.balance;
        localStorage.setItem("lc_user", JSON.stringify(currentUser));
        updateUserUI();
        fb.style.color = "var(--lime)";
        fb.innerText = `🎉 Верно! Тебе начислено +${data.reward} ❄️`;
        document.getElementById("task-answer-block").style.display = "none";
        await loadAdventData();
    } else {
        if (typeof data.attempts_left === "number") {
            const cached = tasksCache.find(t => t.day === activeTaskDay);
            if (cached) cached.attempts_used = (cached.max_attempts || 5) - data.attempts_left;
            if (data.attempts_left <= 0) {
                document.getElementById("task-answer-block").style.display = "none";
                document.getElementById("task-day-label").innerText = `${activeTaskDay} декабря • Попытки закончились`;
            } else if (cached) {
                document.getElementById("task-day-label").innerText =
                    `${activeTaskDay} декабря • Награда: ${cached.reward} ❄️ • Попыток: ${data.attempts_left}/${cached.max_attempts || 5}`;
            }
            renderDaysGrid();
        }
        fb.style.color = "#f87171";
        fb.innerText = data.msg || "Неверный ответ!";
        replaceSnowflakes(fb);
    }
}

function switchProfileTab(tab) {
    ["codes", "skin"].forEach(t => {
        document.getElementById("prof-tab-" + t).style.display = (t === tab) ? "block" : "none";
        document.getElementById("tab-btn-" + t).classList.toggle("active", t === tab);
    });
    if (tab === "codes") {
        loadMyCodes();
    } else if (tab === "skin") {
        updateWreathUI();
        updateStarUI();
        renderGradList();
        applyNickGradient();
        updateEmailHint();
        if (currentUser) {
            const emailInput = document.getElementById("profile-email");
            if (emailInput) emailInput.value = currentUser.email || "";
        }
    }
}

function updateShopBalanceUI() {
    const balEl = document.getElementById("shop-balance");
    if (!balEl) return;
    balEl.innerText = currentUser ? currentUser.balance : 0;
}

function renderShopGrid() {
    const grid = document.getElementById("shop-grid");
    if (!grid) return;
    grid.innerHTML = SHOP_ITEMS.map(item => {
        const badgeClass = item.type === "merch" ? "type-merch" : item.type === "ui" ? "type-ui" : "type-accessory";
        return `
            <div class="shop-card" onclick="openShopItem('${item.id}')">
                <div class="shop-card-thumb">
                    <img src="${item.img}" alt="${item.name}" onerror="this.onerror=null;this.src='beb.png';" />
                    <span class="shop-type-badge ${badgeClass}">${item.badge}</span>
                </div>
                <div class="shop-card-meta">
                    <span class="shop-card-name">${item.name}</span>
                    <span class="shop-card-price">${item.price} ❄️</span>
                </div>
            </div>`;
    }).join("");
    updateShopBalanceUI();
    replaceSnowflakes(grid);
}

function openShopItem(id) {
    const item = SHOP_ITEMS.find(i => i.id === id);
    if (!item) return;
    activeShopItem = item;

    const imgEl = document.getElementById("shop-detail-img");
    imgEl.onerror = function () {
        this.onerror = null;
        this.src = "beb.png";
    };
    imgEl.src = item.img;

    document.getElementById("shop-detail-name").innerText = item.name;
    document.getElementById("shop-detail-price").innerText = item.price;
    document.getElementById("shop-detail-type").innerText = `Тип: ${item.typeLabel}`;
    document.getElementById("shop-detail-desc").innerText = item.desc;
    document.getElementById("shop-buy-result").innerHTML = "";

    const buyBtn = document.getElementById("shop-buy-btn");
    if (item.soon) {
        buyBtn.disabled = true;
        buyBtn.style.opacity = "0.5";
        buyBtn.style.cursor = "not-allowed";
        buyBtn.innerText = "Скоро";
    } else {
        buyBtn.disabled = false;
        buyBtn.style.opacity = "";
        buyBtn.style.cursor = "pointer";
        buyBtn.innerText = "Купить";
    }

    replaceSnowflakes(document.getElementById("shop-drawer"));
    document.getElementById("shop-drawer-overlay").classList.add("open");
    document.getElementById("shop-drawer").classList.add("open");
}

function closeShopItem() {
    document.getElementById("shop-drawer-overlay").classList.remove("open");
    document.getElementById("shop-drawer").classList.remove("open");
}

async function buyShopItem() {
    if (!currentUser) {
        closeShopItem();
        openModal("auth-modal");
        return;
    }
    if (!activeShopItem || activeShopItem.soon) return;

    const resEl = document.getElementById("shop-buy-result");
    resEl.innerHTML = "Обработка покупки...";

    const {data, error} = await sb.rpc("buy_item_safe", {
        p_token: currentUser.token,
        p_item_id: activeShopItem.id
    });
    if (error || !data) {
        resEl.innerHTML = `<span style="color:#f87171;">Ошибка соединения с базой.</span>`;
        return;
    }
    if (data.status === "ok") {
        currentUser.balance = data.balance;
        localStorage.setItem("lc_user", JSON.stringify(currentUser));
        updateUserUI();
        updateShopBalanceUI();
        await loadCosmeticsOwnership();
        resEl.innerHTML = `<div style="color:#4ade80;">✅ Куплено! Введи на сервере: <span class="code-badge">/code ${data.code}</span></div>`;
        replaceSnowflakes(resEl);
    } else {
        resEl.innerHTML = `<span style="color:#f87171;">${data.msg || "Недостаточно снежкоинов!"}</span>`;
    }
}

async function loadMyCodes() {
    const listEl = document.getElementById("my-codes-list");
    if (!currentUser) {
        listEl.innerText = "Войди, чтобы увидеть свои награды.";
        return;
    }
    const {data, error} = await sb.rpc("get_my_codes", {p_token: currentUser.token});
    if (error || !data || data.length === 0) {
        listEl.innerText = "У тебя пока нет купленных наград.";
        return;
    }
    listEl.innerHTML = data.map(item => {
        const shopItem = SHOP_ITEMS.find(s => s.id === item.item_id);
        const label = shopItem ? `✨ ${shopItem.name}` : "✨ Награда";
        return `
            <div style="padding:10px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
              <span>${label}</span>
              <span class="code-badge">${item.code}</span>
            </div>`;
    }).join("");
    replaceSnowflakes(listEl);
}

function applyWreath(isEnabled) {
    document.querySelectorAll('.avatar-wreath').forEach(w => {
        w.style.display = isEnabled ? 'block' : 'none';
    });
}

function setWreath(isEnabled) {
    if (!ownedWreath) isEnabled = false;
    localStorage.setItem('lime_wreath', isEnabled ? '1' : '0');
    applyWreath(isEnabled);
}

function toggleAvatarMenu(e) {
    if (e) e.stopPropagation();
    document.getElementById("avatar-menu").classList.toggle("open");
}

function triggerAvatarUpload() {
    document.getElementById("avatar-menu").classList.remove("open");
    document.getElementById("avatar-file-input").click();
}

function doResetAvatar() {
    document.getElementById("avatar-menu").classList.remove("open");
    refreshAvatarFromMc();
}

function toggleAcc(id) {
    document.getElementById(id).classList.toggle("open");
}

function applyNickGradient() {
    const ids = ["header-nick", "side-nick", "prof-nick"];
    const validGrad = currentGradient && ownedCosmetics.has(currentGradient)
        ? GRADIENTS.find(g => g.id === currentGradient) : null;
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        GRADIENTS.forEach(g => el.classList.remove(g.css));
        if (validGrad) el.classList.add(validGrad.css);
    });
}

function applyStarBadge() {
    updateUserUI();
    if (currentUser) {
        const profNick = document.getElementById("prof-nick");
        if (profNick) profNick.innerText = formatNick(currentUser.nickname);
    }
}

function setNickGradient(gradId) {
    if (gradId && !ownedCosmetics.has(gradId)) return;
    currentGradient = (currentGradient === gradId && gradId !== "") ? "" : gradId;
    localStorage.setItem("lime_gradient", currentGradient);
    renderGradList();
    applyNickGradient();
}

function renderGradList() {
    const box = document.getElementById("grad-list");
    if (!box) return;
    let html = `
        <div class="grad-option ${currentGradient === "" ? "active" : ""}" onclick="setNickGradient('')">
            <span>Обычный ник </span>
            <span style="color:var(--text-muted); font-size:12px;">${currentGradient === "" ? "✓ выбрано" : "выбрать"}</span>
        </div>`;
    GRADIENTS.forEach(g => {
        if (ownedCosmetics.has(g.id)) {
            const active = currentGradient === g.id;
            html += `
                <div class="grad-option ${active ? "active" : ""}" onclick="setNickGradient('${g.id}')">
                    <span class="grad-preview ${g.css}">${g.name}</span>
                    <span style="color:${active ? "var(--lime)" : "var(--text-muted)"}; font-size:12px;">${active ? "✓ выбрано" : "надеть"}</span>
                </div>`;
        } else {
            html += `
                <div class="grad-option locked">
                    <span>🔒 ${g.name}</span>
                    <a href="#" onclick="closeModal('profile-modal'); showPage('shop'); return false;" style="color:var(--blue); font-size:12px;">В лавку</a>
                </div>`;
        }
    });
    box.innerHTML = html;
}

function setStarBadge(enabled) {
    if (!ownedCosmetics.has("star")) enabled = false;
    starBadgeEnabled = enabled;
    localStorage.setItem("lime_star", enabled ? "1" : "0");
    updateStarUI();
    applyStarBadge();
}

function updateStarUI() {
    const cb = document.getElementById("toggle-star");
    const label = document.getElementById("star-label");
    if (!cb || !label) return;
    if (ownedCosmetics.has("star")) {
        cb.disabled = false;
        label.innerText = "⭐ Бэйдж «Звезда» перед ником";
        cb.checked = starBadgeEnabled;
    } else {
        cb.disabled = true;
        cb.checked = false;
        label.innerHTML = '🔒 Бэйдж «Звезда» не куплен.';
    }
}

async function loadCosmeticsOwnership() {
    if (!currentUser || !currentUser.token) {
        ownedCosmetics = new Set();
        ownedWreath = false;
        updateWreathUI();
        updateStarUI();
        renderGradList();
        applyNickGradient();
        return;
    }
    const {data, error} = await sb.rpc("get_my_codes", {p_token: currentUser.token});
    if (!error && Array.isArray(data)) {
        ownedCosmetics = new Set(data.map(item => item.item_id));
        localStorage.setItem("lime_cosmetics", JSON.stringify([...ownedCosmetics]));
    }
    ownedWreath = ownedCosmetics.has("wreath");
    localStorage.setItem("lime_wreath_owned", ownedWreath ? "1" : "0");

    if (currentGradient && !ownedCosmetics.has(currentGradient)) {
        currentGradient = "";
        localStorage.setItem("lime_gradient", "");
    }
    if (starBadgeEnabled && !ownedCosmetics.has("star")) {
        starBadgeEnabled = false;
        localStorage.setItem("lime_star", "0");
    }

    updateWreathUI();
    updateStarUI();
    renderGradList();
    applyNickGradient();
    applyStarBadge();
}

function loadWreathOwnership() {
    return loadCosmeticsOwnership();
}

function updateWreathUI() {
    const checkbox = document.getElementById("toggle-wreath");
    const label = document.getElementById("wreath-label");
    if (!checkbox || !label) return;
    if (ownedWreath) {
        checkbox.disabled = false;
        label.innerText = "🎄 Надеть новогодний ободок на аватарку";
        const saved = localStorage.getItem("lime_wreath");
        const isEnabled = saved === null ? true : saved === "1";
        checkbox.checked = isEnabled;
        applyWreath(isEnabled);
    } else {
        checkbox.disabled = true;
        checkbox.checked = false;
        label.innerHTML = '🔒 Ободок не куплен.';
        applyWreath(false);
    }
}

let isReplacingSnow = false;

function replaceSnowflakes(root = document.body) {
    if (!root || isReplacingSnow) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (!node.nodeValue.includes('❄️')) return NodeFilter.FILTER_REJECT;
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT'].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
            return NodeFilter.FILTER_ACCEPT;
        }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    if (!nodes.length) return;

    isReplacingSnow = true;
    nodes.forEach(node => {
        const parts = node.nodeValue.split('❄️');
        if (parts.length === 1) return;
        const frag = document.createDocumentFragment();
        parts.forEach((part, i) => {
            if (part) frag.appendChild(document.createTextNode(part));
            if (i < parts.length - 1) {
                const img = document.createElement('img');
                img.src = 'snowcoin.png';
                img.alt = '❄️';
                img.className = 'snow-ico';
                frag.appendChild(img);
            }
        });
        node.parentNode.replaceChild(frag, node);
    });
    isReplacingSnow = false;
}

function requirePin() {
    if (!currentUser || !currentUser.token) {
        alert("Сессия устарела: войди в аккаунт заново.");
        closeModal("profile-modal");
        openModal("auth-modal");
        return false;
    }
    return true;
}

async function saveUserEmail() {
    if (!requirePin()) return;
    const email = document.getElementById("profile-email").value.trim();
    const statusEl = document.getElementById("email-status");

    if (!email || !email.includes("@")) {
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Введи корректный email";
        return;
    }
    statusEl.style.color = "var(--text-muted)";
    statusEl.innerText = "Сохраняем...";

    const {data, error} = await sb.rpc("set_user_email", {
        p_token: currentUser.token,
        p_email: email
    });
    if (error || !data || data.status !== "ok") {
        statusEl.style.color = "#f87171";
        statusEl.innerText = (data && data.msg) || "Ошибка сохранения";
        return;
    }

    if (typeof data.balance === "number") {
        currentUser.balance = data.balance;
    }
    currentUser.email = data.email || email;
    localStorage.setItem("lc_user", JSON.stringify(currentUser));
    updateUserUI();
    updateEmailHint();

    statusEl.style.color = "var(--lime)";
    if (data.reward > 0) {
        statusEl.innerText = `Почта сохранена! Начислено +${data.reward} ❄️`;
    } else {
        statusEl.innerText = "Почта сохранена";
    }
    if (typeof replaceSnowflakes === "function") replaceSnowflakes(statusEl);
}

function openResetModal() {
    closeModal("auth-modal");
    document.getElementById("reset-step-1").style.display = "block";
    document.getElementById("reset-step-2").style.display = "none";
    document.getElementById("reset-status").innerText = "";
    document.getElementById("reset-nick").value = "";
    document.getElementById("reset-email").value = "";
    document.getElementById("reset-code").value = "";
    document.getElementById("reset-new-pin").value = "";
    openModal("reset-modal");
}

async function requestResetCode() {
    const nick = document.getElementById("reset-nick").value.trim();
    const email = document.getElementById("reset-email").value.trim();
    const statusEl = document.getElementById("reset-status");
    if (nick.length < 3 || !email.includes("@")) {
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Введи ник и корректную почту";
        return;
    }
    statusEl.style.color = "var(--text-muted)";
    statusEl.innerText = "Отправляем код...";
    try {
        const res = await fetch(`${SUPABASE_URL}/functions/v1/request-password-reset`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${SUPABASE_KEY}`,
                "apikey": SUPABASE_KEY
            },
            body: JSON.stringify({nickname: nick, email})
        });
        if (!res.ok) throw new Error("bad status");
        statusEl.style.color = "var(--lime)";
        statusEl.innerText = "Код отправлен на почту!";
        document.getElementById("reset-step-1").style.display = "none";
        document.getElementById("reset-step-2").style.display = "block";
    } catch (e) {
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Ошибка отправки. Попробуй позже.";
    }
}

async function confirmResetCode() {
    const nick = document.getElementById("reset-nick").value.trim();
    const code = document.getElementById("reset-code").value.trim();
    const newPin = document.getElementById("reset-new-pin").value.trim();
    const statusEl = document.getElementById("reset-status");
    if (code.length !== 6 || newPin.length < 4) {
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Код = 6 цифр, пароль > 4";
        return;
    }
    statusEl.style.color = "var(--text-muted)";
    statusEl.innerText = "Проверяем...";
    const {data, error} = await sb.rpc("confirm_email_reset", {
        p_nick: nick,
        p_code: code,
        p_new_pin: newPin
    });
    if (error || !data || data.status !== "ok") {
        statusEl.style.color = "#f87171";
        statusEl.innerText = (data && data.msg) || "Не удалось сменить пароль";
        return;
    }
    statusEl.style.color = "var(--lime)";
    statusEl.innerText = "Пароль обновлён!";
    setTimeout(() => {
        closeModal("reset-modal");
        openModal("auth-modal");
    }, 1200);
}

/* ===== Пятнашка ===== */
let puzzleBoard = [];
let puzzleImageUrl = PUZZLE_DEFAULT_IMG;
let puzzleMoves = 0;
let puzzleSeconds = 0;
let puzzleTimer = null;
let puzzleStarted = false;
let puzzleSubmitting = false;

function initPuzzleForTask(task) {
    puzzleImageUrl = task.image_url || PUZZLE_DEFAULT_IMG;
    puzzleMoves = 0;
    puzzleSeconds = 0;
    puzzleStarted = false;
    puzzleSubmitting = false;

    const fb = document.getElementById("puzzle-feedback");
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }

    updatePuzzleStats();
    stopPuzzleTimer();

    puzzleBoard = Array.from({length: 16}, (_, i) => i);

    let lastEmpty = -1;
    for (let i = 0; i < 200; i++) {
        const emptyPos = puzzleBoard.indexOf(PUZZLE_EMPTY);
        const neighbors = getPuzzleNeighbors(emptyPos).filter(p => p !== lastEmpty);
        const nextPos = neighbors[Math.floor(Math.random() * neighbors.length)];
        puzzleBoard[emptyPos] = puzzleBoard[nextPos];
        puzzleBoard[nextPos] = PUZZLE_EMPTY;
        lastEmpty = emptyPos;
    }

    if (isPuzzleSolved()) {
        initPuzzleForTask(task);
        return;
    }

    renderPuzzle();
}

function getPuzzleNeighbors(pos) {
    const r = Math.floor(pos / PUZZLE_SIZE);
    const c = pos % PUZZLE_SIZE;
    const res = [];
    if (r > 0) res.push(pos - PUZZLE_SIZE);
    if (r < PUZZLE_SIZE - 1) res.push(pos + PUZZLE_SIZE);
    if (c > 0) res.push(pos - 1);
    if (c < PUZZLE_SIZE - 1) res.push(pos + 1);
    return res;
}

function renderPuzzle() {
    const boardEl = document.getElementById("puzzle-board");
    if (!boardEl) return;

    boardEl.innerHTML = "";

    for (let piece = 0; piece < 15; piece++) {
        const pos = puzzleBoard.indexOf(piece);
        const row = Math.floor(pos / PUZZLE_SIZE);
        const col = pos % PUZZLE_SIZE;

        const origRow = Math.floor(piece / PUZZLE_SIZE);
        const origCol = piece % PUZZLE_SIZE;

        const tile = document.createElement("div");
        tile.className = "puzzle-tile";
        tile.dataset.piece = piece;
        tile.style.transform = `translate(${col * 100}%, ${row * 100}%)`;

        tile.innerHTML = `
            <div class="puzzle-tile-inner">
                <img src="${puzzleImageUrl}" alt=""
                     style="left: -${origCol * 100}%; top: -${origRow * 100}%;"/>
                <span class="puzzle-tile-num">${piece + 1}</span>
            </div>
        `;

        tile.onclick = () => onPuzzleTileClick(piece);
        boardEl.appendChild(tile);
    }
}

function onPuzzleTileClick(piece) {
    if (isPuzzleSolved() || puzzleSubmitting) return;

    const boardEl = document.getElementById("puzzle-board");
    const emptyPos = puzzleBoard.indexOf(PUZZLE_EMPTY);
    const tilePos = puzzleBoard.indexOf(piece);

    const emptyRow = Math.floor(emptyPos / PUZZLE_SIZE);
    const emptyCol = emptyPos % PUZZLE_SIZE;
    const tileRow = Math.floor(tilePos / PUZZLE_SIZE);
    const tileCol = tilePos % PUZZLE_SIZE;

    const isAdjacent = Math.abs(emptyRow - tileRow) + Math.abs(emptyCol - tileCol) === 1;
    if (!isAdjacent) return;

    if (!puzzleStarted) {
        puzzleStarted = true;
        startPuzzleTimer();
    }

    puzzleBoard[tilePos] = PUZZLE_EMPTY;
    puzzleBoard[emptyPos] = piece;
    puzzleMoves++;
    updatePuzzleStats();

    const tileEl = boardEl.querySelector(`.puzzle-tile[data-piece="${piece}"]`);
    if (tileEl) {
        tileEl.style.transform = `translate(${emptyCol * 100}%, ${emptyRow * 100}%)`;
    }

    if (isPuzzleSolved()) {
        handlePuzzleSolved();
    }
}

function isPuzzleSolved() {
    for (let i = 0; i < 15; i++) {
        if (puzzleBoard[i] !== i) return false;
    }
    return puzzleBoard[15] === PUZZLE_EMPTY;
}

async function handlePuzzleSolved() {
    if (puzzleSubmitting) return;
    puzzleSubmitting = true;
    stopPuzzleTimer();

    const fb = document.getElementById("puzzle-feedback");
    if (fb) {
        fb.style.color = "var(--lime)";
        fb.innerText = `🎉 Пазл собран за ${puzzleMoves} ходов и ${formatPuzzleTime(puzzleSeconds)}! Забираем награду...`;
    }

    try {
        const {data, error} = await sb.rpc("submit_answer", {
            p_token: currentUser.token,
            p_day: activeTaskDay,
            p_answer: PUZZLE_ANSWER
        });

        const taskFb = document.getElementById("task-feedback");

        if (error || !data) {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = "Ошибка соединения с базой.";
            }
            puzzleSubmitting = false;
            return;
        }

        if (data.status === "correct") {
            currentUser.balance = data.balance;
            localStorage.setItem("lc_user", JSON.stringify(currentUser));
            updateUserUI();

            if (fb) {
                fb.style.color = "var(--lime)";
                fb.innerText = `🎉 Верно! Начислено +${data.reward} ❄️`;
            }
            if (taskFb) {
                taskFb.style.color = "var(--lime)";
                taskFb.innerText = "✅ Задание выполнено!";
            }

            const wrap = document.getElementById("task-puzzle-wrap");
            if (wrap) wrap.style.display = "none";

            await loadAdventData();
        } else {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = data.msg || "Не удалось засчитать задание.";
            }
            puzzleSubmitting = false;
        }
    } catch (e) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Ошибка отправки.";
        }
        puzzleSubmitting = false;
    }
}

function startPuzzleTimer() {
    stopPuzzleTimer();
    puzzleTimer = setInterval(() => {
        puzzleSeconds++;
        updatePuzzleStats();
    }, 1000);
}

function stopPuzzleTimer() {
    if (puzzleTimer) {
        clearInterval(puzzleTimer);
        puzzleTimer = null;
    }
}

function formatPuzzleTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
}

function updatePuzzleStats() {
    const movesEl = document.getElementById("puzzle-moves");
    const timeEl = document.getElementById("puzzle-time");
    if (movesEl) movesEl.innerText = puzzleMoves;
    if (timeEl) timeEl.innerText = formatPuzzleTime(puzzleSeconds);
}

/* ===== Падающий снег ===== */
(function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, flakes = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    const COUNT = width < 600 ? 35 : Math.min(110, Math.max(55, Math.floor(width / 10)));

    function createFlake(initial = false) {
        const radius = Math.random() * 2.7 + 1.2;
        return {
            x: Math.random() * width,
            y: initial ? Math.random() * height : -radius * 2 - Math.random() * 60,
            r: radius,
            vy: radius * 0.35 + Math.random() * 0.45,
            vx: (Math.random() - 0.5) * 0.35,
            alpha: Math.random() * 0.45 + 0.35,
            fadeDelay: Math.random() * 255 + 60,
            fadeSpeed: Math.random() * 0.005 + 0.004,
            age: 0,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: Math.random() * 0.02 + 0.01
        };
    }

    for (let i = 0; i < COUNT; i++) flakes.push(createFlake(true));

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            f.age++;
            f.sway += f.swaySpeed;
            f.y += f.vy;
            f.x += f.vx + Math.sin(f.sway) * 0.25;
            if (f.age > f.fadeDelay) f.alpha -= f.fadeSpeed;
            if (f.alpha <= 0 || f.y - f.r > height || f.x < -20 || f.x > width + 20) {
                flakes[i] = createFlake(false);
                continue;
            }
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, f.alpha)})`;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }

    animate();
})();


let findFound = new Set();
let findSubmitting = false;

function isFindTask(task) {
    if (!task) return false;
    return task.file_name === "find"
        || (task.title || "").toLowerCase().includes("найди")
        || task.day === FIND_DAY;
}

function initFindForTask(task) {
    const imgEl = document.getElementById("find-img");
    const spotsEl = document.getElementById("find-hotspots");
    const fb = document.getElementById("find-feedback");
    const countEl = document.getElementById("find-count");
    const totalEl = document.getElementById("find-total");

    if (!imgEl || !spotsEl) return;

    findFound = new Set();
    findSubmitting = false;
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }

    const cfg = FIND_CONFIGS[task.day] || {items: []};
    const items = cfg.items || [];

    imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = "beb.png";
    };
    imgEl.src = task.image_url || cfg.image_url || "findy.png";

    totalEl.innerText = items.length;
    countEl.innerText = 0;
    spotsEl.innerHTML = "";

    if (!items.length) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "err";
        }
        return;
    }

    items.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "find-hotspot";
        btn.dataset.idx = idx;
        btn.title = item.name || "Предмет";
        btn.style.left = `${item.x}%`;
        btn.style.top = `${item.y}%`;
        btn.style.width = `${item.w}%`;
        btn.style.height = `${item.h}%`;
        if (item.rot) btn.style.transform = `rotate(${item.rot}deg)`;

        btn.onclick = () => onFindHotspotClick(idx, item, btn);
        spotsEl.appendChild(btn);
    });
}

function onFindHotspotClick(idx, item, btnEl) {
    if (findFound.has(idx) || findSubmitting) return;

    findFound.add(idx);
    btnEl.classList.add("found");

    const countEl = document.getElementById("find-count");
    const fb = document.getElementById("find-feedback");
    const total = (FIND_CONFIGS[activeTaskDay]?.items || []).length;

    countEl.innerText = findFound.size;

    if (findFound.size < total) {
        if (fb) {
            fb.style.color = "var(--lime)";
            fb.innerText = `Найдено: ${item.name || "предмет"} (${findFound.size}/${total})`;
            if (typeof replaceSnowflakes === "function") replaceSnowflakes(fb);
        }
    } else {
        handleFindSolved();
    }
}

async function handleFindSolved() {
    if (findSubmitting) return;
    findSubmitting = true;

    const fb = document.getElementById("find-feedback");
    if (fb) {
        fb.style.color = "var(--lime)";
        fb.innerText = "🎉Все предметы найдены!";
    }

    try {
        const {data, error} = await sb.rpc("submit_answer", {
            p_token: currentUser.token,
            p_day: activeTaskDay,
            p_answer: FIND_ANSWER
        });

        const taskFb = document.getElementById("task-feedback");

        if (error || !data) {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = "Ошибка соединения с базой.";
            }
            findSubmitting = false;
            return;
        }

        if (data.status === "correct") {
            currentUser.balance = data.balance;
            localStorage.setItem("lc_user", JSON.stringify(currentUser));
            updateUserUI();

            if (fb) {
                fb.style.color = "var(--lime)";
                fb.innerText = `🎉 Верно! Начислено +${data.reward} ❄️`;
            }
            if (taskFb) {
                taskFb.style.color = "var(--lime)";
                taskFb.innerText = "✅ Задание выполнено!";
            }

            await loadAdventData();
        } else {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = data.msg || "Не удалось засчитать задание.";
            }
            findSubmitting = false;
        }
    } catch (e) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Ошибка отправки.";
        }
        findSubmitting = false;
    }
}

function isTableTask(task) {
    if (!task) return false;
    return task.file_name === "table"
        || (task.title || "").toLowerCase().includes("таблиц")
        || task.day === TABLE_DAY;
}

function initTableForTask(task) {
    const cfg = TABLE_CONFIGS[task.day] || TABLE_CONFIGS[TABLE_DAY] || {children: [], goodDeeds: [], badDeeds: []};

    const goodSearch = document.getElementById("good-deeds-search");
    const badSearch = document.getElementById("bad-deeds-search");
    if (goodSearch) goodSearch.value = "";
    if (badSearch) badSearch.value = "";

    tableSortField = null;
    tableSortAsc = true;

    renderAllTables(cfg);
}

function renderAllTables(cfgOverride) {
    const cfg = cfgOverride || TABLE_CONFIGS[activeTaskDay] || TABLE_CONFIGS[TABLE_DAY] || {
        children: [],
        goodDeeds: [],
        badDeeds: []
    };
    renderChildTable(cfg);
    renderGoodDeedsTable(cfg);
    renderBadDeedsTable(cfg);
}

function sortChildTable(field) {
    if (tableSortField === field) tableSortAsc = !tableSortAsc;
    else {
        tableSortField = field;
        tableSortAsc = true;
    }
    renderChildTable();
}

function renderChildTable(cfgOverride) {
    const cfg = cfgOverride || TABLE_CONFIGS[activeTaskDay] || TABLE_CONFIGS[TABLE_DAY] || {children: []};
    const tbody = document.querySelector("#childs-table tbody");
    if (!tbody) return;

    const rows = [...(cfg.children || [])];

    if (tableSortField) {
        rows.sort((a, b) => {
            let va = a[tableSortField];
            let vb = b[tableSortField];
            if (typeof va === "string") va = va.toLowerCase();
            if (typeof vb === "string") vb = vb.toLowerCase();
            if (va < vb) return tableSortAsc ? -1 : 1;
            if (va > vb) return tableSortAsc ? 1 : -1;
            return 0;
        });
    }

    tbody.innerHTML = rows.map(r => `
        <tr>
            <td>${r.name}</td>
            <td>${r.age}</td>
            <td>${r.hobby}</td>
        </tr>
    `).join("");
}

function renderGoodDeedsTable(cfgOverride) {
    const cfg = cfgOverride || TABLE_CONFIGS[activeTaskDay] || TABLE_CONFIGS[TABLE_DAY] || {goodDeeds: []};
    const tbody = document.querySelector("#good-deeds-table tbody");
    if (!tbody) return;

    const q = (document.getElementById("good-deeds-search")?.value || "").trim().toLowerCase();
    let rows = [...(cfg.goodDeeds || [])];

    if (q) {
        rows = rows.filter(d =>
            d.child.toLowerCase().includes(q) ||
            d.deed.toLowerCase().includes(q)
        );
    }

    tbody.innerHTML = rows.map(d => `
        <tr>
            <td>${d.child}</td>
            <td>${d.deed}</td>
        </tr>
    `).join("");
}

function renderBadDeedsTable(cfgOverride) {
    const cfg = cfgOverride || TABLE_CONFIGS[activeTaskDay] || TABLE_CONFIGS[TABLE_DAY] || {badDeeds: []};
    const tbody = document.querySelector("#bad-deeds-table tbody");
    if (!tbody) return;

    const q = (document.getElementById("bad-deeds-search")?.value || "").trim().toLowerCase();
    let rows = [...(cfg.badDeeds || [])];

    if (q) {
        rows = rows.filter(d =>
            d.child.toLowerCase().includes(q) ||
            d.deed.toLowerCase().includes(q)
        );
    }

    tbody.innerHTML = rows.map(d => `
        <tr>
            <td>${d.child}</td>
            <td>${d.deed}</td>
        </tr>
    `).join("");
}

function setTaskQuestion(text) {
    const el = document.getElementById("task-question");
    if (!el) return;

    el.textContent = text || "";

    if (typeof renderMathInElement === "function") {
        renderMathInElement(el, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false},
                {left: "\\[", right: "\\]", display: true},
                {left: "\\(", right: "\\)", display: false}
            ],
            throwOnError: false
        });
    }
}
