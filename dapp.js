const SUPABASE_URL = "https://cexmplciidrwrnnpalrj.supabase.co";
const SUPABASE_KEY = "sb_publishable__eDB6Fgynff6VUMgYzkteg_WN7OO7PY";

/* ================= TOASTS ================= */
function showToast(message, type = 'success', duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    if (typeof message === 'object' && message !== null) {
        toast.className = `toast ${message.type || type}`;
        if (message.html) toast.innerHTML = message.html;
        else toast.textContent = message.text || '';
        duration = message.duration || duration;
    } else {
        toast.textContent = message;
    }
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hide');
        toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, duration);
}

function showCoinGainToast(amount, extra = '') {
    if (!amount || amount <= 0) return;
    showToast({
        type: 'coin',
        html: `<img src="snowcoin.png" class="snow-ico" alt="❄️"><span>+${amount}</span>${extra ? `<span class="coin-extra">${escapeHtml(extra)}</span>` : ''}`,
        duration: 3200
    });
}

let coinSoundTimer = null;
function playCoinSoundDebounced() {
    if (coinSoundTimer) clearTimeout(coinSoundTimer);
    coinSoundTimer = setTimeout(() => {
        coinSoundTimer = null;
        if (typeof playVictorySound === 'function') playVictorySound();
    }, 80);
}

function applyBalance(newBalance, options = {}) {
    if (!currentUser || typeof newBalance !== 'number') return;

    const prev = typeof currentUser.balance === 'number' ? currentUser.balance : newBalance;
    currentUser.balance = newBalance;
    localStorage.setItem('lc_user', JSON.stringify(currentUser));
    updateUserUI();

    const delta = newBalance - prev;
    if (delta > 0 && !options.silent) {
        showCoinGainToast(delta, options.label || '');
        playCoinSoundDebounced();
    }
}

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
const PUZZLE_DAY = 28;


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
let currentGradient = (currentUser && currentUser.active_gradient)
    || localStorage.getItem("lime_gradient")
    || "";
let starBadgeEnabled = localStorage.getItem("lime_star") === "1";
let previewTimer = null;

const GRADIENTS = [
    {id: "santa_hat", name: "Палитра «Долька Мандаринки»", css: "nick-grad-santa_hat"},
    {id: "candy_cane", name: "Палитра «Под Омелой»", css: "nick-grad-candy_cane"}
];
let SHOP_ITEMS = [];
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

async function initApp() {
    // 1. Обработка ссылки с промокодом (?promo=TG25 или ?p=TG25)
    const params = new URLSearchParams(window.location.search);
    const promoFromUrl = params.get('promo') || params.get('p');
    if (promoFromUrl) {
        localStorage.setItem('lc_pending_promo', promoFromUrl.toUpperCase());
        params.delete('promo');
        params.delete('p');
        const newUrl = window.location.pathname
            + (params.toString() ? '?' + params.toString() : '')
            + window.location.hash;
        history.replaceState(null, '', newUrl);
    }

    // 2. Базовая отрисовка интерфейса
    updateUserUI();
    updateEmailHint();
    await loadShopItems();
    renderShopGrid();
    initCraftImages();

    // 3. Восстановление текущей вкладки по хэшу или localStorage
    const hashSlug = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const initialPage = SLUG_TO_PAGE[hashSlug] || localStorage.getItem("lc_page") || "home";
    showPage(initialPage, false);

    // 4. Восстановление состояния фотоальбома
    if (localStorage.getItem("lc_album_open") === "true") {
        toggleAlbum(true);
    }

    // 5. Ленивая загрузка картинок
    document.querySelectorAll('.photo-card img').forEach(img => {
        img.loading = 'lazy';
        img.decoding = 'async';
    });

    // 6. Косметика, венок, звёзды, градиенты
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

    // 7. Инициализация Лора/Вики (если функция есть)
    if (typeof initLorePage === 'function' && initialPage === 'lore') {
        initLorePage();
    }

    // 8. Замена снежкоинов и загрузка заданий Лаймдвента
    replaceSnowflakes();
    loadAdventData();

    // 9. Уведомления и отложенный промокод (только если залогинен)
    if (currentUser && currentUser.token) {
        await processPendingPromo();
        await loadNotifications();
    }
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
    if (pageId === "lore") initLorePage();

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
    if (id === "task-modal") {
        if (typeof stopPuzzleTimer === "function") stopPuzzleTimer();
        if (typeof stopGraphAnimation === "function") stopGraphAnimation();
        if (typeof stopMusicAll === "function") stopMusicAll(); // <-- ДОБАВИТЬ
        progSubmitting = false;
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

        currentGradient = data.user.active_gradient || "";
        localStorage.setItem("lime_gradient", currentGradient);

        await loadWreathOwnership();
        updateUserUI();
        updateEmailHint();
        closeModal("auth-modal");
        await loadAdventData();
        await processPendingPromo();
        await loadNotifications();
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
    const graphTask = isGraphTask(task);
    const musicTask = isMusicTask(task);
    const progTask = isProgTask(task);
    const penguinTask = isPenguinTask(task);

    // Окно шире для интерактивных/табличных заданий
    document.querySelector("#task-modal .modal").classList.toggle(
        "modal-wide",
        findTask || tableTask || graphTask || musicTask || progTask || penguinTask
    );

    // Шапка модалки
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

    // Все ключевые элементы
    const imgEl = document.getElementById("task-image");
    const puzzleWrap = document.getElementById("task-puzzle-wrap");
    const findWrap = document.getElementById("task-find-wrap");
    const tableWrap = document.getElementById("task-table-wrap");
    const graphWrap = document.getElementById("task-graph-wrap");
    const musicWrap = document.getElementById("task-music-wrap");
    const progWrap = document.getElementById("task-prog-wrap");
    const penguinWrap = document.getElementById("task-penguin-wrap");
    const answerBlock = document.getElementById("task-answer-block");
    const fileEl = document.getElementById("task-file");
    const feedback = document.getElementById("task-feedback");

    // 1. Сначала прячем ВСЕ спец-режимы, чтобы ничего не висело с прошлого задания
    [puzzleWrap, findWrap, tableWrap, graphWrap, musicWrap, progWrap, penguinWrap].forEach(el => {
        if (el) el.style.display = "none";
    });

    // 2. Останавливаем таймеры/анимации/звук от предыдущего задания
    if (typeof stopPuzzleTimer === "function") stopPuzzleTimer();
    if (typeof stopGraphAnimation === "function") stopGraphAnimation();
    if (typeof stopMusicAll === "function") stopMusicAll();

    // 3. Картинка задания (обычные текстовые задания)
    if (puzzleTask || findTask || tableTask || graphTask || musicTask) {
        imgEl.style.display = "none";
    } else if (task.image_url) {
        imgEl.src = task.image_url;
        imgEl.style.display = "block";
    } else {
        imgEl.style.display = "none";
    }

    // 4. Файл задания
    if (task.file_url) {
        fileEl.href = task.file_url;
        fileEl.innerText = "📎 " + (task.file_name || "Скачать файл задания");
        fileEl.style.display = "inline-flex";
        fileEl.target = "_blank";
        fileEl.rel = "noopener";
    } else {
        fileEl.style.display = "none";
    }

    // 5. Выбор режима
    if (isDone) {
        answerBlock.style.display = "none";
        feedback.style.color = "var(--lime)";
        feedback.innerText = "✅ Ты уже решил это задание и получил снежкоины!";
    } else if (isExpired) {
        answerBlock.style.display = "none";
        feedback.style.color = "#f87171";
        feedback.innerText = "⏳ Время на выполнение этого задания истекло!";
    } else if (noAttempts) {
        answerBlock.style.display = "none";
        feedback.style.color = "#f87171";
        feedback.innerText = "❌ Попытки закончились! Этот день больше недоступен.";
    } else if (penguinTask) {
        answerBlock.style.display = "none";
        if (penguinWrap) penguinWrap.style.display = "block";
        initPenguinForTask(task);
    } else if (progTask) {
        answerBlock.style.display = "none";
        if (progWrap) progWrap.style.display = "block";
        initProgForTask(task);
    } else if (musicTask) {
        answerBlock.style.display = "none";
        if (musicWrap) musicWrap.style.display = "block";
        initMusicForTask(task);
    } else if (findTask) {
        answerBlock.style.display = "none";
        if (findWrap) findWrap.style.display = "block";
        initFindForTask(task);
    } else if (graphTask) {
        answerBlock.style.display = "none";
        if (graphWrap) graphWrap.style.display = "block";
        initGraphForTask(task);
    } else if (puzzleTask) {
        answerBlock.style.display = "none";
        if (puzzleWrap) puzzleWrap.style.display = "block";
        initPuzzleForTask(task);
    } else if (tableTask) {
        // Для таблицы поле ответа (имя) остаётся видимым
        answerBlock.style.display = "block";
        if (tableWrap) tableWrap.style.display = "block";
        initTableForTask(task);
    } else {
        answerBlock.style.display = "block";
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
        applyBalance(data.balance);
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
        applyBalance(data.balance);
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

    if (currentUser && currentUser.token) {
        currentUser.active_gradient = currentGradient || null;
        localStorage.setItem("lc_user", JSON.stringify(currentUser));
        sb.rpc("set_user_gradient", {
            p_token: currentUser.token,
            p_gradient: currentGradient || null
        }).then(() => {
        }, () => {
        });
    }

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

    if (currentUser && currentUser.active_gradient !== undefined) {
        currentGradient = currentUser.active_gradient || "";
        localStorage.setItem("lime_gradient", currentGradient);
    }

    if (currentGradient && !ownedCosmetics.has(currentGradient)) {
        currentGradient = "";
        localStorage.setItem("lime_gradient", "");
        if (currentUser) {
            currentUser.active_gradient = null;
            localStorage.setItem("lc_user", JSON.stringify(currentUser));
            sb.rpc("set_user_gradient", {
                p_token: currentUser.token,
                p_gradient: null
            }).then(() => {
            }, () => {
            });
        }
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
        applyBalance(data.balance);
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
            applyBalance(data.balance);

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
            applyBalance(data.balance);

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

async function loadShopItems() {
    const {data, error} = await sb.rpc("get_shop_items");
    if (!error && Array.isArray(data)) {
        SHOP_ITEMS = data;
    } else {
        console.error("get_shop_items error:", error);
    }
}


/* ===== Задание «Сбей пингвина» ===== */
const GRAPH_ANSWER = "сбит";
const GRAPH_DAY = -1;

const GRAPH_WAVES = [
    {x: -4, y: 3},
    {x: 2, y: -2},
    {x: 5, y: 4}
];

// Стены для каждой волны (координаты в единицах графика)
const GRAPH_WALLS = [
    // волна 1: пингвин (-4, 3)
    [
        {x: -8, y: -1, w: 2, h: 5},
        {x: 2, y: 1, w: 1.5, h: 6}
    ],
    // волна 2: пингвин (2, -2)
    [
        {x: -3, y: -4, w: 2, h: 5}
    ],
    // волна 3: пингвин (5, 4)
    [
        {x: 1, y: 0, w: 2, h: 5},
        {x: 7, y: -2, w: 1.5, h: 5}
    ]
];

let graphWave = 0;
let graphPoints = [];
let graphAnimating = false;
let graphAnimFrame = null;
let graphPenguin = null;
let graphSubmitting = false;
let graphSolved = false;
let graphProgress = 1;
let graphBlockedThisShot = false;
let graphUsedFormulas = [];

function isGraphTask(task) {
    if (!task) return false;
    return task.file_name === "graph"
        || (task.title || "").toLowerCase().includes("график")
        || task.day === GRAPH_DAY;
}

function toggleGraphHelp() {
    const el = document.getElementById("graph-help");
    if (!el) return;
    el.style.display = el.style.display === "none" ? "block" : "none";
}

function initGraphForTask(task) {
    graphWave = 0;
    graphPoints = [];
    graphAnimating = false;
    graphPenguin = null;
    graphSubmitting = false;
    graphSolved = false;
    graphProgress = 1;
    graphBlockedThisShot = false;
    graphUsedFormulas = [];

    const waveEl = document.getElementById("graph-wave");
    if (waveEl) waveEl.innerText = "1";
    const fb = document.getElementById("graph-feedback");
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }
    const inp = document.getElementById("graph-input");
    if (inp) inp.value = "";
    const help = document.getElementById("graph-help");
    if (help) help.style.display = "none";

    startGraphWave();
}

function startGraphWave() {
    if (graphWave >= GRAPH_WAVES.length) {
        finishGraphTask();
        return;
    }
    const w = GRAPH_WAVES[graphWave];
    graphPenguin = {x: w.x, y: w.y, alive: true};
    const waveEl = document.getElementById("graph-wave");
    if (waveEl) waveEl.innerText = String(graphWave + 1);
    graphPoints = [];
    graphProgress = 1;
    graphBlockedThisShot = false;
    drawGraph();
}

function isPointInWall(p, walls) {
    if (!p || p.y === null) return false;
    return walls.some(w =>
        p.x >= w.x && p.x <= w.x + w.w &&
        p.y >= w.y && p.y <= w.y + w.h
    );
}

function clipPointsAtWalls(points, walls) {
    const out = [];
    let blocked = false;
    for (const p of points) {
        if (isPointInWall(p, walls)) {
            blocked = true;
            break;
        }
        out.push(p);
    }
    return {points: out, blocked};
}

function drawGraph() {
    const canvas = document.getElementById("graph-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const cx = W / 2, cy = H / 2;
    const scale = W / 20;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0c1016";
    ctx.fillRect(0, 0, W, H);

    // сетка
    ctx.strokeStyle = "rgba(38,48,61,0.6)";
    ctx.lineWidth = 1;
    for (let i = -10; i <= 10; i++) {
        const px = cx + i * scale;
        const py = cy + i * scale;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, H);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.lineTo(W, py);
        ctx.stroke();
    }

    // оси
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(W, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, H);
    ctx.stroke();

    // стрелки
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(W, cy);
    ctx.lineTo(W - 8, cy - 4);
    ctx.lineTo(W - 8, cy + 4);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx - 4, 8);
    ctx.lineTo(cx + 4, 8);
    ctx.fill();

    // подписи осей
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#94a3b8";
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let i = -10; i <= 10; i += 2) {
        if (i === 0) continue;
        const px = cx + i * scale;
        ctx.fillText(String(i), px, cy + 4);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (let i = -10; i <= 10; i += 2) {
        if (i === 0) continue;
        const py = cy - i * scale;
        ctx.fillText(String(i), cx - 4, py);
    }

    // стены текущей волны
    const walls = GRAPH_WALLS[graphWave] || [];
    ctx.fillStyle = "rgba(239, 68, 68, 0.28)";
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 1.5;
    for (const w of walls) {
        const px = cx + w.x * scale;
        const py = cy - (w.y + w.h) * scale;
        const pw = w.w * scale;
        const ph = w.h * scale;
        ctx.fillRect(px, py, pw, ph);
        ctx.strokeRect(px, py, pw, ph);
    }

    // график
    if (graphPoints.length) {
        ctx.strokeStyle = "#84cc16";
        ctx.lineWidth = 2;
        ctx.beginPath();
        let started = false;
        const count = Math.floor(graphPoints.length * graphProgress);
        for (let i = 0; i < count; i++) {
            const p = graphPoints[i];
            if (!p || p.y === null) {
                started = false;
                continue;
            }
            const px = cx + p.x * scale;
            const py = cy - p.y * scale;
            if (!isFinite(px) || !isFinite(py)) {
                started = false;
                continue;
            }
            if (!started) {
                ctx.moveTo(px, py);
                started = true;
            } else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }

    // пингвин
    if (graphPenguin && graphPenguin.alive) {
        const px = cx + graphPenguin.x * scale;
        const py = cy - graphPenguin.y * scale;
        ctx.font = "28px sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("🐧", px, py);
    }
}

function fireGraph() {
    if (graphAnimating || graphSubmitting || graphSolved) return;
    const inp = document.getElementById("graph-input");
    const fb = document.getElementById("graph-feedback");
    const expr = (inp?.value || "").trim();
    if (!expr) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Введи уравнение, например y = x^2";
        }
        return;
    }

    const pts = [];
    for (let x = -10; x <= 10; x += 0.05) {
        let y;
        try {
            y = evaluateExpression(expr, x);
        } catch (e) {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = "Ошибка в формуле: " + e.message;
            }
            return;
        }
        if (typeof y !== "number" || !isFinite(y)) y = null;
        pts.push({x, y});
    }

    if (!pts.some(p => p.y !== null)) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Функция нигде не определена.";
        }
        return;
    }

    const walls = GRAPH_WALLS[graphWave] || [];
    const clip = clipPointsAtWalls(pts, walls);
    graphBlockedThisShot = clip.blocked;

    if (!clip.points.some(p => p.y !== null)) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Стена полностью блокирует выстрел!";
        }
        return;
    }

    graphPoints = clip.points;
    graphProgress = 0;
    graphAnimating = true;
    if (fb) {
        fb.style.color = "var(--text-muted)";
        fb.innerText = "Строим график...";
    }

    const start = performance.now();
    const duration = 800;

    function step(now) {
        if (!graphAnimating) return;
        const t = Math.min(1, (now - start) / duration);
        graphProgress = t;
        drawGraph();
        if (t < 1) {
            graphAnimFrame = requestAnimationFrame(step);
        } else {
            graphAnimating = false;
            graphProgress = 1;
            drawGraph();
            checkGraphHit(expr);
        }
    }

    graphAnimFrame = requestAnimationFrame(step);
}

