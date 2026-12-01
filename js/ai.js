class DotaAI {
    constructor() {
        this.iconUrl = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/';
        this.itemUrl = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/';
        this.hfModel = 'mistralai/Mistral-7B-Instruct-v0.3';
        this.hfUrl = 'https://api-inference.huggingface.co/models/' + this.hfModel;
        this.hfToken = localStorage.getItem('hf_token') || '';

        this.itemNames = {
            'bfury':'Battle Fury','manta':'Manta Style','abyssal_blade':'Abyssal Blade',
            'butterfly':'Butterfly','black_king_bar':'BKB','blade_mail':'Blade Mail',
            'blink':'Blink Dagger','heart':'Heart','crimson_guard':'Crimson Guard',
            'pipe':'Pipe','ultimate_scepter':"Aghanim's",'aghanims_shard':"Aghanim's Shard",
            'force_staff':'Force Staff','glimmer_cape':'Glimmer Cape','guardian_greaves':'Guardian Greaves',
            'aether_lens':'Aether Lens','dragon_lance':'Dragon Lance','hurricane_pike':'Hurricane Pike',
            'assault':'Assault','skadi':'Eye of Skadi','diffusal':'Diffusal Blade',
            'bloodstone':'Bloodstone','sphere':"Linken's",'orchid':'Orchid',
            'daedalus':'Daedalus','desolator':'Desolator','satanic':'Satanic','shivas':"Shiva's",
            'refresher':'Refresher','octarine_core':'Octarine','sheepstick':'Scythe',
            'mkb':'MKB','silver_edge':'Silver Edge','bloodthorn':'Bloodthorn',
            'travel_boots':'BoT','phase_boots':'Phase','power_treads':'Treads',
            'arcane_boots':'Arcane','tranquil_boots':'Tranquil','maelstrom':'Maelstrom','radiance':'Radiance'
        };

        this.slangDictionary = {
            'пудж':'Pudge','пуджа':'Pudge','пуджу':'Pudge','хук':'Pudge','крюк':'Pudge','мясник':'Pudge',
            'инвокер':'Invoker','инва':'Invoker','джагер':'Juggernaut','джаггернаут':'Juggernaut','джаг':'Juggernaut',
            'антимаг':'Anti-Mage','ам':'Anti-Mage','цмка':'Crystal Maiden','кристалка':'Crystal Maiden','майка':'Crystal Maiden',
            'акс':'Axe','топор':'Axe','снайпер':'Sniper','сн':'Sniper','сф':'Shadow Fiend','nevermore':'Shadow Fiend',
            'па':'Phantom Assassin','фантик':'Phantom Assassin','фантомка':'Phantom Assassin','войд':'Faceless Void','фв':'Faceless Void',
            'вр':'Windranger','винда':'Windranger','квопа':'Queen of Pain','зевс':'Zeus','фурион':"Nature's Prophet",'натура':"Nature's Prophet",
            'сторм':'Storm Spirit','морф':'Morphling','терра':'Terrorblade','тб':'Terrorblade','баратрум':'Spirit Breaker',
            'лик':'Lycan','волк':'Lycan','друид':'Lone Druid','магнус':'Magnus','энигма':'Enigma','ур':'Ursa','медведь':'Ursa',
            'лич':'Lich','лион':'Lion','шаман':'Shadow Shaman','рубик':'Rubick','бкб':'black_king_bar','блинк':'blink',
            'аганим':'ultimate_scepter','даэдалус':'daedalus','криты':'daedalus','баттерфляй':'butterfly','бабочка':'butterfly',
            'бф':'bfury','маэлстром':'maelstrom','радианс':'radiance','глиммер':'glimmer_cape','форс':'force_staff',
            'сайз':'sheepstick','хекс':'sheepstick','харт':'heart','блейд мейл':'blade_mail','линкен':'sphere',
            'фарм':'фарм','голда':'золото','деньги':'золото','ластхит':'ластхит','лх':'ластхит','денай':'денай',
            'пуш':'пуш','ганг':'ганг','ганк':'ганг','тимфайт':'тимфайт','файт':'тимфайт','драка':'тимфайт',
            'смок':'смок','дым':'смок','варды':'варды','рошан':'рошан','рош':'рошан','руны':'руны',
            'керри':'керри','саппорт':'саппорт','сап':'саппорт','мид':'мид','оффлейн':'оффлейн',
            '4ка':'софт саппорт','5ка':'хард саппорт','ммр':'ммр','рейтинг':'ммр','ранг':'ммр',
            'тильт':'тильт','фид':'фид','нуб':'нуб','смурф':'смурф','мета':'мета','патч':'мета','нерф':'нерф','бафф':'бафф'
        };

        this.knowledgeBase = {
            'новичок':'🎯 Для новичков: Джаггернаут, Кристал Мейден, Акс, Снайпер, Рейт Кинг, Лич.',
            'ммр':'📊 ММР: калибровка 10 игр, +25/-25. Ранги: Херальд → Страж → Крестоносец → Архонт → Легенда → Древний → Божественный → Бессмертный.',
            'фарм':'💰 Фарм: ластхит, Battle Fury/Maelstrom/Radiance, нейтралы между волнами, ТП для ротаций.',
            'роль':'🎭 Роли: 1️⃣ Керри 2️⃣ Мид 3️⃣ Оффлейн 4️⃣ Софт саппорт 5️⃣ Хард саппорт.',
            'варды':'👁️ Observer (видимость), Sentry (детект инвиза). Ставь на рунах, Рошане, входах в лес.',
            'рошан':'🐉 Рошан: спавн 15 мин, Aegis. Возрождение 8-11 мин. С 3 убийства — Cheese.',
            'руны':'✨ Руны: Bounty (золото, каждые 3 мин), Power (Double Damage, Haste, Invis, Regen — каждые 2 мин с 6:00).',
            'смок':'💨 Smoke — невидимость команды 45 сек, 50 голды. Ломается на 1025 от врага.',
            'тп':'📜 TP — телепорт к зданию, 100 голды, каст 3 сек. Всегда носи!',
            'тимфайт':'⚔️ Тимфайты: инициатор первым, фокус саппортов/керри, BKB вовремя.',
            'лейнинг':'📍 Лейнинг: контролируй равновесие крипов, денай своих, харась врага, смотри миникарту.',
            'тильт':'😤 Тильт: перерыв после 2 поражений подряд. Не играй в плохом настроении.',
            'реплей':'📹 Реплеи: анализируй смерти, позиционирование, пропущенные возможности.',
            'контр':'🔄 Контрпики: против инвиза — Sentry/Gem, против магии — BKB/Pipe, против физов — Ghost/Shiva.',
            'пик':'📋 Пик: баланс ролей, контроль инициации, сейв для керри, не 5 керри в команде.'
        };

        this.synonyms = {'нович':'новичок','начинающ':'новичок','голда':'золото','шмот':'предмет','итем':'предмет'};
    }

    processSlang(question) {
        const words = question.toLowerCase().split(/\s+/);
        return words.map(w => {
            const clean = w.replace(/[.,!?;:]/g, '');
            return this.slangDictionary[clean] || clean;
        }).join(' ');
    }

    renderItems(items) {
        if (!items || !items.length) return '';
        let html = '<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">';
        items.forEach(item => {
            const name = this.itemNames[item] || item.replace(/_/g, ' ');
            html += `<div style="text-align:center;width:65px">
                <img src="${this.itemUrl}${item}.png" style="width:50px;height:38px;object-fit:contain;background:#1a1a1a;border-radius:6px;border:1px solid #2e2e2e" onerror="this.parentElement.style.display='none'">
                <div style="font-size:10px;color:#a3a3a3;margin-top:4px;line-height:1.2">${name}</div>
            </div>`;
        });
        return html + '</div>';
    }

    formatHeroAnswer(hero) {
        const iconUrl = this.iconUrl + hero.icon + '.png';
        const attrRu = {Strength:'Сила',Agility:'Ловкость',Intelligence:'Интеллект',Universal:'Универсальный'};
        const diffRu = {Easy:'Легко',Medium:'Средне',Hard:'Сложно','Very Hard':'Очень сложно'};
        let metaBlock = '';
        if (typeof getHeroStats === 'function') {
            const s = getHeroStats(hero);
            if (s) {
                metaBlock = '<br>📈 <strong>Мета:</strong> паблик ' + (typeof pct==='function'?pct(s.pub_win):'—') +
                            ' · просцена ' + (typeof pct==='function'?pct(s.pro_win):'—');
                if (s.items) metaBlock += this.renderItems(s.items);
            }
        }
        return '<div style="display:flex;align-items:center;gap:15px;margin-bottom:10px">' +
            '<img src="' + iconUrl + '" style="width:100px;height:56px;object-fit:cover;border-radius:8px;border:2px solid #ff6b2c" onerror="this.style.display=\'none\'">' +
            '<div><strong>' + hero.name + '</strong> (' + hero.ru + ')<br>⚔️ ' + attrRu[hero.attr] +
            ' · 🎯 ' + hero.role + ' · ⭐ ' + diffRu[hero.difficulty] + '</div></div>' +
            (metaBlock || '<br>💡 Нажми «🔄 Обновить мету» для винрейтов.');
    }

    // 🧠 ЗАПРОС К НЕЙРОСЕТИ MISTRAL-7B
    async askNeuralNetwork(question) {
        if (!this.hfToken) return null;

        const hero = (typeof findHero === 'function') ? findHero(question.toLowerCase()) : null;
        const heroContext = hero ? `\nКонтекст: пользователь спрашивает про героя ${hero.name} (${hero.ru}, ${hero.role}, сложность ${hero.difficulty}).` : '';

        const systemPrompt = `Ты — эксперт по игре Dota 2. Отвечай на русском языке, кратко и по делу. Используй эмодзи. Если спрашивают про предметы — перечисли их названия.${heroContext}`;

        try {
            const response = await fetch(this.hfUrl, {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer ' + this.hfToken,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    inputs: `<s>[INST] ${systemPrompt}\n\nВопрос: ${question} [/INST]`,
                    parameters: {
                        max_new_tokens: 250,
                        temperature: 0.7,
                        return_full_text: false,
                        do_sample: true
                    },
                    options: { wait_for_model: true }
                })
            });

            if (!response.ok) {
                console.warn('HF API error:', response.status);
                return null;
            }

            const data = await response.json();
            if (Array.isArray(data) && data[0] && data[0].generated_text) {
                return data[0].generated_text.trim();
            }
            return null;
        } catch (e) {
            console.warn('Neural network error:', e);
            return null;
        }
    }

    // ЛОКАЛЬНЫЙ ОТВЕТ (FALLBACK)
    getLocalAnswer(finalQ, lowerQ) {
        const metaKeys = ['мета','meta','патч','patch','топ героев','сильные герои','актуальн','какой винрейт','винрейт у персонажей','винрейт героев','топ по винрейту','лучшие герои','персонажей','у всех','у героев'];
        if (metaKeys.some(k => lowerQ.includes(k))) {
            if (typeof getMetaByAttribute === 'function') {
                const ans = getMetaByAttribute();
                if (ans) return ans;
            }
        }

        const winKeys = ['винрейт','winrate','win rate','процент побед'];
        if (winKeys.some(k => lowerQ.includes(k))) {
            if (typeof getWinrateAnswer === 'function') {
                const ans = getWinrateAnswer(finalQ);
                if (ans) return ans;
            }
        }

        for (const [key, answer] of Object.entries(this.knowledgeBase)) {
            if (finalQ.includes(key)) return answer;
        }

        const heroMention = (typeof findHero === 'function') ? findHero(finalQ) : null;
        if (heroMention) return this.formatHeroAnswer(heroMention);

        if (lowerQ.includes('как') && (lowerQ.includes('играть') || lowerQ.includes('начать'))) {
            return '🎮 Основы: 1) Фарми 2) Покупай предметы 3) Тимфайты 4) Ломай башни. Спроси о герое или механике!';
        }

        return null;
    }

    // ГЛАВНАЯ ФУНКЦИЯ ОТВЕТА
    async getAnswer(question) {
        const processed = this.processSlang(question);
        const lowerQ = processed.toLowerCase();
        let finalQ = lowerQ;
        for (const [syn, orig] of Object.entries(this.synonyms)) {
            if (lowerQ.includes(syn)) finalQ += ' ' + orig;
        }

        // 1. Билды — всегда локально
        const isBuild = lowerQ.includes('билд') || lowerQ.includes('предметы') || lowerQ.includes('что купить') || lowerQ.includes('сборк');
        if (isBuild) {
            const hero = (typeof findHero === 'function') ? findHero(finalQ) : null;
            if (hero) {
                const s = (typeof getHeroStats === 'function') ? getHeroStats(hero) : null;
                if (s && s.items) {
                    return `🛒 <strong>Лучшая сборка на ${hero.name} (${hero.ru}):</strong>` + this.renderItems(s.items) +
                        '<br><br>💡 <em>Нажми на карточку героя в списке для подробной статистики!</em>';
                }
                return `🛒 <strong>${hero.name}</strong>: начало — ветки, фласки, танго; мидгейм — по роли; лейт — BKB против магии, Shiva против физов.`;
            }
            return '🛒 Укажи героя! Например: "билд на Пуджа" или "что купить на цмку"';
        }

        // 2. Пробуем нейросеть
        if (this.hfToken) {
            const neuralAnswer = await this.askNeuralNetwork(processed);
            if (neuralAnswer) return neuralAnswer;
        }

        // 3. Fallback на локальную базу
        const localAnswer = this.getLocalAnswer(finalQ, lowerQ);
        if (localAnswer) return localAnswer;

        // 4. Если токена нет
        if (!this.hfToken) {
            return '🤖 Нейросеть не подключена. Нажми **⚙️ Настройки ИИ** в шапке чата и вставь токен Hugging Face (бесплатно на huggingface.co). А пока могу ответить на вопросы из базы — попробуй "Расскажи про Пуджа", "Как фармить?", "Роли в Доте".';
        }

        return '🤔 Попробуй спросить:<br>• "Билд на Пуджа"<br>• "Какая сейчас мета?"<br>• "Винрейт Инвокера"<br>• "Расскажи про Джаггернаута"<br>• "Что такое БКБ?"<br>• "Как фармить?"';
    }

    isNeuralEnabled() {
        return !!this.hfToken;
    }
}

const dotaAI = new DotaAI();