function checkGraphHit(expr) {
    const fb = document.getElementById("graph-feedback");
    if (!graphPenguin || !graphPenguin.alive) return;

    let hit = false;
    for (const p of graphPoints) {
        if (p.y === null) continue;
        if (Math.abs(p.x - graphPenguin.x) <= 0.1 &&
            Math.abs(p.y - graphPenguin.y) <= 0.4) {
            hit = true;
            break;
        }
    }

    if (hit) {
        graphUsedFormulas.push(expr);
        graphPenguin.alive = false;
        graphPenguin.alive = false;
        drawGraph();
        if (fb) {
            fb.style.color = "var(--lime)";
            fb.innerText = "Есс! Минус три! Юху!";
        }
        setTimeout(() => {
            graphWave++;
            if (graphWave >= GRAPH_WAVES.length) {
                finishGraphTask();
            } else {
                startGraphWave();
                if (fb) {
                    fb.style.color = "var(--text-muted)";
                    fb.innerText = "Следующая волна!";
                }
            }
        }, 700);
    } else {
        let maxDefinedX = -Infinity;
        for (const p of graphPoints) {
            if (p.y !== null && p.x > maxDefinedX) maxDefinedX = p.x;
        }
        const blockedBefore = graphBlockedThisShot && maxDefinedX < graphPenguin.x - 0.1;
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = blockedBefore
                ? "Стена помешала! График упирается в препятствие!"
                : "Мимо! График не прошёл через цель.";
        }
    }
}

async function finishGraphTask() {
    if (graphSubmitting || graphSolved) return;
    graphSubmitting = true;
    const fb = document.getElementById("graph-feedback");
    if (fb) {
        fb.style.color = "var(--lime)";
        fb.innerText = "🎉 Все 3 волны пройдены! Забираем награду...";
    }

    try {
        const {data, error} = await sb.rpc("submit_answer", {
            p_token: currentUser.token,
            p_day: activeTaskDay,
            p_answer: GRAPH_ANSWER
        });

        if (error || !data) {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = "Ошибка соединения с базой.";
            }
            graphSubmitting = false;
            return;
        }

        if (data.status === "correct") {
            graphSolved = true;
            applyBalance(data.balance);
            if (fb) {
                fb.style.color = "var(--lime)";
                fb.innerText = `🎉 Верно! Начислено +${data.reward} ❄️`;
            }
            const taskFb = document.getElementById("task-feedback");
            if (taskFb) {
                taskFb.style.color = "var(--lime)";
                taskFb.innerText = "✅ Задание выполнено!";
            }

            if (hasUniqueGraphSolution()) {
                const {data: bonusData} = await sb.rpc("claim_graph_bonus", {
                    p_token: currentUser.token,
                    p_day: activeTaskDay,
                    p_formulas: graphUsedFormulas
                });
                if (bonusData && bonusData.status === "ok") {
                    applyBalance(bonusData.balance, { label: "бонус" });
                    if (fb) {
                        fb.style.color = "var(--lime)";
                        fb.innerText += ` Уникальное решение! Бонус +${bonusData.bonus} ❄️`;
                    }
                } else if (bonusData && bonusData.status === "already") {
                    if (fb) fb.innerText += " (бонус уже был получен)";
                } else if (bonusData && bonusData.msg) {
                    if (fb) fb.innerText += ` (${bonusData.msg})`;
                }
            }

            await loadAdventData();
        } else {
            if (fb) {
                fb.style.color = "#f87171";
                fb.innerText = data.msg || "Не удалось засчитать задание.";
            }
            graphSubmitting = false;
        }
    } catch (e) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "Ошибка отправки.";
        }
        graphSubmitting = false;
    }
}

function stopGraphAnimation() {
    graphAnimating = false;
    if (graphAnimFrame) {
        cancelAnimationFrame(graphAnimFrame);
        graphAnimFrame = null;
    }
}

/* ===== Парсер математических выражений ===== */
function evaluateExpression(expr, x) {
    let s = String(expr).trim().replace(/,/g, ".").replace(/\s+/g, "");
    s = s.replace(/^y=/i, "");
    if (!s) throw new Error("Пустая формула");

    let pos = 0;

    function skip() {
        while (pos < s.length && s[pos] === " ") pos++;
    }

    function parseExpression() {
        let left = parseTerm();
        while (pos < s.length && (s[pos] === "+" || s[pos] === "-")) {
            const op = s[pos++];
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }
        return left;
    }

    function parseTerm() {
        let left = parseFactor();
        while (pos < s.length && (s[pos] === "*" || s[pos] === "/")) {
            const op = s[pos++];
            const right = parseFactor();
            if (op === "*") left *= right;
            else left /= right;
        }
        return left;
    }

    function parseFactor() {
        let left = parseUnary();
        if (pos < s.length && s[pos] === "^") {
            pos++;
            const right = parseFactor();
            left = Math.pow(left, right);
        }
        return left;
    }

    function parseUnary() {
        if (pos < s.length && s[pos] === "-") {
            pos++;
            return -parseUnary();
        }
        if (pos < s.length && s[pos] === "+") {
            pos++;
            return parseUnary();
        }
        return parsePrimary();
    }

    function parsePrimary() {
        if (pos >= s.length) throw new Error("Неожиданный конец ");
        if (s[pos] === "(") {
            pos++;
            const val = parseExpression();
            if (s[pos] !== ")") throw new Error("Не хватает )");
            pos++;
            return val;
        }
        if (/[0-9.]/.test(s[pos])) {
            let num = "";
            while (pos < s.length && /[0-9.]/.test(s[pos])) num += s[pos++];
            const v = parseFloat(num);
            if (isNaN(v)) throw new Error("Плохое число");
            return v;
        }
        if (/[a-zA-Z]/.test(s[pos])) {
            let name = "";
            while (pos < s.length && /[a-zA-Z]/.test(s[pos])) name += s[pos++];
            name = name.toLowerCase();
            if (name === "x") return x;
            if (name === "pi") return Math.PI;
            if (name === "e") return Math.E;
            if (["sin", "cos", "tan", "sqrt", "abs", "log", "ln", "exp"].includes(name)) {
                if (s[pos] !== "(") throw new Error("Ожидается ( после " + name);
                pos++;
                const arg = parseExpression();
                if (s[pos] !== ")") throw new Error("Не хватает )");
                pos++;
                switch (name) {
                    case "sin":
                        return Math.sin(arg);
                    case "cos":
                        return Math.cos(arg);
                    case "tan":
                        return Math.tan(arg);
                    case "sqrt":
                        return Math.sqrt(arg);
                    case "abs":
                        return Math.abs(arg);
                    case "log":
                        return Math.log10(arg);
                    case "ln":
                        return Math.log(arg);
                    case "exp":
                        return Math.exp(arg);
                }
            }
            throw new Error("Неизвестная функция: " + name);
        }
        throw new Error("Неожиданный символ: " + s[pos]);
    }

    const result = parseExpression();
    if (pos < s.length) throw new Error("Лишние символы");
    return result;
}

function classifyFormula(expr) {
    const s = String(expr).toLowerCase();
    if (/sin|cos|tan/.test(s)) return "trig";
    if (/log|ln|exp/.test(s)) return "log";
    if (/sqrt/.test(s)) return "sqrt";
    if (/abs/.test(s)) return "abs";
    if (/\^/.test(s)) return "power";
    return "linear";
}

function hasUniqueGraphSolution() {
    if (graphUsedFormulas.length < 3) return false;
    const norm = graphUsedFormulas.map(f => f.replace(/\s+/g, "").toLowerCase());
    if (new Set(norm).size < 3) return false;
    const types = new Set(graphUsedFormulas.map(classifyFormula));
    return types.size >= 2;
}

/* ================= МУЗЫКАЛЬНЫЙ ДИКТАНТ (27 ДЕКАБРЯ) ================= */
const MUSIC_DAY = 27;
const MUSIC_ANSWER = "melody-win";
const MUSIC_MAX_ATTEMPTS = 9;
const MUSIC_STEP_MS = 480;   // длительность шага колонки (мс)
const MUSIC_GATE_MS = 160;   // сколько реально звучит нота (остальное — тишина/пауза)

// 5 линий стана: 16%, 32%, 48%, 64%, 80%
const MUSIC_NOTES = [
    {name: "Ми", freq: 329.63, y: 80.0}, // 0: E4 (нижняя линия)
    {name: "Фа", freq: 349.23, y: 72.0}, // 1: F4 (промежуток)
    {name: "Соль", freq: 392.00, y: 64.0}, // 2: G4 (2-я линия)
    {name: "Ля", freq: 440.00, y: 56.0}, // 3: A4 (промежуток)
    {name: "Си", freq: 493.88, y: 48.0}, // 4: B4 (средняя линия)
    {name: "До", freq: 523.25, y: 40.0}, // 5: C5 (промежуток)
    {name: "Ре", freq: 587.33, y: 32.0}  // 6: D5 (4-я линия)
];

// null = пауза (пустая колонка)
const MUSIC_WAVES = [
    {
        title: "Волна 1 • Jingle Bells",
        notes: [0, 0, 0, null, 0, 0, 0, null, 0, 2, 5, 6, 0, null]
    },
    {
        title: "Волна 2 • В лесу родилась ёлочка",
        notes: [3, 3, 3, null, 3, 2, 3, 4, 3, null]
    },
    {
        title: "Волна 3 • Last Christmas",
        notes: [5, 5, 6, 5, null, 5, 5, 6, 5, null]
    }
];

let musicState = null;
let musicAudioCtx = null;
let activeOscs = [];

let musicPlayback = {
    mode: null,        // 'target' | 'user'
    isPlaying: false,
    isPaused: false,
    currentMs: 0,
    totalMs: 0,
    startPerf: 0,
    baseMs: 0,
    lastElapsed: 0,
    raf: null,
    finishOnEnd: false
};

let scrubbingMusic = false;

/* ================= ФУНКЦИИ МУЗЫКАЛЬНОГО ДИКТАНТА ================= */

function isMusicTask(task) {
    if (!task) return false;
    return task.day === MUSIC_DAY
        || task.file_name === "music"
        || (task.title || "").toLowerCase().includes("мелоди");
}

function getMusicCtx() {
    if (!musicAudioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        musicAudioCtx = new Ctx();
    }
    return musicAudioCtx;
}

async function ensureMusicCtx() {
    const ctx = getMusicCtx();
    if (ctx.state === "suspended") {
        try {
            await ctx.resume();
        } catch (e) {
        }
    }
    return ctx;
}

function stopActiveOscs() {
    activeOscs.forEach(o => {
        try {
            o.stop();
        } catch (e) {
        }
        try {
            o.disconnect();
        } catch (e) {
        }
    });
    activeOscs = [];
}

// Короткий чёткий звук: 160 мс звука -> 320 мс паузы до следующей колонки
function playPluckNote(freq, durationMs = MUSIC_GATE_MS, volume = 0.26) {
    const ctx = getMusicCtx();
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const dur = durationMs / 1000;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const gain2 = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);
    gain2.gain.setValueAtTime(0.16, now);
    osc2.connect(gain2);
    gain2.connect(gain);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + dur + 0.02);
    osc2.stop(now + dur + 0.02);

    activeOscs.push(osc, osc2);
    osc.onended = () => {
        activeOscs = activeOscs.filter(o => o !== osc && o !== osc2);
    };
}

function playVictorySound() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => playPluckNote(f, 140, 0.20), i * 95);
    });
}

function playErrorSound() {
    playPluckNote(196, 150, 0.22);
    setTimeout(() => playPluckNote(155, 180, 0.22), 140);
}

function musicStorageKey(day) {
    return `music_${currentUser ? currentUser.nickname : 'guest'}_${day}`;
}

function loadMusicProgress(day) {
    try {
        const raw = localStorage.getItem(musicStorageKey(day));
        if (raw) {
            const p = JSON.parse(raw);
            if (p && typeof p.wave === "number" && typeof p.attemptsLeft === "number") return p;
        }
    } catch (e) {
    }
    return {wave: 0, attemptsLeft: MUSIC_MAX_ATTEMPTS};
}

function saveMusicProgress() {
    if (!musicState) return;
    try {
        localStorage.setItem(musicStorageKey(musicState.day), JSON.stringify({
            wave: musicState.wave,
            attemptsLeft: musicState.attemptsLeft
        }));
    } catch (e) {
    }
}

function hideMusicPlayhead() {
    const ph = document.getElementById("music-playhead");
    if (ph) ph.style.display = "none";
}

function stopMusicAll() {
    if (musicPlayback.raf) {
        cancelAnimationFrame(musicPlayback.raf);
        musicPlayback.raf = null;
    }
    stopActiveOscs();
    musicPlayback.isPlaying = false;
    musicPlayback.isPaused = false;
    musicPlayback.mode = null;
    musicPlayback.currentMs = 0;
    musicPlayback.baseMs = 0;
    musicPlayback.lastElapsed = 0;
    musicPlayback.finishOnEnd = false;
    scrubbingMusic = false;
    hideMusicPlayhead();
    updateMusicTransportUI();
}

function setMusicFeedback(text, color) {
    const el = document.getElementById("music-feedback");
    if (!el) return;
    el.style.color = color || "var(--text-muted)";
    el.innerText = text || "";
}

function isUserCheckPlaying() {
    return musicPlayback.mode === "user" && musicPlayback.isPlaying;
}

function initMusicForTask(task) {
    stopMusicAll();
    const progress = loadMusicProgress(task.day);
    const wave = MUSIC_WAVES[progress.wave];
    const slots = wave ? wave.notes.length : 14;

    musicState = {
        day: task.day,
        wave: progress.wave,
        attemptsLeft: progress.attemptsLeft,
        slots: slots,
        userNotes: new Array(slots).fill(null)
    };

    if (musicState.attemptsLeft <= 0) {
        setMusicFeedback("❌ Попытки закончились!", "#f87171");
    } else if (musicState.wave >= MUSIC_WAVES.length) {
        setMusicFeedback("🏆 Все волны пройдены!", "var(--lime)");
    } else {
        setMusicFeedback("Нажимай на стан, чтобы ставить ноты!", "var(--text-muted)");
    }

    renderMusicBoard();
    updateMusicTransportUI();
}

function renderMusicBoard() {
    if (!musicState) return;
    const wave = MUSIC_WAVES[musicState.wave];
    const waveLabel = document.getElementById("music-wave-label");
    const attEl = document.getElementById("music-attempts");
    const barsEl = document.getElementById("staff-bars");
    const notesEl = document.getElementById("staff-notes");

    if (waveLabel) waveLabel.innerText = wave ? wave.title : "Все волны пройдены";
    if (attEl) attEl.innerText = musicState.attemptsLeft;

    const slots = musicState.slots || 1;

    if (barsEl) {
        barsEl.innerHTML = "";
        for (let i = 0; i <= slots; i++) {
            const bar = document.createElement("div");
            bar.className = "staff-bar" + (i % 4 === 0 ? " measure" : "");
            bar.style.left = (i / slots * 100) + "%";
            barsEl.appendChild(bar);
        }
    }

    if (notesEl) {
        notesEl.innerHTML = "";
        if (!wave) return;
        for (let col = 0; col < slots; col++) {
            const noteIdx = musicState.userNotes[col];
            if (noteIdx === null || noteIdx === undefined) continue;

            const note = MUSIC_NOTES[noteIdx];
            const oval = document.createElement("div");
            oval.className = "music-note-oval";
            oval.dataset.col = col;
            const xPercent = ((col + 0.5) / slots) * 100;
            oval.style.left = xPercent + "%";
            oval.style.top = note.y + "%";
            oval.title = note.name;
            notesEl.appendChild(oval);
        }
    }
    updateMusicScrubberUI();
}

function updateMusicScrubberUI() {
    if (!musicState) return;
    const slots = musicState.slots || 1;
    const totalMs = slots * MUSIC_STEP_MS;

    const cur = Math.min(totalMs, Math.max(0, musicPlayback.currentMs || 0));
    const pct = totalMs > 0 ? (cur / totalMs) * 100 : 0;

    const fill = document.getElementById("music-scrubber-fill");
    const thumb = document.getElementById("music-scrubber-thumb");
    const timeLabel = document.getElementById("music-time-label");
    const colLabel = document.getElementById("music-col-label");
    const ph = document.getElementById("music-playhead");

    if (fill) fill.style.width = pct + "%";
    if (thumb) thumb.style.left = pct + "%";
    if (timeLabel) timeLabel.innerText = `${(cur / 1000).toFixed(1)} / ${(totalMs / 1000).toFixed(1)} с`;
    if (colLabel) {
        const colIdx = Math.min(slots, Math.floor(cur / MUSIC_STEP_MS) + 1);
        colLabel.innerText = `Колонка ${colIdx}/${slots}`;
    }
    if (ph && (musicPlayback.isPlaying || musicPlayback.isPaused || cur > 0)) {
        ph.style.display = "block";
        ph.style.left = pct + "%";
    } else if (ph) {
        ph.style.display = "none";
    }
}

function updateMusicTransportUI() {
    const btnTarget = document.getElementById("btn-music-target");
    const btnUser = document.getElementById("btn-music-user");
    const btnRewind = document.getElementById("btn-music-rewind");
    const btnClear = document.getElementById("btn-music-clear");
    const scrubber = document.getElementById("music-scrubber");
    const staff = document.getElementById("music-staff");
    const userPlaying = isUserCheckPlaying();

    if (btnTarget) {
        const active = musicPlayback.mode === "target" && musicPlayback.isPlaying;
        btnTarget.innerText = active
            ? "⏸ Пауза (мелодия)"
            : (musicPlayback.mode === "target" && musicPlayback.isPaused ? "▶ Продолжить" : "▶ Послушать мелодию");
        btnTarget.classList.toggle("active-playing", active);
        btnTarget.disabled = userPlaying;
    }

    if (btnUser) {
        const active = musicPlayback.mode === "user" && musicPlayback.isPlaying;
        btnUser.innerText = active ? "⏳ Проверяем..." : "▶ Проиграть мою";
        btnUser.classList.toggle("active-playing", active);
        btnUser.disabled = active;
    }

    if (btnRewind) btnRewind.disabled = userPlaying;
    if (btnClear) btnClear.disabled = userPlaying;
    if (scrubber) scrubber.classList.toggle("locked", userPlaying);
    if (staff) staff.classList.toggle("locked", userPlaying);
}

function getNoteCenterMs(col) {
    return col * MUSIC_STEP_MS + MUSIC_STEP_MS / 2;
}

function onMusicStaffMove(event) {
    if (!musicState || isUserCheckPlaying()) return;
    const slots = musicState.slots || 1;
    const staffEl = document.getElementById("music-staff");
    if (!staffEl) return;

    const rect = staffEl.getBoundingClientRect();
    const relX = Math.min(0.999, Math.max(0, (event.clientX - rect.left) / rect.width));
    const relY = ((event.clientY - rect.top) / rect.height) * 100;

    const col = Math.floor(relX * slots);
    let nearestIdx = 0, minDist = Infinity;
    MUSIC_NOTES.forEach((n, idx) => {
        const d = Math.abs(n.y - relY);
        if (d < minDist) {
            minDist = d;
            nearestIdx = idx;
        }
    });
    const note = MUSIC_NOTES[nearestIdx];

    const ghost = document.getElementById("music-ghost-note");
    const hoverCol = document.getElementById("staff-hover-col");
    if (ghost) {
        ghost.style.display = "block";
        ghost.style.left = ((col + 0.5) / slots * 100) + "%";
        ghost.style.top = note.y + "%";
        ghost.title = note.name;
    }
    if (hoverCol) {
        hoverCol.style.display = "block";
        hoverCol.style.left = (col / slots * 100) + "%";
        hoverCol.style.width = (100 / slots) + "%";
    }
}

function onMusicStaffLeave() {
    const ghost = document.getElementById("music-ghost-note");
    const hoverCol = document.getElementById("staff-hover-col");
    if (ghost) ghost.style.display = "none";
    if (hoverCol) hoverCol.style.display = "none";
}

function onMusicStaffClick(event) {
    if (!musicState || isUserCheckPlaying()) return;
    if (musicState.attemptsLeft <= 0) {
        setMusicFeedback("❌ Попытки закончились!", "#f87171");
        return;
    }
    const wave = MUSIC_WAVES[musicState.wave];
    if (!wave) return;

    if (musicPlayback.isPlaying && musicPlayback.mode === "target") {
        pauseMusicPlayback();
    }

    const slots = musicState.slots || 1;
    const staffEl = document.getElementById("music-staff");
    if (!staffEl) return;

    const rect = staffEl.getBoundingClientRect();
    const relX = Math.min(0.999, Math.max(0, (event.clientX - rect.left) / rect.width));
    const relY = ((event.clientY - rect.top) / rect.height) * 100;

    const col = Math.floor(relX * slots);

    let nearestIdx = 0, minDist = Infinity;
    MUSIC_NOTES.forEach((n, idx) => {
        const d = Math.abs(n.y - relY);
        if (d < minDist) {
            minDist = d;
            nearestIdx = idx;
        }
    });

    if (musicState.userNotes[col] === nearestIdx) {
        musicState.userNotes[col] = null;
        setMusicFeedback(`Колонка ${col + 1}: пауза`, "var(--text-muted)");
    } else {
        musicState.userNotes[col] = nearestIdx;
        ensureMusicCtx().then(() => playPluckNote(MUSIC_NOTES[nearestIdx].freq, MUSIC_GATE_MS, 0.24));
        setMusicFeedback(`Колонка ${col + 1}: ${MUSIC_NOTES[nearestIdx].name}`, "var(--text-muted)");
    }

    renderMusicBoard();
}

function clearUserMelody() {
    if (!musicState || isUserCheckPlaying()) return;
    if (musicPlayback.isPlaying) pauseMusicPlayback();
    musicState.userNotes = new Array(musicState.slots).fill(null);
    musicPlayback.currentMs = 0;
    musicPlayback.baseMs = 0;
    renderMusicBoard();
    setMusicFeedback("Очищено", "var(--text-muted)");
}

async function toggleMusicPlayback(mode) {
    if (!musicState) return;
    const wave = MUSIC_WAVES[musicState.wave];
    if (!wave) return;

    if (musicState.attemptsLeft <= 0) {
        setMusicFeedback("❌ Попытки закончились!", "#f87171");
        return;
    }

    if (isUserCheckPlaying()) return;

    if (mode === "target") {
        if (musicPlayback.mode === "target" && musicPlayback.isPlaying) {
            pauseMusicPlayback();
            return;
        }
        if (musicPlayback.mode === "target" && musicPlayback.isPaused) {
            await startMusicPlayback("target", musicPlayback.currentMs);
            return;
        }
        await startMusicPlayback("target", 0);
        return;
    }

    if (mode === "user") {
        if (musicState.userNotes.every(n => n === null || n === undefined)) {
            setMusicFeedback("Сначала расставь хотя бы одну ноту!", "var(--gold)");
            return;
        }
        await startMusicPlayback("user", 0);
    }
}

async function startMusicPlayback(mode, fromMs = 0) {
    if (!musicState) return;
    await ensureMusicCtx();

    if (musicPlayback.raf) {
        cancelAnimationFrame(musicPlayback.raf);
        musicPlayback.raf = null;
    }
    stopActiveOscs();

    const seq = mode === "target" ? MUSIC_WAVES[musicState.wave].notes : musicState.userNotes;
    const slots = seq.length;
    const totalMs = slots * MUSIC_STEP_MS;

    musicPlayback.mode = mode;
    musicPlayback.isPlaying = true;
    musicPlayback.isPaused = false;
    musicPlayback.totalMs = totalMs;
    musicPlayback.currentMs = Math.min(totalMs, Math.max(0, fromMs));
    musicPlayback.baseMs = musicPlayback.currentMs;
    musicPlayback.startPerf = performance.now();
    musicPlayback.lastElapsed = musicPlayback.currentMs;
    musicPlayback.finishOnEnd = (mode === "user");

    updateMusicTransportUI();

    if (mode === "target") {
        setMusicFeedback("Слушай загаданную мелодию...", "var(--blue)");
    } else {
        setMusicFeedback("Проигрываем твою мелодию...", "var(--blue)");
    }

    const ph = document.getElementById("music-playhead");
    if (ph) ph.style.display = "block";

    function frame(now) {
        if (!musicPlayback.isPlaying) return;

        const elapsed = musicPlayback.baseMs + (now - musicPlayback.startPerf);
        const prev = musicPlayback.lastElapsed;
        musicPlayback.currentMs = Math.min(totalMs, elapsed);

        for (let col = 0; col < slots; col++) {
            const noteIdx = seq[col];
            if (noteIdx === null || noteIdx === undefined) continue;

            const center = getNoteCenterMs(col);
            if (center > prev && center <= elapsed) {
                playPluckNote(MUSIC_NOTES[noteIdx].freq, MUSIC_GATE_MS, 0.25);

                // Подпрыгивают ноты ТОЛЬКО при проигрывании своей мелодии
                if (mode === "user") {
                    const oval = document.querySelector(`.music-note-oval[data-col="${col}"]`);
                    if (oval) {
                        oval.classList.add("hit");
                        setTimeout(() => oval.classList.remove("hit"), 180);
                    }
                }
            }
        }

        musicPlayback.lastElapsed = elapsed;
        updateMusicScrubberUI();

        if (elapsed >= totalMs) {
            musicPlayback.isPlaying = false;
            musicPlayback.isPaused = false;
            musicPlayback.currentMs = totalMs;
            musicPlayback.raf = null;
            hideMusicPlayhead();
            updateMusicTransportUI();
            updateMusicScrubberUI();

            if (mode === "user") {
                checkMusicResult();
            } else {
                setMusicFeedback("Прослушивание завершено", "var(--text-muted)");
            }
            return;
        }

        musicPlayback.raf = requestAnimationFrame(frame);
    }

    musicPlayback.raf = requestAnimationFrame(frame);
}

function pauseMusicPlayback() {
    if (musicPlayback.mode === "user") return;
    if (!musicPlayback.isPlaying) return;

    const now = performance.now();
    musicPlayback.baseMs = Math.min(musicPlayback.totalMs, musicPlayback.baseMs + (now - musicPlayback.startPerf));
    musicPlayback.currentMs = musicPlayback.baseMs;
    musicPlayback.isPlaying = false;
    musicPlayback.isPaused = true;
    if (musicPlayback.raf) {
        cancelAnimationFrame(musicPlayback.raf);
        musicPlayback.raf = null;
    }
    stopActiveOscs();
    updateMusicTransportUI();
    updateMusicScrubberUI();
    setMusicFeedback("⏸ Пауза", "var(--gold)");
}

function seekMusic(ms, keepPlaying = true) {
    if (!musicState || isUserCheckPlaying()) return;
    const slots = musicState.slots || 1;
    const totalMs = slots * MUSIC_STEP_MS;
    const clamped = Math.min(totalMs, Math.max(0, ms));

    stopActiveOscs();
    if (musicPlayback.raf) {
        cancelAnimationFrame(musicPlayback.raf);
        musicPlayback.raf = null;
    }

    musicPlayback.currentMs = clamped;
    musicPlayback.baseMs = clamped;
    musicPlayback.lastElapsed = clamped;
    musicPlayback.totalMs = totalMs;

    const mode = musicPlayback.mode || "target";
    if (keepPlaying && musicPlayback.isPlaying) {
        startMusicPlayback(mode, clamped);
    } else {
        musicPlayback.isPlaying = false;
        musicPlayback.isPaused = clamped > 0 && clamped < totalMs;
        updateMusicTransportUI();
        updateMusicScrubberUI();
    }
}

function musicRewind() {
    if (!musicState || isUserCheckPlaying()) return;
    const mode = musicPlayback.mode || "target";
    seekMusic(0, false);
    musicPlayback.mode = mode;
    setMusicFeedback("⏮ В начало", "var(--text-muted)");
}

function startMusicScrub(e) {
    if (!musicState || isUserCheckPlaying()) return;
    if (e && e.preventDefault) e.preventDefault();
    scrubbingMusic = true;

    const bar = document.getElementById("music-scrubber");
    if (!bar) return;

    function updateFromEvent(ev) {
        const rect = bar.getBoundingClientRect();
        const pct = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
        const slots = musicState.slots || 1;
        const totalMs = slots * MUSIC_STEP_MS;
        const newMs = pct * totalMs;
        seekMusic(newMs, false);
    }

    updateFromEvent(e);

    function onMove(ev) {
        if (!scrubbingMusic) return;
        updateFromEvent(ev);
    }

    function onUp() {
        scrubbingMusic = false;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
}

function checkMusicResult() {
    if (!musicState) return;
    const wave = MUSIC_WAVES[musicState.wave];
    if (!wave) return;

    let isMatch = true;
    for (let i = 0; i < wave.notes.length; i++) {
        if (wave.notes[i] !== musicState.userNotes[i]) {
            isMatch = false;
            break;
        }
    }

    if (isMatch) {
        playVictorySound();
        musicState.wave++;
        saveMusicProgress();

        if (musicState.wave >= MUSIC_WAVES.length) {
            setMusicFeedback("🏆 Все 3 волны пройдены! Начисляем награду...", "var(--lime)");
            const ansInput = document.getElementById("task-answer-input");
            if (ansInput) ansInput.value = MUSIC_ANSWER;
            setTimeout(() => sendAnswer(), 800);
            renderMusicBoard();
            updateMusicTransportUI();
        } else {
            const nextWave = MUSIC_WAVES[musicState.wave];
            musicState.slots = nextWave.notes.length;
            musicState.userNotes = new Array(musicState.slots).fill(null);
            musicPlayback.currentMs = 0;
            musicPlayback.baseMs = 0;
            musicPlayback.lastElapsed = 0;
            musicPlayback.isPlaying = false;
            musicPlayback.isPaused = false;
            musicPlayback.mode = null;
            renderMusicBoard();
            updateMusicTransportUI();
            setMusicFeedback(`✅ Верно! Следующая волна: ${nextWave.title}`, "var(--lime)");
        }
    } else {
        playErrorSound();
        musicState.attemptsLeft--;
        saveMusicProgress();
        musicPlayback.currentMs = 0;
        musicPlayback.baseMs = 0;
        musicPlayback.lastElapsed = 0;
        musicPlayback.isPlaying = false;
        musicPlayback.isPaused = false;
        musicPlayback.mode = null;
        renderMusicBoard();
        updateMusicTransportUI();

        if (musicState.attemptsLeft <= 0) {
            setMusicFeedback("❌ Мелодия не совпала. Попытки закончились!", "#f87171");
        } else {
            setMusicFeedback(`❌ Не та мелодия! Осталось попыток: ${musicState.attemptsLeft}.`, "#f87171");
        }
    }
}


/* ================= КОМПИЛЯТОР: ВАЙБИК / МОГИЛЬНИК (29 ДЕК) ================= */
const PROG_DAY = 29;
const UAPI_KEY = "uapi-5yplldgr47RJnBvfmddxzrFezq4ICg5NmXZp7nvW";
const MOD_TREE = 1000000007;

function modPowBig(base, exp, mod) {
    let res = 1n;
    let b = BigInt(base) % BigInt(mod);
    let e = BigInt(exp);
    const m = BigInt(mod);
    while (e > 0n) {
        if (e & 1n) res = (res * b) % m;
        b = (b * b) % m;
        e >>= 1n;
    }
    return Number(res);
}

function treeExpected(n) {
    return (modPowBig(2, n, MOD_TREE) - 1 + MOD_TREE) % MOD_TREE;
}

const PROG_VARIANTS = {
    vibe: {
        title: "🌴 Вайбик: Максимум кратный 5",
        reward: 45,
        token: "vibe-win",
        question:
            `Йети заперся в подсобном туалете и наотрез отказывается выходить, пока ему не принесут запас туалетной бумаги на все праздники.

Проблема в его суеверии: он принимает только партии, где количество рулонов кратно 5, и требует самую большую такую партию. Если принести меньше, то он обидется и останется там до некст Нового года.

Напиши программу, которая среди поступивших партий находит максимальное число рулонов, кратное 5.

Вход: сначала число N — количество партий, затем N чисел (количество рулонов в каждой). В последовательности всегда есть число, кратное 5. N <= 1000, числа <= 30000.
Выход: одно число — максимальное число рулонов, кратное 5.

Можно написать функцию solve(a), где a — список/массив чисел, либо полную программу со стандартным вводом/выводом.`,
        examples: [
            {input: "3\n10\n25\n12", output: "25"},
            {input: "5\n10\n20\n30\n15\n7", output: "30"}
        ],
        tests: [
            {arr: [10, 25, 12], stdin: "3\n10\n25\n12", label: "10, 25, 12", expected: 25},
            {arr: [5], stdin: "1\n5", label: "5", expected: 5},
            {arr: [10, 20, 30, 15, 7], stdin: "5\n10\n20\n30\n15\n7", label: "10, 20, 30, 15, 7", expected: 30},
            {arr: [100, 55, 25, 12], stdin: "4\n100\n55\n25\n12", label: "100, 55, 25, 12", expected: 100},
            {
                arr: [9995, 12345, 30000, 14],
                stdin: "4\n9995\n12345\n30000\n14",
                label: "9995, 12345, 30000, 14",
                expected: 30000
            }
        ],
        cpp: {
            defaultCode:
                `#include <iostream>
#include <vector>
using namespace std;

long long solve(vector<int> a) {
    // твой код здесь
    return 0;
}`,
            buildHarness: (tests) => `
// ---- автотесты ----
int main() {
    ${tests.map(t => `cout << solve({${t.arr.join(",")}}) << "\\n";`).join("\n    ")}
    return 0;
}`
        },
        py: {
            defaultCode:
                `def solve(a):
    # твой код здесь
    return 0`,
            buildHarness: (tests) => `
# ---- автотесты ----
for _arr in ${JSON.stringify(tests.map(t => t.arr))}:
    try:
        print(solve(_arr))
    except Exception as _e:
        print(f"ERR:{_e}")`
        }
    },

    mogi: {
        title: "☠️ Могильник: Ёлка отрезков",
        reward: 75,
        token: "mogi-win",
        question:
            `
Граф Графыч получил от Копатыча подарок: ёлочку, да не простую, а с секретом: с каждой вершины (кроме нижних) отходят две ветки вниз!

Если подвесить её за верхушку:
        0
       / \\
      1   2
     / \\ / \\
    3  4 5  6
    ...

На вход даётся количество уровней ёлочки N (0 <= N <= 10^8). На первом уровне вершина 0, на втором: 1 и 2, на третьем: 3, 4, 5, 6 и т.д.

Выведите количество вершин (иголок) в такой ёлке по модулю 10^9 + 7.

Можно написать функцию solve(n), либо полную программу со стандартным вводом/выводом.

Ограничение: 1 сек
Примечание: Все решения через ИИ будут забанены!! С большим штрафом!!!`,
        examples: [
            {input: "3", output: "7"},
            {input: "0", output: "0"}
        ],
        tests: [
            {n: 3, stdin: "3", label: "N = 3", expected: treeExpected(3)},
            {n: 0, stdin: "0", label: "N = 0", expected: treeExpected(0)},
            {n: 1, stdin: "1", label: "N = 1", expected: treeExpected(1)},
            {n: 10, stdin: "10", label: "N = 10", expected: treeExpected(10)},
            {n: 100000000, stdin: "100000000", label: "N = 10^8", expected: treeExpected(100000000)}
        ],
        cpp: {
            defaultCode:
                `#include <iostream>
using namespace std;

const long long MOD = 1000000007LL;

long long solve(long long n) {
    // твой код здесь
    return 0;
}`,
            buildHarness: (tests) => `
// ---- автотесты ----
int main() {
    ${tests.map(t => `cout << solve(${t.n}) << "\\n";`).join("\n    ")}
    return 0;
}`
        },
        py: {
            defaultCode:
                `MOD = 10**9 + 7

def solve(n):
    # твой код здесь
    return 0`,
            buildHarness: (tests) => `
# ---- автотесты ----
for _n in ${JSON.stringify(tests.map(t => t.n))}:
    try:
        print(solve(_n))
    except Exception as _e:
        print(f"ERR:{_e}")`
        }
    }
};

let progCurrentLang = "cpp";
let progCurrentVariant = localStorage.getItem("lc_prog_variant") || "vibe";
if (!PROG_VARIANTS[progCurrentVariant]) progCurrentVariant = "vibe";
let progSubmitting = false;
let progSolved = false;

function isProgTask(task) {
    if (!task) return false;
    const t = (task.title || "").toLowerCase();
    return task.day === PROG_DAY
        || task.file_name === "prog"
        || t.includes("програм")
        || t.includes("компилятор")
        || t.includes("могильник")
        || t.includes("вайбик");
}

function progCodeKey(variant, lang) {
    return `lc_prog_code_${variant}_${lang}`;
}

function initProgForTask(task) {
    progSubmitting = false;
    progSolved = false;

    const testsEl = document.getElementById("prog-tests");
    const fb = document.getElementById("prog-feedback");
    if (testsEl) testsEl.innerHTML = "";
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }

    let savedLang = localStorage.getItem("lc_prog_lang");
    if (savedLang !== "cpp" && savedLang !== "py") savedLang = "cpp";
    progCurrentLang = savedLang;

    let savedVariant = localStorage.getItem("lc_prog_variant");
    if (!PROG_VARIANTS[savedVariant]) savedVariant = "vibe";
    progCurrentVariant = savedVariant;

    const sel = document.getElementById("prog-lang-select");
    if (sel) sel.value = progCurrentLang;

    applyProgVariantUI();
    loadProgCode();
    syncProgEditor();
    updateProgButtons();
}

function applyProgVariantUI() {
    const v = PROG_VARIANTS[progCurrentVariant];

    document.querySelectorAll(".variant-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.variant === progCurrentVariant);
        btn.disabled = progSubmitting || progSolved;
    });

    const qEl = document.getElementById("prog-question-text");
    if (qEl) qEl.textContent = v.question;

    const exGrid = document.getElementById("prog-examples-grid");
    if (exGrid) {
        exGrid.innerHTML = v.examples.map((ex, idx) => `
            <div class="prog-example-card">
                <div class="prog-example-title">Пример ${idx + 1}</div>
                <div class="prog-example-body"><code>${ex.input.replace(/\n/g, " ")}</code></div>
            </div>
            <div class="prog-example-card">
                <div class="prog-example-title">Вывод</div>
                <div class="prog-example-body"><code>${ex.output}</code></div>
            </div>
        `).join("");
    }
}

function loadProgCode() {
    const editor = document.getElementById("prog-code");
    if (!editor) return;
    const cfg = PROG_VARIANTS[progCurrentVariant][progCurrentLang];
    const saved = localStorage.getItem(progCodeKey(progCurrentVariant, progCurrentLang));
    editor.value = saved || cfg.defaultCode;
}

function syncProgEditor() {
    const editor = document.getElementById("prog-code");
    const gutter = document.getElementById("prog-gutter");
    if (!editor || !gutter) return;
    localStorage.setItem(progCodeKey(progCurrentVariant, progCurrentLang), editor.value);
    const lines = editor.value.split("\n").length;
    let g = "";
    for (let i = 1; i <= lines; i++) g += i + "\n";
    gutter.textContent = g;
    gutter.scrollTop = editor.scrollTop;
}

function syncProgScroll() {
    const editor = document.getElementById("prog-code");
    const gutter = document.getElementById("prog-gutter");
    if (editor && gutter) gutter.scrollTop = editor.scrollTop;
}

function switchProgLang(lang) {
    if (progSubmitting || progSolved) return;
    if (lang !== "cpp" && lang !== "py") return;

    const editor = document.getElementById("prog-code");
    if (editor) localStorage.setItem(progCodeKey(progCurrentVariant, progCurrentLang), editor.value);

    progCurrentLang = lang;
    localStorage.setItem("lc_prog_lang", lang);
    loadProgCode();
    syncProgEditor();

    const testsEl = document.getElementById("prog-tests");
    const fb = document.getElementById("prog-feedback");
    if (testsEl) testsEl.innerHTML = "";
    if (fb) fb.innerText = "";
}

function switchProgVariant(variant) {
    if (progSubmitting || progSolved) return;
    if (!PROG_VARIANTS[variant]) return;

    const editor = document.getElementById("prog-code");
    if (editor) localStorage.setItem(progCodeKey(progCurrentVariant, progCurrentLang), editor.value);

    progCurrentVariant = variant;
    localStorage.setItem("lc_prog_variant", variant);

    applyProgVariantUI();
    loadProgCode();
    syncProgEditor();

    const testsEl = document.getElementById("prog-tests");
    const fb = document.getElementById("prog-feedback");
    if (testsEl) testsEl.innerHTML = "";
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }
}

function updateProgButtons() {
    const runBtn = document.getElementById("prog-run-btn");
    if (runBtn) runBtn.disabled = progSubmitting || progSolved;
    document.querySelectorAll(".variant-btn").forEach(btn => {
        btn.disabled = progSubmitting || progSolved;
    });
}

async function executeOnUAPI(langName, source, stdin = "", timeoutMs = 3000) {
    try {
        const res = await fetch("https://uapis.cn/api/v1/execution/run", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${UAPI_KEY}`
            },
            body: JSON.stringify({
                language: langName,
                code: source,
                stdin: stdin,
                timeout_ms: timeoutMs
            })
        });

        if (res.status === 429) return {error: "429 Слишком много запросов. Подожди пару секунд."};
        if (!res.ok) return {error: "HTTP " + res.status};

        const data = await res.json();
        if (data.status && data.status !== "success") {
            const err = data.stderr || data.stdout || data.status;
            return {error: String(err).trim()};
        }
        return {stdout: data.stdout || "", stderr: data.stderr || ""};
    } catch (e) {
        return {error: "Повтори еще раз или попробуй позже."};
    }
}

async function executeOnUAPIWithRetry(langName, source, stdin = "", timeoutMs = 3000) {
    for (let attempt = 0; attempt < 3; attempt++) {
        const res = await executeOnUAPI(langName, source, stdin, timeoutMs);
        if (!res.error || !res.error.includes("429")) return res;
        await new Promise(r => setTimeout(r, 1500));
    }
    return {error: "Херли так много запросов!? 429"};
}

async function saveProgSolutionToDb(code, variant) {
    try {
        localStorage.setItem(`lc_prog_solved_day${activeTaskDay}`, `[${variant}] ` + code);
    } catch (e) {
    }

    if (!currentUser || !currentUser.token) return;
    try {
        await sb.rpc("save_task_solution", {
            p_token: currentUser.token,
            p_day: activeTaskDay,
            p_code: `[${variant}]\n` + code
        });
    } catch (e) {
        console.warn("Не удалось сохранить код в БД:", e);
    }
}

function detectFullProgram(code) {
    if (progCurrentLang === "cpp") return /main\s*\(/.test(code);
    if (progCurrentLang === "py") return /input\s*\(|sys\.stdin/.test(code);
    return false;
}

async function checkAllProgTests() {
    if (progSubmitting || progSolved) return;

    const editor = document.getElementById("prog-code");
    const testsEl = document.getElementById("prog-tests");
    const fb = document.getElementById("prog-feedback");
    if (!editor || !testsEl || !fb) return;

    progSubmitting = true;
    updateProgButtons();
    fb.style.color = "var(--text-muted)";
    fb.innerText = "Проверяем...";
    testsEl.innerHTML = "";

    const timeoutMs = progCurrentVariant === "mogi" ? 1000 : 3000;
    const variantCfg = PROG_VARIANTS[progCurrentVariant];
    const langCfg = variantCfg[progCurrentLang];
    const tests = variantCfg.tests;
    const code = editor.value;
    const isFull = detectFullProgram(code);
    const uapiLang = progCurrentLang === "cpp" ? "cpp" : "python";
    let results = [];

    if (isFull) {
        for (let i = 0; i < tests.length; i++) {
            const t = tests[i];
            fb.innerText = `Выполняем тест ${i + 1} из ${tests.length}...`;
            const res = await executeOnUAPIWithRetry(uapiLang, code, t.stdin, timeoutMs);

            if (i < tests.length - 1) await new Promise(r => setTimeout(r, 1100));

            if (res.error) {
                results.push({...t, out: res.error, ok: false});
            } else {
                const outClean = (res.stdout || "").trim().split(/\r?\n/).pop().trim();
                const outNum = Number(outClean);
                results.push({...t, out: outClean || "(пусто)", ok: Number.isFinite(outNum) && outNum === t.expected});
            }
        }
    } else {
        const fullSource = code + "\n" + langCfg.buildHarness(tests);
        const res = await executeOnUAPIWithRetry(uapiLang, fullSource, "", timeoutMs);

        if (res.error) {
            fb.style.color = "#f87171";
            fb.innerText = "Ошибка: " + res.error;
            progSubmitting = false;
            updateProgButtons();
            return;
        }

        const lines = (res.stdout || "").trim().split(/\r?\n/).filter(Boolean);
        if (!lines.length) {
            fb.style.color = "#f87171";
            fb.innerText = "Код ничего не вывел. Проверь, что solve возвращает число.";
            progSubmitting = false;
            updateProgButtons();
            return;
        }

        results = tests.map((t, i) => {
            const line = lines[i];
            if (!line) return {...t, out: "нет ответа", ok: false};
            const outClean = line.trim();
            if (outClean.startsWith("ERR:")) return {...t, out: outClean.slice(4), ok: false};
            const outNum = Number(outClean);
            return {...t, out: outClean, ok: Number.isFinite(outNum) && outNum === t.expected};
        });
    }

    renderProgTestResults(results);

    const allOk = results.every(r => r.ok);
    progSubmitting = false;

    if (allOk) {
        progSolved = true;
        updateProgButtons();
        fb.style.color = "var(--lime)";
        fb.innerText = "🎉 Все 5 тестов пройдены! Сохраняем решение и начисляем награду...";
        if (typeof playVictorySound === "function") playVictorySound();

        await saveProgSolutionToDb(code, progCurrentVariant);

        const ansInput = document.getElementById("task-answer-input");
        if (ansInput) ansInput.value = variantCfg.token;

        setTimeout(() => sendAnswer(), 500);
    } else {
        updateProgButtons();
        const passed = results.filter(r => r.ok).length;
        fb.style.color = "#f87171";
        fb.innerText = `Пройдено тестов: ${passed} из ${results.length}. Попробуй ещё раз.`;
    }
}

function renderProgTestResults(results) {
    const testsEl = document.getElementById("prog-tests");
    if (!testsEl) return;
    testsEl.innerHTML = results.map((r, i) => `
        <div class="prog-test-row ${r.ok ? "ok" : "fail"}">
            <span>Тест ${i + 1}: <b>${r.label}</b></span>
            <span>ожидалось: <b>${r.expected}</b> · получено: <b>${String(r.out)}</b> ${r.ok ? "✅" : "❌"}</span>
        </div>
    `).join("");
}


/* ================= ЛОР / ВИКИ (подстраницы) ================= */
const LORE_ADMINS = ['wafflon4y_', 'ajdarus', 'dam1rka'];

let loreData = [];
let loreCurrentId = 'sb';
let loreSections = [];
let loreCurrentSectionId = null;
let loreEditing = false;
let loreLoaded = false;

function isLoreAdmin() {
    if (!currentUser || !currentUser.nickname) return false;
    return LORE_ADMINS.includes(currentUser.nickname.toLowerCase());
}

async function initLorePage(forceReload = false) {
    if (loreLoaded && !forceReload) return;

    const contentEl = document.getElementById('lore-content');
    if (contentEl) contentEl.innerText = 'Загрузка хронологии...';

    const {data, error} = await sb.rpc('lore_get_all');
    if (error || !data) {
        if (contentEl) contentEl.innerText = 'Не удалось загрузить хронологию.';
        return;
    }

    loreData = data;
    loreLoaded = true;

    if (!loreData.find(p => p.id === loreCurrentId)) {
        loreCurrentId = loreData.length ? loreData[0].id : 'sb';
    }

    renderLoreDropdown();
    await loadLoreSections(loreCurrentId);
    updateLoreAdminUI();
}

async function loadLoreSections(seasonId) {
    const contentEl = document.getElementById('lore-content');
    if (contentEl) contentEl.innerText = 'Загрузка...';

    const {data, error} = await sb.rpc('lore_sections_get', {p_season_id: seasonId});
    loreSections = (!error && Array.isArray(data)) ? data : [];

    if (!loreSections.length) {
        // fallback: если нет подстраниц, используем общий content сезона как одну
        const season = loreData.find(x => x.id === seasonId);
        if (season) {
            loreSections = [{
                id: seasonId + '_fallback',
                season_id: seasonId,
                group_label: 'Общее',
                label: 'Обзор',
                content: season.content || '<p>Текст пока не заполнен.</p>',
                level: 1
            }];
        }
    }

    loreCurrentSectionId = loreSections.length ? loreSections[0].id : null;
    renderLoreTocFromSections();
    renderCurrentLoreSection();
}

function renderLoreDropdown() {
    const menu = document.getElementById('lore-season-menu');
    if (!menu) return;

    menu.innerHTML = loreData.map(p => `
        <div class="lore-season-item ${p.id === loreCurrentId ? 'active' : ''}"
             onclick="selectLoreSeason('${p.id}')">
            ${escapeHtml(p.label)}
        </div>
    `).join('');
}

function toggleLoreDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('lore-season-menu');
    if (menu) menu.classList.toggle('open');
}

async function selectLoreSeason(id) {
    if (loreEditing) {
        if (!confirm('Идут правки. Переключить сезон без сохранения?')) return;
        toggleLoreEdit(false);
    }
    loreCurrentId = id;
    document.getElementById('lore-season-menu').classList.remove('open');
    renderLoreDropdown();
    await loadLoreSections(id);
}

function renderLoreTocFromSections() {
    const tocEl = document.getElementById('lore-toc');
    if (!tocEl) return;

    if (!loreSections.length) {
        tocEl.innerHTML = '';
        return;
    }

    let html = '';
    let lastGroup = null;

    loreSections.forEach(sec => {
        if (sec.group_label !== lastGroup) {
            lastGroup = sec.group_label;
            const firstId = sec.id;
            html += `<div class="lore-toc-group" onclick="selectLoreSection('${firstId}')">${escapeHtml(sec.group_label)}</div>`;
        }

        const subClass = sec.level === 2 ? ' lore-toc-sub' : '';
        const active = sec.id === loreCurrentSectionId ? ' active' : '';

        html += `<div class="lore-toc-item${subClass}${active}" data-id="${sec.id}"
                      onclick="selectLoreSection('${sec.id}')">${escapeHtml(sec.label)}</div>`;
    });

    tocEl.innerHTML = html;
}

function selectLoreSection(sectionId) {
    if (loreEditing) {
        if (!confirm('Ты редактируешь текст. Переключить раздел без сохранения?')) return;
        toggleLoreEdit(false);
    }
    loreCurrentSectionId = sectionId;
    renderLoreTocFromSections();
    renderCurrentLoreSection();
}

function renderCurrentLoreSection() {
    const p = loreData.find(x => x.id === loreCurrentId);
    const sec = loreSections.find(x => x.id === loreCurrentSectionId);

    document.getElementById('lore-title').innerText = p ? (p.title || p.label) : '';

    const contentEl = document.getElementById('lore-content');
    if (contentEl && sec) {
        contentEl.innerHTML = sec.content || '';
        replaceSnowflakes(contentEl);
    }


    // Кнопки Фотоальбом / Карта
    const photosLink = document.getElementById('lore-photos-link');
    const saveLink = document.getElementById('lore-save-link');

    if (photosLink) {
        if (p && p.photos_url) {
            photosLink.href = p.photos_url;
            photosLink.classList.remove('hidden');
        } else {
            photosLink.classList.add('hidden');
        }
    }

    if (saveLink) {
        if (p && p.save_url) {
            saveLink.href = p.save_url;
            saveLink.classList.remove('hidden');
        } else {
            saveLink.classList.add('hidden');
        }
    }

    const imgEl = document.getElementById('lore-info-img');
    if (imgEl && p) imgEl.src = p.info_img || 'sky.png';

    const startEl = document.getElementById('lore-start');
    if (startEl && p) startEl.innerText = p.start_date || '—';

    const finalEl = document.getElementById('lore-final');
    if (finalEl && p) finalEl.innerText = p.final_date || '—';

    const versEl = document.getElementById('lore-versions');
    if (versEl && p) versEl.innerText = p.versions || '—';

    const editImg = document.getElementById('lore-edit-info-img');
    if (editImg && p) editImg.value = p.info_img || '';

    const editStart = document.getElementById('lore-edit-start');
    if (editStart && p) editStart.value = p.start_date || '';

    const editFinal = document.getElementById('lore-edit-final');
    if (editFinal && p) editFinal.value = p.final_date || '';

    const editVers = document.getElementById('lore-edit-versions');
    if (editVers && p) editVers.value = p.versions || '';
}

function updateLoreAdminUI() {
    const bar = document.getElementById('lore-edit-bar');
    const meta = document.getElementById('lore-admin-meta');
    const allowed = isLoreAdmin();

    if (bar) bar.style.display = allowed ? 'flex' : 'none';
    if (meta) meta.style.display = (allowed && loreEditing) ? 'block' : 'none';
}

function toggleLoreEdit(forceState = null) {
    if (!isLoreAdmin()) return;
    loreEditing = (forceState === null) ? !loreEditing : forceState;

    const contentEl = document.getElementById('lore-content');
    const saveBtn = document.getElementById('lore-save-btn');
    const editBtn = document.getElementById('lore-edit-toggle');
    const meta = document.getElementById('lore-admin-meta');

    if (contentEl) {
        contentEl.contentEditable = loreEditing ? 'true' : 'false';
        contentEl.classList.toggle('editing', loreEditing);
    }

    if (saveBtn) saveBtn.style.display = loreEditing ? 'inline-flex' : 'none';
    if (editBtn) editBtn.innerText = loreEditing ? '✖ Отмена' : '✏️ Редактировать';
    if (meta) meta.style.display = (isLoreAdmin() && loreEditing) ? 'block' : 'none';
}

async function compressImageToWebp(file, maxWidth = 1100, quality = 0.78) {
    return new Promise((resolve) => {
        const img = new Image();
        const reader = new FileReader();

        reader.onload = (e) => {
            img.onload = () => {
                let w = img.width;
                let h = img.height;
                if (w > maxWidth) {
                    h = Math.round(h * (maxWidth / w));
                    w = maxWidth;
                }
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                canvas.toBlob((blob) => resolve(blob || file), 'image/webp', quality);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

async function uploadLoreImageFile(file) {
    const compressed = await compressImageToWebp(file);
    const name = `lore_${Date.now()}.webp`;

    const {error} = await sb.storage.from('wiki').upload(name, compressed, {
        contentType: 'image/webp',
        upsert: false
    });

    if (error) {
        console.error(error);
        alert('Ошибка загрузки картинки: ' + error.message);
        return null;
    }

    const {data} = sb.storage.from('wiki').getPublicUrl(name);
    return data.publicUrl;
}

async function uploadLoreContentImage(event) {
    const file = event.target.files[0];
    if (!file) return;

    const status = document.getElementById('lore-status');
    if (status) {
        status.style.color = 'var(--text-muted)';
        status.innerText = 'Сжимаем и загружаем фото...';
    }

    const url = await uploadLoreImageFile(file);
    event.target.value = '';

    if (!url) {
        if (status) {
            status.style.color = '#f87171';
            status.innerText = 'Ошибка загрузки';
        }
        return;
    }

    const contentEl = document.getElementById('lore-content');
    if (contentEl) contentEl.focus();

    const imgHtml = `<p><img src="${url}" alt="Фото из хроники" loading="lazy" decoding="async"></p>`;

    const sel = window.getSelection();
    if (contentEl && sel && sel.rangeCount > 0 && contentEl.contains(sel.anchorNode)) {
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const temp = document.createElement('div');
        temp.innerHTML = imgHtml;
        const node = temp.firstChild;
        range.insertNode(node);
        range.setStartAfter(node);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    } else if (contentEl) {
        contentEl.insertAdjacentHTML('beforeend', imgHtml);
    }

    if (status) {
        status.style.color = 'var(--lime)';
        status.innerText = 'Фото добавлено (WebP)';
        setTimeout(() => {
            if (status) status.innerText = '';
        }, 2500);
    }
}

async function uploadLoreInfoImage(event) {
    const file = event.target.files[0];
    if (!file) return;

    const status = document.getElementById('lore-status');
    if (status) status.innerText = 'Загружаем обложку...';

    const url = await uploadLoreImageFile(file);
    event.target.value = '';

    if (url) {
        document.getElementById('lore-edit-info-img').value = url;
        document.getElementById('lore-info-img').src = url;
        if (status) {
            status.style.color = 'var(--lime)';
            status.innerText = 'Обложка загружена';
            setTimeout(() => {
                if (status) status.innerText = '';
            }, 2000);
        }
    } else if (status) {
        status.style.color = '#f87171';
        status.innerText = 'Ошибка загрузки обложки';
    }
}

async function saveLorePage() {
    if (!isLoreAdmin()) return;

    const status = document.getElementById('lore-status');
    if (status) {
        status.style.color = 'var(--text-muted)';
        status.innerText = 'Сохраняем...';
    }

    const contentHtml = document.getElementById('lore-content').innerHTML;

    // 1. Сохраняем контент текущей подстраницы
    if (loreCurrentSectionId) {
        const {data: secData, error: secErr} = await sb.rpc('lore_section_save', {
            p_token: currentUser.token,
            p_id: loreCurrentSectionId,
            p_content: contentHtml
        });

        if (secErr || !secData || secData.status !== 'ok') {
            if (status) {
                status.style.color = '#f87171';
                status.innerText = (secData && secData.msg) || 'Ошибка сохранения раздела';
            }
            return;
        }

        const sec = loreSections.find(x => x.id === loreCurrentSectionId);
        if (sec) sec.content = contentHtml;
    }

    // 2. Сохраняем метаданные сезона (обложка/даты)
    const p = loreData.find(x => x.id === loreCurrentId);
    if (p) {
        const infoImg = document.getElementById('lore-edit-info-img').value.trim();
        const start = document.getElementById('lore-edit-start').value.trim();
        const final = document.getElementById('lore-edit-final').value.trim();
        const versions = document.getElementById('lore-edit-versions').value.trim();

        await sb.rpc('lore_save', {
            p_token: currentUser.token,
            p_id: loreCurrentId,
            p_title: p.title,
            p_content: p.content || '',
            p_info_img: infoImg,
            p_start: start,
            p_final: final,
            p_versions: versions
        });

        p.info_img = infoImg;
        p.start_date = start;
        p.final_date = final;
        p.versions = versions;
    }

    if (status) {
        status.style.color = 'var(--lime)';
        status.innerText = '✅ Сохранено!';
        setTimeout(() => {
            if (status) status.innerText = '';
        }, 2500);
    }

    toggleLoreEdit(false);
    renderCurrentLoreSection();
}

function toggleLoreToc() {
    const wrap = document.getElementById('lore-toc-wrap');
    if (wrap) wrap.classList.toggle('collapsed');
}

// Закрытие выпадающего списка сезонов
document.addEventListener('click', (e) => {
    const dd = document.getElementById('lore-season-dd');
    const menu = document.getElementById('lore-season-menu');
    if (dd && menu && !dd.contains(e.target)) {
        menu.classList.remove('open');
    }
});

function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, s => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[s]));
}

/* ================= УВЕДОМЛЕНИЯ / ПОЧТА ================= */
let userNotifications = [];

async function processPendingPromo() {
    if (!currentUser || !currentUser.token) return;
    const code = localStorage.getItem('lc_pending_promo');
    if (!code) return;

    const {data, error} = await sb.rpc('promo_register', {
        p_token: currentUser.token,
        p_code: code
    });

    // Транзиентная ошибка сети — код НЕ удаляем, попробуем позже
    if (error || !data) {
        console.warn('promo_register failed:', error);
        return;
    }

    // Сессия истекла — тоже НЕ удаляем, применим после перелогина
    if (data.status === 'error' && (data.msg || '').includes('Сессия')) {
        return;
    }

    // Терминальные статусы — код можно удалить
    localStorage.removeItem('lc_pending_promo');

    if (data.status === 'ok') {
        showToast(`Промо активирован! +${data.reward ?? 0} ❄️`);
    } else if (data.status === 'already_claimed') {
        showToast('Этот промо уже получен', 'error');
    } else if (data.status === 'already_registered') {
        showToast('Промо уже ждёт тебя в почте');
    } else {
        showToast(data.msg || 'Промо-код недействителен', 'error');
    }

    await loadNotifications();
}

let notifLoading = false;

async function loadNotifications() {
    if (notifLoading) return;
    if (!currentUser || !currentUser.token) {
        userNotifications = [];
        renderNotifications();
        return;
    }

    notifLoading = true;
    try {
        const {data, error} = await sb.rpc('notifications_get', {
            p_token: currentUser.token
        });

        if (error || !data || data.status !== 'ok') {
            // При ошибке не затираем уже загруженный список
            if (!userNotifications.length) renderNotifications();
            return;
        }

        userNotifications = data.notifications || [];
        renderNotifications();
    } finally {
        notifLoading = false;
    }
}

function renderNotifications() {
    const listEl = document.getElementById('notif-list');
    const badgeEl = document.getElementById('notif-badge');
    if (!listEl) return;

    const unclaimed = userNotifications.filter(n => !n.is_claimed).length;
    if (badgeEl) {
        badgeEl.innerText = unclaimed;
        badgeEl.style.display = unclaimed > 0 ? 'flex' : 'none';
    }

    if (!userNotifications.length) {
        listEl.innerHTML = '<div class="notif-empty">Пока нет уведомлений.</div>';
        return;
    }

    listEl.innerHTML = userNotifications.map(n => {
        const isFortune = n.type === 'fortune';
        const btnLabel = isFortune ? '🍪 Съесть' : 'Забрать';
        const rewardHtml = n.reward > 0 ? ` (+${n.reward} ❄️)` : '';

        return `
            <div class="notif-item ${n.is_claimed ? 'claimed' : 'unclaimed'}">
                <div class="notif-title">${escapeHtml(n.title)}${rewardHtml}</div>
                <div class="notif-body">${escapeHtml(n.body)}</div>
                <div class="notif-actions">
                    ${n.is_claimed
            ? `<span class="notif-claimed-label">${isFortune ? '✅ Съедено' : '✅ Получено'}</span>`
            : `<button class="notif-claim-btn" onclick="claimNotification(${n.id}, this)">${btnLabel}</button>`
        }
                </div>
            </div>
        `;
    }).join('');

    replaceSnowflakes(listEl);
}

async function claimNotification(id, btnEl) {
    if (!currentUser || !currentUser.token) return;
    if (btnEl) btnEl.disabled = true;

    const {data, error} = await sb.rpc('notification_claim', {
        p_token: currentUser.token,
        p_id: id
    });

    if (error || !data || data.status !== 'ok') {
        showToast((data && data.msg) || 'Не удалось получить награду', 'error');
        if (btnEl) btnEl.disabled = false;
        return;
    }

    if (typeof data.balance === 'number') {
        applyBalance(data.balance);
    }

    if (data.type === 'fortune' && data.fortune) {
        alert(`🍪 Предсказание:\n\n«${data.fortune}»`);
    }

    await loadNotifications();
}

function toggleNotifMenu(e) {
    if (e) e.stopPropagation();
    const panel = document.getElementById('notif-panel');
    const overlay = document.getElementById('notif-overlay');
    if (!panel || !overlay) return;

    const willOpen = !panel.classList.contains('open');
    panel.classList.toggle('open', willOpen);
    overlay.classList.toggle('open', willOpen);

    if (willOpen) {
        if (!currentUser) {
            openModal('auth-modal');
            panel.classList.remove('open');
            overlay.classList.remove('open');
            return;
        }
        loadNotifications();
    }
}

function closeNotifMenu() {
    const panel = document.getElementById('notif-panel');
    const overlay = document.getElementById('notif-overlay');
    if (panel) panel.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

/* ================= ЗАДАНИЕ 31 ДЕКАБРЯ: МАДАГАСКАР ================= */
const PENGUIN_DAY = 31;
const PENGUIN_ANSWER = "пингвины-сыты";
const PENGUIN_MAX_ATTEMPTS = 3;

const PENGUIN_GUESTS = [
    {id: "shkipper", name: "Шкипер", emoji: "🐧"},
    {id: "kowalski", name: "Ковальски", emoji: "🧠"},
    {id: "rico", name: "Рико", emoji: "💥"},
    {id: "ryadovoy", name: "Рядовой", emoji: "🎀"},
    {id: "gloria", name: "Глория", emoji: "🦛"},
    {id: "alex", name: "Алекс", emoji: "🦁"},
    {id: "marty", name: "Марти", emoji: "🦓"},
    {id: "julian", name: "Король Джулиан", emoji: "👑"},
    {id: "moris", name: "Морис", emoji: "🧐"},
    {id: "mort", name: "Морт", emoji: "😜"}
];

// Индексы 0..9 = стулья №1..№10 по часовой стрелке
const PENGUIN_SOLUTION = [
    "shkipper", // 1
    "kowalski", // 2
    "rico",     // 3
    "ryadovoy", // 4
    "gloria",   // 5
    "alex",     // 6
    "marty",    // 7
    "julian",   // 8
    "moris",    // 9
    "mort"      // 10
];

const PENGUIN_CLUES = [
    "Шкипер — главный, он всегда сидит на стуле №1 (во главе стола).",
    "Алекс не выносит суеты, поэтому садится строго напротив Шкипера.",
    "Ковальски любит сидеть по правую руку (по часовой стрелке) от Шкипера.",
    "Марти обожает смотреть в глаза Ковальски — садится ровно напротив него.",
    "Рико и Рядовой неразлучны: оба сидят сразу после Ковальски по часовой стрелке, причём Рико — первым.",
    "Король Джулиан требует трон напротив Рико.",
    "Морис должен присматривать за Рядовым и садится напротив него.",
    "Глория садится между Рядовым и Алексом.",
    "Морт — тот самый «прилипала», который всегда рядом со Шкипером, но с другой стороны (не там, где Ковальски)."
];

let pengState = null;

function isPenguinTask(task) {
    if (!task) return false;
    const t = (task.title || "").toLowerCase();
    return task.day === PENGUIN_DAY
        || task.file_name === "penguin"
        || t.includes("трапез")
        || t.includes("мадагаскар");
}

function pengStorageKey(day) {
    return `lc_peng_${currentUser ? currentUser.nickname : "guest"}_${day}`;
}

function loadPengProgress(day) {
    try {
        const raw = localStorage.getItem(pengStorageKey(day));
        if (raw) {
            const p = JSON.parse(raw);
            if (p && typeof p.attemptsLeft === "number") return p;
        }
    } catch (e) {
    }
    return {attemptsLeft: PENGUIN_MAX_ATTEMPTS, solved: false};
}

function savePengProgress() {
    if (!pengState) return;
    try {
        localStorage.setItem(pengStorageKey(pengState.day), JSON.stringify({
            attemptsLeft: pengState.attemptsLeft,
            solved: pengState.solved
        }));
    } catch (e) {
    }
}

function initPenguinForTask(task) {
    const progress = loadPengProgress(task.day);
    pengState = {
        day: task.day,
        attemptsLeft: progress.attemptsLeft,
        solved: !!progress.solved,
        seats: Array(10).fill(null),
        pool: PENGUIN_GUESTS.map(g => g.id),
        selectedId: null,
        dragId: null
    };

    const fb = document.getElementById("peng-feedback");
    if (fb) {
        fb.innerText = "";
        fb.style.color = "";
    }

    if (pengState.solved) {
        if (fb) {
            fb.style.color = "var(--lime)";
            fb.innerText = "🎉 Ты уже успешно рассадил всех гостей!";
        }
    } else if (pengState.attemptsLeft <= 0) {
        if (fb) {
            fb.style.color = "#f87171";
            fb.innerText = "❌ Попытки закончились! Трапеза сорвана.";
        }
    }

    renderPenguinClues();
    renderPenguinBoard();
}

function renderPenguinClues() {
    const el = document.getElementById("peng-clues");
    if (!el) return;
    el.innerHTML = PENGUIN_CLUES.map(c => `<li>${escapeHtml(c)}</li>`).join("");
}

function getPengGuest(id) {
    return PENGUIN_GUESTS.find(g => g.id === id) || null;
}

function renderPenguinBoard() {
    if (!pengState) return;

    const attemptsEl = document.getElementById("peng-attempts");
    if (attemptsEl) attemptsEl.innerText = String(Math.max(0, pengState.attemptsLeft));

    const btn = document.getElementById("peng-start-btn");
    if (btn) {
        btn.disabled = pengState.solved || pengState.attemptsLeft <= 0;
        btn.style.opacity = btn.disabled ? "0.5" : "";
        btn.style.cursor = btn.disabled ? "not-allowed" : "pointer";
    }

    const seatsEl = document.getElementById("peng-seats");
    if (seatsEl) {
        seatsEl.innerHTML = "";
        for (let i = 0; i < 10; i++) {
            const guestId = pengState.seats[i];
            const guest = guestId ? getPengGuest(guestId) : null;
            const seat = document.createElement("div");
            seat.className = "peng-seat" + (i === 0 ? " main-seat" : "") + (guest ? " filled" : "");
            seat.style.setProperty("--i", String(i));
            seat.dataset.seat = String(i);

            seat.innerHTML = `
                <div class="peng-seat-num">Стул №${i + 1}${i === 0 ? " ⭐" : ""}</div>
                ${guest
                ? `<div class="peng-seat-occupant"><span class="peng-seat-emoji">${guest.emoji}</span> ${escapeHtml(guest.name)}</div>`
                : `<div class="peng-seat-occupant" style="opacity:.55;">Пусто</div>`
            }
            `;

            seat.ondragover = (e) => {
                if (pengState.solved || pengState.attemptsLeft <= 0) return;
                e.preventDefault();
                seat.classList.add("drag-over");
            };
            seat.ondragleave = () => seat.classList.remove("drag-over");
            seat.ondrop = (e) => onPengDropSeat(e, i);
            seat.onclick = () => onPengSeatClick(i);

            if (guest && !pengState.solved && pengState.attemptsLeft > 0) {
                seat.draggable = true;
                seat.ondragstart = (e) => onPengDragStart(e, guestId);
            }

            seatsEl.appendChild(seat);
        }
    }

    const poolEl = document.getElementById("peng-pool");
    if (poolEl) {
        poolEl.innerHTML = "";
        if (!pengState.pool.length) {
            poolEl.innerHTML = `<span style="font-size:12px;color:var(--text-muted);">Все гости уже за столом</span>`;
        } else {
            pengState.pool.forEach(id => {
                const g = getPengGuest(id);
                if (!g) return;
                const card = document.createElement("div");
                card.className = "peng-card" + (pengState.selectedId === id ? " selected" : "");
                card.draggable = !(pengState.solved || pengState.attemptsLeft <= 0);
                card.innerHTML = `<span>${g.emoji}</span><span>${escapeHtml(g.name)}</span>`;
                card.ondragstart = (e) => onPengDragStart(e, id);
                card.onclick = (e) => {
                    e.stopPropagation();
                    onPengPoolClick(id);
                };
                poolEl.appendChild(card);
            });
        }
    }

    if (pengState.selectedId) {
        document.querySelectorAll(".peng-seat").forEach(s => s.classList.add("selected-target"));
    }

    replaceSnowflakes(document.getElementById("task-penguin-wrap"));
}

function onPengDragStart(e, id) {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) {
        e.preventDefault();
        return;
    }
    pengState.dragId = id;
    pengState.selectedId = id;
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
}

function onPengDragOver(e) {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const pool = document.getElementById("peng-pool");
    if (pool) pool.classList.add("drag-over");
}

function onPengDropSeat(e, seatIdx) {
    e.preventDefault();
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    const id = e.dataTransfer.getData("text/plain") || pengState.dragId;
    pengState.dragId = null;
    if (id) placePenguinAtSeat(id, seatIdx);
}

function onPengDropPool(e) {
    e.preventDefault();
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    const pool = document.getElementById("peng-pool");
    if (pool) pool.classList.remove("drag-over");
    const id = e.dataTransfer.getData("text/plain") || pengState.dragId;
    pengState.dragId = null;
    if (id) returnPenguinToPool(id);
}

function onPengPoolClick(id) {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    pengState.selectedId = pengState.selectedId === id ? null : id;
    renderPenguinBoard();
}

function onPengSeatClick(seatIdx) {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;

    const occupantId = pengState.seats[seatIdx];

    if (!pengState.selectedId) {
        if (occupantId) {
            pengState.selectedId = occupantId;
            renderPenguinBoard();
        }
        return;
    }

    placePenguinAtSeat(pengState.selectedId, seatIdx);
}

function placePenguinAtSeat(guestId, seatIdx) {
    if (!pengState || !guestId) return;

    const prevSeatIdx = pengState.seats.indexOf(guestId);
    const displacedId = pengState.seats[seatIdx];

    pengState.pool = pengState.pool.filter(id => id !== guestId);

    if (prevSeatIdx !== -1 && prevSeatIdx !== seatIdx) {
        if (displacedId) {
            pengState.seats[prevSeatIdx] = displacedId;
        } else {
            pengState.seats[prevSeatIdx] = null;
        }
    } else if (displacedId && displacedId !== guestId) {
        if (!pengState.pool.includes(displacedId)) {
            pengState.pool.push(displacedId);
        }
    }

    pengState.seats[seatIdx] = guestId;
    pengState.selectedId = null;

    const seatedSet = new Set(pengState.seats.filter(Boolean));
    pengState.pool = pengState.pool.filter(id => !seatedSet.has(id));

    renderPenguinBoard();
}

function returnPenguinToPool(guestId) {
    if (!pengState || !guestId) return;
    const seatIdx = pengState.seats.indexOf(guestId);
    if (seatIdx !== -1) pengState.seats[seatIdx] = null;
    if (!pengState.pool.includes(guestId)) pengState.pool.push(guestId);
    pengState.selectedId = null;
    renderPenguinBoard();
}

function resetPenguinBoard() {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    pengState.seats = Array(10).fill(null);
    pengState.pool = PENGUIN_GUESTS.map(g => g.id);
    pengState.selectedId = null;
    const fb = document.getElementById("peng-feedback");
    if (fb) {
        fb.innerText = "Рассадка сброшена. Попробуй ещё!";
        fb.style.color = "var(--text-muted)";
    }
    renderPenguinBoard();
}

function checkPenguinFeast() {
    if (!pengState || pengState.solved || pengState.attemptsLeft <= 0) return;
    const fb = document.getElementById("peng-feedback");

    const emptySeats = pengState.seats.filter(x => !x).length;
    if (emptySeats > 0) {
        if (fb) {
            fb.style.color = "var(--gold, #facc15)";
            fb.innerText = `Сначала рассади всех гостей! Свободных стульев: ${emptySeats}.`;
        }
        return;
    }

    let ok = true;
    for (let i = 0; i < 10; i++) {
        if (pengState.seats[i] !== PENGUIN_SOLUTION[i]) {
            ok = false;
            break;
        }
    }

    if (ok) {
        pengState.solved = true;
        savePengProgress();
        renderPenguinBoard();

        if (fb) {
            fb.style.color = "var(--lime)";
            fb.innerText = "🎉 Все довольны рассадкой! Гости сыты и счастливы!";
        }
        if (typeof playVictorySound === "function") playVictorySound();

        const answerInput = document.getElementById("task-answer-input");
        if (answerInput) answerInput.value = PENGUIN_ANSWER;
        setTimeout(() => sendAnswer(), 350);
    } else {
        pengState.attemptsLeft--;
        savePengProgress();

        if (typeof playErrorSound === "function") playErrorSound();

        pengState.seats = Array(10).fill(null);
        pengState.pool = PENGUIN_GUESTS.map(g => g.id);
        pengState.selectedId = null;
        renderPenguinBoard();

        if (fb) {
            if (pengState.attemptsLeft <= 0) {
                fb.style.color = "#f87171";
                fb.innerText = "❌ Кто-то остался недоволен, и попытки закончились! Трапеза сорвана.";
            } else {
                fb.style.color = "#f87171";
                fb.innerText = `❌ Кто-то остался недоволен! Осталось попыток: ${pengState.attemptsLeft}. Расставляем заново.`;
            }
        }
    }
}