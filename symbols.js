'use strict';

// Standardized ISO 3758 / GINETEX care symbols with US dot/temp equivalences.
// Pure inline SVG generator — zero external assets, uniform stroke weight.
(() => {
  const S = 'stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"';

  function tub(inner, bars = 0) {
    const b1 = bars >= 1 ? '<path d="M16 51.5 H48" ' + S + '/>' : '';
    const b2 = bars >= 2 ? '<path d="M18 57 H46" ' + S + '/>' : '';
    return (
      '<path d="M9 17 L14.5 44.5 Q15 46.5 17.5 46.5 H46.5 Q49 46.5 49.5 44.5 L55 17" ' + S + '/>' +
      '<path d="M11 22.5 Q16.2 19 21.5 22.5 T32 22.5 T42.5 22.5 T53 22.5" ' + S + ' stroke-width="2.2"/>' +
      inner + b1 + b2
    );
  }

  function tubTemp(label, bars = 0) {
    return tub(
      '<text x="32" y="40.5" text-anchor="middle" fill="currentColor" ' +
      'font-family="system-ui,-apple-system,sans-serif" font-size="14.5" font-weight="700" ' +
      'letter-spacing="-0.4">' + label + '</text>',
      bars
    );
  }

  function handInTub() {
    return tub(
      '<path d="M24 38 V23 C24 21 26.8 21 26.8 23 V30 ' +
      'M26.8 21 C26.8 19 29.8 19 29.8 21 V29 ' +
      'M29.8 21 C29.8 19 32.8 19 32.8 21 V29 ' +
      'M32.8 23 C32.8 21 35.8 21 35.8 23 V32.5 ' +
      'L38.2 29.5 C39.5 28 41.5 29.5 40.3 31.3 L36.2 38.2 ' +
      'C34.5 41 29.5 41.5 26.5 40 C24.8 39.2 24 38.6 24 38 Z" ' +
      'stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    );
  }

  function cross(x1 = 10, y1 = 12, x2 = 54, y2 = 52) {
    return '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + ' M' + x2 + ' ' + y1 + ' L' + x1 + ' ' + y2 + '" ' + S + ' stroke-width="2.8"/>';
  }

  function triangle(inner = '') {
    return '<path d="M32 10 L55 51 H9 Z" ' + S + '/>' + inner;
  }

  function square(inner = '', bars = 0) {
    const b1 = bars >= 1 ? '<path d="M14 55.5 H50" ' + S + '/>' : '';
    const b2 = bars >= 2 ? '<path d="M17 60.5 H47" ' + S + '/>' : '';
    return '<rect x="11" y="9" width="42" height="42" rx="2" ' + S + '/>' + inner + b1 + b2;
  }

  function shadeCorner() {
    return '<path d="M11 23 L25 9 M11 33 L35 9" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>';
  }

  function circleDots(count) {
    const base = '<circle cx="32" cy="30" r="15.5" ' + S + '/>';
    if (count === 1) return base + '<circle cx="32" cy="30" r="3.4" fill="currentColor"/>';
    if (count === 2) return base + '<circle cx="25.5" cy="30" r="3.2" fill="currentColor"/><circle cx="38.5" cy="30" r="3.2" fill="currentColor"/>';
    if (count === 3) return base + '<circle cx="21.5" cy="30" r="2.8" fill="currentColor"/><circle cx="32" cy="30" r="2.8" fill="currentColor"/><circle cx="42.5" cy="30" r="2.8" fill="currentColor"/>';
    if (count === 'solid') return base + '<circle cx="32" cy="30" r="12.5" fill="currentColor"/>';
    return base;
  }

  function iron(dots = 0, extra = '') {
    let inner = '';
    if (dots === 1) inner = '<circle cx="33" cy="39" r="3" fill="currentColor"/>';
    else if (dots === 2) inner = '<circle cx="27" cy="39" r="2.9" fill="currentColor"/><circle cx="39" cy="39" r="2.9" fill="currentColor"/>';
    else if (dots === 3) inner = '<circle cx="22.5" cy="39" r="2.6" fill="currentColor"/><circle cx="32.5" cy="39" r="2.6" fill="currentColor"/><circle cx="42.5" cy="39" r="2.6" fill="currentColor"/>';
    return (
      '<path d="M19 22 C20 15 24 13 30 13 H45 C49.5 13 51 16 51 21 V46 H10 C12.5 34 19 29 30 29 H51" ' + S + '/>' +
      inner + extra
    );
  }

  function dcCircle(letter = '', bars = 0) {
    const b1 = bars >= 1 ? '<path d="M16 55.5 H48" ' + S + '/>' : '';
    return (
      '<circle cx="32" cy="29" r="20" ' + S + '/>' +
      (letter
        ? '<text x="32" y="37.5" text-anchor="middle" fill="currentColor" ' +
          'font-family="system-ui,-apple-system,sans-serif" font-size="24" font-weight="600">' + letter + '</text>'
        : '') +
      b1
    );
  }

  function wringCross() {
    return (
      '<path d="M12 24 C18 19 25 22 32 32 C39 42 46 45 52 40 M12 40 C18 45 25 42 32 32 C39 22 46 19 52 24" ' + S + '/>' +
      '<ellipse cx="12" cy="32" rx="3.2" ry="8" stroke="currentColor" stroke-width="2.4" fill="none"/>' +
      '<ellipse cx="52" cy="32" rx="3.2" ry="8" stroke="currentColor" stroke-width="2.4" fill="none"/>' +
      cross(13, 12, 51, 52)
    );
  }

  function renderSvg(symId, barsOverride = 0) {
    const svgWrap = content =>
      '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" focusable="false">' + content + '</svg>';

    if (symId === 'wash-normal') return svgWrap(tub('', 0));
    if (symId === 'wash-30') return svgWrap(tubTemp('30°', barsOverride));
    if (symId === 'wash-40') return svgWrap(tubTemp('40°', barsOverride));
    if (symId === 'wash-50') return svgWrap(tubTemp('50°', barsOverride));
    if (symId === 'wash-60') return svgWrap(tubTemp('60°', barsOverride));
    if (symId === 'wash-95') return svgWrap(tubTemp('95°', barsOverride));
    if (symId === 'wash-perm-press') return svgWrap(tub('', 1));
    if (symId === 'wash-delicate') return svgWrap(tub('', 2));
    if (symId === 'wash-hand') return svgWrap(handInTub());
    if (symId === 'wash-no') return svgWrap(tub('', 0) + cross(11, 12, 53, 50));

    if (symId === 'bleach-any') return svgWrap(triangle());
    if (symId === 'bleach-non-chlorine') return svgWrap(triangle('<path d="M35.5 22 L19.5 51 M44.5 34 L34.5 51" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'));
    if (symId === 'bleach-no') return svgWrap(triangle() + cross(11, 14, 53, 53));

    if (symId === 'dry-tumble-any') return svgWrap(circleDots(0) + square(''));
    if (symId === 'dry-tumble-low') return svgWrap(square(circleDots(1)));
    if (symId === 'dry-tumble-med') return svgWrap(square(circleDots(2)));
    if (symId === 'dry-tumble-high') return svgWrap(square(circleDots(3)));
    if (symId === 'dry-tumble-no-heat') return svgWrap(square(circleDots('solid')));
    if (symId === 'dry-tumble-perm-press') return svgWrap(square(circleDots(0), 1));
    if (symId === 'dry-tumble-gentle') return svgWrap(square(circleDots(0), 2));
    if (symId === 'dry-tumble-no') return svgWrap(square(circleDots(0)) + cross(8, 7, 56, 53));

    if (symId === 'dry-line') return svgWrap(square('<path d="M12 12 Q32 33 52 12" ' + S + ' stroke-width="2.3"/>'));
    if (symId === 'dry-drip') return svgWrap(square('<path d="M22 17 V43 M32 17 V43 M42 17 V43" ' + S + '/>'));
    if (symId === 'dry-flat') return svgWrap(square('<path d="M19 30 H45" ' + S + '/>'));
    if (symId === 'dry-shade') return svgWrap(square(shadeCorner()));
    if (symId === 'dry-line-shade') return svgWrap(square(shadeCorner() + '<path d="M12 12 Q32 33 52 12" ' + S + ' stroke-width="2.2"/>'));
    if (symId === 'dry-flat-shade') return svgWrap(square(shadeCorner() + '<path d="M19 30 H45" ' + S + '/>'));
    if (symId === 'dry-no-wring') return svgWrap(wringCross());

    if (symId === 'iron-any') return svgWrap(iron(0));
    if (symId === 'iron-low') return svgWrap(iron(1));
    if (symId === 'iron-med') return svgWrap(iron(2));
    if (symId === 'iron-high') return svgWrap(iron(3));
    if (symId === 'iron-no-steam') {
      return svgWrap(
        '<g transform="translate(0,-3)">' +
        iron(0, '<path d="M24 50 V58 M32 50 V58 M40 50 V58" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M18 51 L46 60 M46 51 L18 60" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>') +
        '</g>'
      );
    }
    if (symId === 'iron-no') return svgWrap(iron(0) + cross(10, 11, 54, 52));

    if (symId === 'dc-any') return svgWrap(dcCircle(''));
    if (symId === 'dc-p') return svgWrap(dcCircle('P', 0));
    if (symId === 'dc-p-gentle') return svgWrap(dcCircle('P', 1));
    if (symId === 'dc-f') return svgWrap(dcCircle('F', 0));
    if (symId === 'dc-f-gentle') return svgWrap(dcCircle('F', 1));
    if (symId === 'dc-w') return svgWrap(dcCircle('W', 0));
    if (symId === 'dc-w-gentle') return svgWrap(dcCircle('W', 1));
    if (symId === 'dc-no') return svgWrap(dcCircle('') + cross(10, 9, 54, 49));
    return svgWrap('<rect x="14" y="14" width="36" height="36" rx="6" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" fill="none"/>');
  }

  function categoryIcon(cat) {
    if (cat === 'wash') return renderSvg('wash-normal');
    if (cat === 'bleach') return renderSvg('bleach-any');
    if (cat === 'dry') return renderSvg('dry-tumble-any');
    if (cat === 'iron') return renderSvg('iron-any');
    return renderSvg('dc-any');
  }

  const CATEGORIES = [
    { id: 'wash', en: 'Wash', 'zh-TW': '水洗' },
    { id: 'bleach', en: 'Bleach', 'zh-TW': '漂白' },
    { id: 'dry', en: 'Dry', 'zh-TW': '烘晾' },
    { id: 'iron', en: 'Iron', 'zh-TW': '熨燙' },
    { id: 'dryclean', en: 'Dry Clean', 'zh-TW': '乾洗' }
  ];

  // verdict: 'safe' | 'gentle' | 'caution' | 'avoid'
  const SYMBOLS = [
    // WASH (10)
    {
      id: 'wash-normal', cat: 'wash', verdict: 'safe', numericTemp: false,
      meta: { en: ['Machine Wash', 'Standard Cycle'], 'zh-TW': ['可機洗', '標準行程'] },
      short: { en: 'Normal Wash', 'zh-TW': '一般機洗' },
      name: { en: 'Machine Wash (Normal)', 'zh-TW': '一般機器水洗' },
      summary: {
        en: 'Safe to wash in a standard washing machine cycle with regular detergent and normal spin.',
        'zh-TW': '可用洗衣機一般行程水洗，適用日常洗衣精與正常脫水轉速。'
      },
      tip: {
        en: 'Separate dark colors and whites. Check the care tag temperature if printed elsewhere.',
        'zh-TW': '建議深淺色衣物分開洗滌；若標籤另有標示最高水溫，請以該溫度為準。'
      }
    },
    {
      id: 'wash-30', cat: 'wash', verdict: 'gentle', numericTemp: true,
      meta: { en: ['Max 30°C / 85°F', 'US: 1 Dot'], 'zh-TW': ['最高 30°C', '美標：1 點'] },
      short: { en: '30°C', 'zh-TW': '30°C' },
      name: { en: 'Wash Cold / 30°C Max', 'zh-TW': '冷水洗滌（最高 30°C）' },
      summary: {
        en: 'Machine wash in cold or cool water not exceeding 30°C (85°F). Helps preserve color, elasticity, and delicate fibers.',
        'zh-TW': '請使用不高於 30°C 的冷水或微溫水洗滌，可避免縮水、褪色並保護彈性纖維。'
      },
      tip: {
        en: 'Great for knitwear, dark jeans, and activewear. Avoid hot water and dissolve powder detergent first.',
        'zh-TW': '適合針織、深色丹寧與機能運動服；避免熱水浸泡，使用洗衣粉時請先溶解。'
      }
    },
    {
      id: 'wash-40', cat: 'wash', verdict: 'safe', numericTemp: true,
      meta: { en: ['Max 40°C / 105°F', 'US: 2 Dots'], 'zh-TW': ['最高 40°C', '美標：2 點'] },
      short: { en: '40°C', 'zh-TW': '40°C' },
      name: { en: 'Wash Warm / 40°C Max', 'zh-TW': '溫水洗滌（最高 40°C）' },
      summary: {
        en: 'Machine wash at 40°C (105°F) or cooler. Standard everyday setting for cotton tees, shirts, and synthetics.',
        'zh-TW': '水溫不超過 40°C 機洗，是純棉 T 恤、襯衫與化纖日常衣物最常見的洗程。'
      },
      tip: {
        en: 'Cold water (20–30°C) also cleans well for lightly worn clothes and saves energy.',
        'zh-TW': '輕度髒污用 20–30°C 冷水即可洗淨，更能省電並延長衣物壽命。'
      }
    },
    {
      id: 'wash-50', cat: 'wash', verdict: 'safe', numericTemp: true,
      meta: { en: ['Max 50°C / 120°F', 'US: 3 Dots'], 'zh-TW': ['最高 50°C', '美標：3 點'] },
      short: { en: '50°C', 'zh-TW': '50°C' },
      name: { en: 'Wash Hot / 50°C Max', 'zh-TW': '溫熱水洗（最高 50°C）' },
      summary: {
        en: 'Machine wash up to 50°C (120°F). Good for removing body oils and sweat from sturdy everyday fabrics.',
        'zh-TW': '最高可用 50°C 熱水洗滌，適合去除厚實日常布料的皮脂與汗漬。'
      },
      tip: {
        en: 'Only wash sturdy colorfast cottons or blends together to avoid dye transfer.',
        'zh-TW': '建議僅與耐洗且不褪色的厚棉或混紡衣物同洗，以免染色。'
      }
    },
    {
      id: 'wash-60', cat: 'wash', verdict: 'caution', numericTemp: true,
      meta: { en: ['Max 60°C / 140°F', 'US: 4 Dots'], 'zh-TW': ['最高 60°C', '美標：4 點'] },
      short: { en: '60°C', 'zh-TW': '60°C' },
      name: { en: 'Hot Wash / 60°C Max', 'zh-TW': '高溫水洗（最高 60°C）' },
      summary: {
        en: 'Safe for hot machine washing up to 60°C (140°F). Ideal for bed linens, towels, and heavy workwear.',
        'zh-TW': '耐受最高 60°C 熱水機洗，適合床單、毛巾與厚重工作服加強除蟎抑菌。'
      },
      tip: {
        en: 'Do not mix with wool, silk, or dark colors that bleed in hot water.',
        'zh-TW': '切勿與羊毛、絲質或容易掉色的深色衣物混洗。'
      }
    },
    {
      id: 'wash-95', cat: 'wash', verdict: 'caution', numericTemp: true,
      meta: { en: ['Max 95°C / 200°F', 'Boil Wash'], 'zh-TW': ['最高 95°C', '煮洗等級'] },
      short: { en: '95°C', 'zh-TW': '95°C' },
      name: { en: 'Very Hot / Boil Wash (95°C)', 'zh-TW': '超高溫煮洗（最高 95°C）' },
      summary: {
        en: 'Maximum durability rating: withstands near-boiling water up to 95°C (200°F), typically white cotton or linen.',
        'zh-TW': '最高耐洗等級，可承受接近沸騰的 95°C 水溫，多見於純白棉質床單與廚房布。'
      },
      tip: {
        en: 'Usually unnecessary for daily laundry; 60°C sanitizes well with less wear and energy.',
        'zh-TW': '日常清潔多半不需要煮洗，60°C 即可兼顧清潔與省電減損。'
      }
    },
    {
      id: 'wash-perm-press', cat: 'wash', verdict: 'gentle', numericTemp: false,
      meta: { en: ['1 Bar Under Tub', 'Reduced Spin'], 'zh-TW': ['盆下 1 條線', '柔洗／中低速'] },
      short: { en: 'Gentle (1 Bar)', 'zh-TW': '弱速柔洗' },
      name: { en: 'Permanent Press / Mild Wash', 'zh-TW': '緩和機洗（盆下 1 條線）' },
      summary: {
        en: 'One line under the tub means reduced agitation, lower load, and slower spin to minimize creasing and pilling.',
        'zh-TW': '盆下 1 條橫線代表緩和／柔洗行程：降低攪拌力道、減少裝載量並採中低速脫水。'
      },
      tip: {
        en: 'Fill the drum only about 2/3 full so garments rinse gently without twisting.',
        'zh-TW': '建議只裝約 2/3 滿，讓衣物有空間翻動、減少打結與起毛球。'
      }
    },
    {
      id: 'wash-delicate', cat: 'wash', verdict: 'caution', numericTemp: false,
      meta: { en: ['2 Bars Under Tub', 'Very Gentle'], 'zh-TW': ['盆下 2 條線', '極弱速'] },
      short: { en: 'Delicate (2 Bars)', 'zh-TW': '極輕柔洗' },
      name: { en: 'Delicate / Very Mild Wash', 'zh-TW': '極輕柔機洗（盆下 2 條線）' },
      summary: {
        en: 'Two lines under the tub require the gentlest cycle (Delicate / Wool) with minimal agitation and very short spin.',
        'zh-TW': '盆下 2 條橫線表示必須使用「極輕柔／羊毛」行程，減少甩動並縮短脫水時間。'
      },
      tip: {
        en: 'Place inside a fine mesh laundry bag and fill the drum no more than 1/3 full.',
        'zh-TW': '務必放入細網洗衣袋，裝載量不超過 1/3 滿，避免拉扯變形。'
      }
    },
    {
      id: 'wash-hand', cat: 'wash', verdict: 'caution', numericTemp: false,
      meta: { en: ['Hand Wash Only', '≤ 40°C / Mild Soap'], 'zh-TW': ['僅限手洗', '≤ 40°C 中性'] },
      short: { en: 'Hand Wash', 'zh-TW': '手洗' },
      name: { en: 'Hand Wash Only', 'zh-TW': '僅限手洗' },
      summary: {
        en: 'Wash gently by hand in cool or lukewarm water (max 40°C) using mild detergent. Do not rub, twist, or wring.',
        'zh-TW': '請以冷水或 40°C 以下溫水搭配中性洗劑輕按手洗，切勿用力搓揉或擰乾。'
      },
      tip: {
        en: 'Press water out gently between two clean dry towels instead of twisting the fabric.',
        'zh-TW': '洗完可用乾毛巾包覆按壓吸水，千萬不要像擰毛巾一樣扭轉。'
      }
    },
    {
      id: 'wash-no', cat: 'wash', verdict: 'avoid', numericTemp: false,
      meta: { en: ['No Water Wash', 'Avoid Soaking'], 'zh-TW': ['不可水洗', '勿浸泡'] },
      short: { en: 'Do Not Wash', 'zh-TW': '不可水洗' },
      name: { en: 'Do Not Wash', 'zh-TW': '不可水洗' },
      summary: {
        en: 'Do not machine wash or hand wash in water. Water can cause severe shrinkage, warping, or irreversible damage.',
        'zh-TW': '嚴禁機洗或手洗，碰水可能導致嚴重縮水、變形、退漿或結構受損。'
      },
      tip: {
        en: 'Check the Dry Clean circle symbol to see which professional cleaning method is safe.',
        'zh-TW': '請對照「乾洗（圓圈）」分類圖示，確認應交由專業乾洗或擦拭保養。'
      }
    },

    // BLEACH (3)
    {
      id: 'bleach-any', cat: 'bleach', verdict: 'safe',
      meta: { en: ['Empty Triangle', 'Chlorine OK'], 'zh-TW': ['空白三角形', '含氯亦可'] },
      short: { en: 'Any Bleach', 'zh-TW': '可用漂白劑' },
      name: { en: 'Any Bleach Allowed', 'zh-TW': '可使用任何漂白劑' },
      summary: {
        en: 'Both chlorine bleach and non-chlorine (oxygen) bleach may be used when properly diluted.',
        'zh-TW': '可使用含氯漂白水或不含氯的氧系漂白劑，務必依說明稀釋後使用。'
      },
      tip: {
        en: 'Even when safe, dilute bleach in water first and avoid pouring directly onto fabric.',
        'zh-TW': '請先將漂白劑充分稀釋再投入衣物，避免直接倒在布面造成局部退色或脆弱。'
      }
    },
    {
      id: 'bleach-non-chlorine', cat: 'bleach', verdict: 'caution',
      meta: { en: ['2 Diagonal Lines', 'Oxygen Only'], 'zh-TW': ['兩條斜線', '僅限氧系'] },
      short: { en: 'Non-Chlorine', 'zh-TW': '僅限非氯漂白' },
      name: { en: 'Non-Chlorine Bleach Only', 'zh-TW': '僅限不含氯漂白劑' },
      summary: {
        en: 'Use only oxygen-based / color-safe bleach. Do NOT use regular chlorine bleach (sodium hypochlorite).',
        'zh-TW': '僅可使用氧系（護色）漂白劑，嚴禁使用含氯漂白水以免褪色或脆化纖維。'
      },
      tip: {
        en: 'Check the ingredient label for "chlorine-free" or "oxygen bleach" (e.g., sodium percarbonate).',
        'zh-TW': '選購時請認明「不含氯／氧系／過碳酸鈉」字樣。'
      }
    },
    {
      id: 'bleach-no', cat: 'bleach', verdict: 'avoid',
      meta: { en: ['Crossed Triangle', 'No Bleach'], 'zh-TW': ['三角形打叉', '禁止漂白'] },
      short: { en: 'No Bleach', 'zh-TW': '不可漂白' },
      name: { en: 'Do Not Bleach', 'zh-TW': '不可漂白' },
      summary: {
        en: 'No bleach of any kind — neither chlorine nor oxygen bleach. Use a bleach-free detergent.',
        'zh-TW': '禁止使用任何漂白劑（含氯與氧系皆不可），請選用不含漂白成分的洗衣精。'
      },
      tip: {
        en: 'Beware of brightening detergents labeled "whitening" or "Oxi" which often contain oxygen bleach.',
        'zh-TW': '留意標榜「增白／亮白／去黃」的洗劑，常內含氧系漂白成分。'
      }
    },

    // DRY — TUMBLE (8)
    {
      id: 'dry-tumble-any', cat: 'dry', group: 'tumble', verdict: 'safe',
      meta: { en: ['Tumble Dry', 'Any Heat'], 'zh-TW': ['機器烘乾', '一般溫度'] },
      short: { en: 'Tumble Any', 'zh-TW': '可烘乾' },
      name: { en: 'Tumble Dry, Any Heat', 'zh-TW': '可機器烘乾（一般溫度）' },
      summary: {
        en: 'Safe for dryer use at standard temperature without special heat limits.',
        'zh-TW': '可使用烘衣機一般溫度行程烘乾。'
      },
      tip: {
        en: 'Remove promptly after the cycle ends to reduce static and wrinkles.',
        'zh-TW': '烘完後盡早取出抖平，能大幅減少靜電與皺褶。'
      }
    },
    {
      id: 'dry-tumble-low', cat: 'dry', group: 'tumble', verdict: 'gentle',
      meta: { en: ['1 Dot', 'Low Heat ≤ 60°C'], 'zh-TW': ['1 個點', '低溫 ≤ 60°C'] },
      short: { en: 'Tumble Low', 'zh-TW': '低溫烘乾' },
      name: { en: 'Tumble Dry, Low Heat', 'zh-TW': '機器低溫烘乾' },
      summary: {
        en: 'Use the low / delicate heat setting (exhaust up to ~60°C / 140°F) to prevent shrinking.',
        'zh-TW': '請使用低溫／輕柔烘乾（出風約 60°C 以下），降低縮水與變形風險。'
      },
      tip: {
        en: 'Ideal for cotton blends, jersey knits, and elastic fabrics.',
        'zh-TW': '適合棉混紡、針織棉與含彈性纖維的衣物。'
      }
    },
    {
      id: 'dry-tumble-med', cat: 'dry', group: 'tumble', verdict: 'safe',
      meta: { en: ['2 Dots', 'Normal ≤ 80°C'], 'zh-TW': ['2 個點', '中溫 ≤ 80°C'] },
      short: { en: 'Tumble Med', 'zh-TW': '中溫烘乾' },
      name: { en: 'Tumble Dry, Medium / Normal', 'zh-TW': '機器中溫烘乾' },
      summary: {
        en: 'Standard normal tumble-dry cycle (exhaust up to ~80°C / 175°F).',
        'zh-TW': '可使用標準中溫行程烘乾（出風約 80°C 以下）。'
      },
      tip: {
        en: 'Do not over-dry cotton garments; stopping while barely damp keeps them softer.',
        'zh-TW': '純棉衣物避免過度烘烤，略微乾爽即取出手感更柔軟且減少縮水。'
      }
    },
    {
      id: 'dry-tumble-high', cat: 'dry', group: 'tumble', verdict: 'caution',
      meta: { en: ['3 Dots', 'High Heat'], 'zh-TW': ['3 個點', '高溫烘乾'] },
      short: { en: 'Tumble High', 'zh-TW': '高溫烘乾' },
      name: { en: 'Tumble Dry, High Heat', 'zh-TW': '機器高溫烘乾' },
      summary: {
        en: 'Withstands high heat drying — typically sturdy towels, sheets, and heavy pure cotton.',
        'zh-TW': '可承受高溫烘乾行程，多用於厚毛巾、床單與純棉耐高溫織品。'
      },
      tip: {
        en: 'Keep synthetic items and printed graphic tees out of high-heat cycles.',
        'zh-TW': '切勿將化纖或印花 T 恤混入高溫烘程，以免印花剝落。'
      }
    },
    {
      id: 'dry-tumble-no-heat', cat: 'dry', group: 'tumble', verdict: 'gentle',
      meta: { en: ['Solid Circle', 'Air Fluff / 0 Heat'], 'zh-TW': ['實心圓圈', '無熱風／冷風'] },
      short: { en: 'Air Dry', 'zh-TW': '冷風烘乾' },
      name: { en: 'Tumble Dry, No Heat (Air)', 'zh-TW': '機器無熱風吹乾（冷風）' },
      summary: {
        en: 'Tumble with ambient air only — no heating element. Great for fluffing or heat-sensitive trims.',
        'zh-TW': '僅使用室溫冷風翻轉（不加熱），適合怕熱材質、蓬鬆整理或去除灰塵。'
      },
      tip: {
        en: 'Never confuse this solid circle with the empty circle; heat will damage this fabric.',
        'zh-TW': '注意此為「實心黑圓」，代表不可加熱，開熱風可能導致縮水或損毀。'
      }
    },
    {
      id: 'dry-tumble-perm-press', cat: 'dry', group: 'tumble', verdict: 'gentle',
      meta: { en: ['1 Bar Under', 'Cool-Down Finish'], 'zh-TW': ['框下 1 條線', '抗皺緩和烘'] },
      short: { en: 'Perm Press', 'zh-TW': '緩和烘乾' },
      name: { en: 'Tumble Dry, Permanent Press', 'zh-TW': '抗皺緩和烘乾（框下 1 線）' },
      summary: {
        en: 'Dry using the permanent press setting, which ends with a cool-down period to prevent set-in wrinkles.',
        'zh-TW': '使用抗皺／緩和行程烘乾，行程尾聲會吹冷風降溫以減少定型皺褶。'
      },
      tip: {
        en: 'Hang dress shirts immediately after the buzzer sounds.',
        'zh-TW': '襯衫類在烘乾結束後立刻吊掛，可省下不少熨燙時間。'
      }
    },
    {
      id: 'dry-tumble-gentle', cat: 'dry', group: 'tumble', verdict: 'caution',
      meta: { en: ['2 Bars Under', 'Gentle Tumble'], 'zh-TW': ['框下 2 條線', '極輕柔烘'] },
      short: { en: 'Gentle Tumble', 'zh-TW': '極輕柔烘乾' },
      name: { en: 'Tumble Dry, Delicate / Gentle', 'zh-TW': '極輕柔機器烘乾（框下 2 線）' },
      summary: {
        en: 'Use the gentlest tumble-dry cycle with low heat and short duration to reduce friction.',
        'zh-TW': '須使用最低溫、最短時間且低翻滾強度的輕柔烘乾行程以減少摩擦。'
      },
      tip: {
        en: 'If unsure, air-drying flat or on a padded hanger is always safer.',
        'zh-TW': '若不確定烘衣機溫控是否精準，改為自然陰乾更保險。'
      }
    },
    {
      id: 'dry-tumble-no', cat: 'dry', group: 'tumble', verdict: 'avoid',
      meta: { en: ['Crossed Circle', 'Air Dry Only'], 'zh-TW': ['方圓打叉', '自然晾乾'] },
      short: { en: 'No Tumble', 'zh-TW': '不可烘乾' },
      name: { en: 'Do Not Tumble Dry', 'zh-TW': '不可機器烘乾' },
      summary: {
        en: 'Do not place in a tumble dryer. Heat and tumbling can shrink, felt, melt, or misshape the garment.',
        'zh-TW': '嚴禁使用滾筒烘衣機，高溫與翻滾可能造成縮水、氈化、變形或破損。'
      },
      tip: {
        en: 'Check whether the garment prefers line drying or flat drying instead.',
        'zh-TW': '請改以自然晾乾，針織衣物建議平放陰乾以防肩線拉長。'
      }
    },

    // DRY — NATURAL (7)
    {
      id: 'dry-line', cat: 'dry', group: 'natural', verdict: 'safe',
      meta: { en: ['Curved Arc', 'Hang Dry'], 'zh-TW': ['上方弧線', '吊掛晾乾'] },
      short: { en: 'Line Dry', 'zh-TW': '吊掛晾乾' },
      name: { en: 'Line Dry / Hang Dry', 'zh-TW': '吊掛晾乾' },
      summary: {
        en: 'Hang damp garment vertically on a clothesline or hanger to air dry naturally.',
        'zh-TW': '以衣架或曬衣繩垂直吊掛自然風乾。'
      },
      tip: {
        en: 'Use wide shoulder hangers for woven shirts and jackets to keep their shape.',
        'zh-TW': '襯衫與外套建議用寬肩衣架，可避免肩角凸起變形。'
      }
    },
    {
      id: 'dry-drip', cat: 'dry', group: 'natural', verdict: 'gentle',
      meta: { en: ['3 Vertical Lines', 'Do Not Spin/Wring'], 'zh-TW': ['三條直線', '滴乾勿擰'] },
      short: { en: 'Drip Dry', 'zh-TW': '滴乾' },
      name: { en: 'Drip Dry', 'zh-TW': '垂直滴乾' },
      summary: {
        en: 'Hang while dripping wet without wringing or heavy spinning. Water weight gently pulls wrinkles flat.',
        'zh-TW': '洗完不擰乾、不高速脫水，直接吊掛滴水風乾，利用水分重量自然拉平皺褶。'
      },
      tip: {
        en: 'Smooth seams and collars by hand as soon as you hang the garment.',
        'zh-TW': '掛上後順手輕拉領口、門襟與袖口，乾後會更平整挺括。'
      }
    },
    {
      id: 'dry-flat', cat: 'dry', group: 'natural', verdict: 'gentle',
      meta: { en: ['Horizontal Line', 'Reshape Damp'], 'zh-TW': ['橫線符號', '平放整平'] },
      short: { en: 'Dry Flat', 'zh-TW': '平放晾乾' },
      name: { en: 'Dry Flat', 'zh-TW': '平放晾乾' },
      summary: {
        en: 'Lay flat on a clean mesh drying rack or dry towel after reshaping. Essential for wool, cashmere, and knits.',
        'zh-TW': '輕壓吸水並恢復版型後，平鋪於曬衣網或乾毛巾上晾乾，適合羊毛、羊絨與針織衫。'
      },
      tip: {
        en: 'Never hang wet sweaters vertically — water weight permanently stretches shoulders and hems.',
        'zh-TW': '切勿吊掛濕透的毛衣，水的重量會把肩線與衣長拉到變形。'
      }
    },
    {
      id: 'dry-shade', cat: 'dry', group: 'natural', verdict: 'gentle',
      meta: { en: ['Corner Slashes', 'No Direct Sun'], 'zh-TW': ['左上斜線', '避開烈日'] },
      short: { en: 'Dry in Shade', 'zh-TW': '陰乾' },
      name: { en: 'Dry in the Shade', 'zh-TW': '置於陰涼處晾乾' },
      summary: {
        en: 'Keep out of direct sunlight while drying to prevent UV fading, yellowing, or fiber brittleness.',
        'zh-TW': '於通風陰涼處乾燥，避免陽光直射造成褪色、泛黃或纖維脆化。'
      },
      tip: {
        en: 'Especially important for silk, linen dyes, dark cottons, and elastic swimwear.',
        'zh-TW': '特別適用於絲質、深色衣物、亞麻染品與含彈性纖維的泳裝。'
      }
    },
    {
      id: 'dry-line-shade', cat: 'dry', group: 'natural', verdict: 'gentle',
      meta: { en: ['Arc + Slashes', 'Hang, No Sun'], 'zh-TW': ['弧線＋斜線', '吊掛陰乾'] },
      short: { en: 'Line / Shade', 'zh-TW': '吊掛陰乾' },
      name: { en: 'Line Dry in the Shade', 'zh-TW': '吊掛於陰涼處晾乾' },
      summary: {
        en: 'Hang vertically to air dry in a well-ventilated shaded area, away from direct UV rays.',
        'zh-TW': '使用衣架或曬衣繩垂直吊掛，並放在通風但無陽光直射的陰涼處乾燥。'
      },
      tip: {
        en: 'Turning garments inside out adds extra color protection near bright balconies.',
        'zh-TW': '在明亮陽台曬衣時，翻到反面吊掛更能鎖住色澤。'
      }
    },
    {
      id: 'dry-flat-shade', cat: 'dry', group: 'natural', verdict: 'gentle',
      meta: { en: ['Line + Slashes', 'Flat, No Sun'], 'zh-TW': ['橫線＋斜線', '平放陰乾'] },
      short: { en: 'Flat / Shade', 'zh-TW': '平放陰乾' },
      name: { en: 'Dry Flat in the Shade', 'zh-TW': '平放於陰涼處晾乾' },
      summary: {
        en: 'Lay flat on a mesh rack in the shade. Protects delicate knits, silk, and dyed fabrics from both stretching and fading.',
        'zh-TW': '平放於陰涼通風的曬衣網乾燥，同時防止針織拉長變形與紫外線褪色。'
      },
      tip: {
        en: 'Flip the garment halfway through drying so both sides dry evenly.',
        'zh-TW': '乾至一半時可翻面，加速乾燥並保持正反面一致。'
      }
    },
    {
      id: 'dry-no-wring', cat: 'dry', group: 'natural', verdict: 'avoid',
      meta: { en: ['Twisted + Cross', 'Do Not Twist'], 'zh-TW': ['扭絞打叉', '勿用力擰乾'] },
      short: { en: 'Do Not Wring', 'zh-TW': '不可擰乾' },
      name: { en: 'Do Not Wring', 'zh-TW': '不可扭絞擰乾' },
      summary: {
        en: 'Do not twist or wring water out by hand. Twisting snaps fine fibers and creates permanent creases.',
        'zh-TW': '不可用手扭轉擰乾，強大扭力容易拉斷纖維、產生難撫平的死摺並破壞版型。'
      },
      tip: {
        en: 'Roll in a clean dry towel and press gently, or use the shortest gentle spin cycle if allowed.',
        'zh-TW': '請改以乾毛巾捲起輕壓吸水，或依洗標許可使用極短低速脫水。'
      }
    },

    // IRON (6)
    {
      id: 'iron-any', cat: 'iron', verdict: 'safe',
      meta: { en: ['Empty Iron', 'Heat OK'], 'zh-TW': ['空白熨斗', '可熨燙'] },
      short: { en: 'Iron Any', 'zh-TW': '可熨燙' },
      name: { en: 'Iron, Any Temperature', 'zh-TW': '可熨燙（溫度依材質調整）' },
      summary: {
        en: 'Safe to iron at a temperature appropriate for the fabric fiber, with or without steam.',
        'zh-TW': '可使用熨斗整燙（含蒸氣或乾燙），請依實際布料材質選擇合適溫度。'
      },
      tip: {
        en: 'When in doubt, start on a lower temperature and test on an inside hem first.',
        'zh-TW': '若為混紡材質，建議從較低溫開始並在內側衣擺試燙。'
      }
    },
    {
      id: 'iron-low', cat: 'iron', verdict: 'gentle',
      meta: { en: ['1 Dot', 'Max 110°C / 230°F'], 'zh-TW': ['1 個點', '最高 110°C'] },
      short: { en: 'Iron Low', 'zh-TW': '低溫熨燙' },
      name: { en: 'Iron Low (≤ 110°C)', 'zh-TW': '低溫熨燙（最高 110°C）' },
      summary: {
        en: 'Use the lowest iron setting (max 110°C / 230°F). Typically nylon, acrylic, acetate, and delicate silk.',
        'zh-TW': '底板溫度不超過 110°C，適合尼龍、壓克力、醋酸纖維與細緻絲質。'
      },
      tip: {
        en: 'Place a thin pressing cloth on top and avoid steam to prevent glossy shine or water spots.',
        'zh-TW': '建議隔一層墊布並避免蒸氣，防止布面起亮光或留下水漬。'
      }
    },
    {
      id: 'iron-med', cat: 'iron', verdict: 'safe',
      meta: { en: ['2 Dots', 'Max 150°C / 300°F'], 'zh-TW': ['2 個點', '最高 150°C'] },
      short: { en: 'Iron Med', 'zh-TW': '中溫熨燙' },
      name: { en: 'Iron Medium (≤ 150°C)', 'zh-TW': '中溫熨燙（最高 150°C）' },
      summary: {
        en: 'Medium soleplate temperature (max 150°C / 300°F). Fits wool, polyester, and common shirting blends.',
        'zh-TW': '底板溫度不超過 150°C，適用羊毛、聚酯纖維與多數襯衫混紡布料。'
      },
      tip: {
        en: 'Iron wool inside out or through a damp cloth so fibers stay matte instead of shiny.',
        'zh-TW': '整燙羊毛衣物請翻面或隔微濕墊布，避免纖維受壓反光。'
      }
    },
    {
      id: 'iron-high', cat: 'iron', verdict: 'caution',
      meta: { en: ['3 Dots', 'Max 200°C / 390°F'], 'zh-TW': ['3 個點', '最高 200°C'] },
      short: { en: 'Iron High', 'zh-TW': '高溫熨燙' },
      name: { en: 'Iron High (≤ 200°C)', 'zh-TW': '高溫熨燙（最高 200°C）' },
      summary: {
        en: 'High iron temperature (max 200°C / 390°F) suitable for sturdy cotton and linen.',
        'zh-TW': '最高可用 200°C 高溫整燙，適合厚純棉與亞麻織品去除深層皺褶。'
      },
      tip: {
        en: 'Slightly mist linen or cotton with water while ironing for crisp, effortless results.',
        'zh-TW': '熨燙亞麻與純棉時略噴水霧，更容易燙出平整挺括的效果。'
      }
    },
    {
      id: 'iron-no-steam', cat: 'iron', verdict: 'caution',
      meta: { en: ['No Steam', 'Dry Iron Only'], 'zh-TW': ['蒸氣打叉', '僅限乾燙'] },
      short: { en: 'No Steam', 'zh-TW': '不可蒸氣熨' },
      name: { en: 'Iron Without Steam', 'zh-TW': '不可使用蒸氣（僅乾燙）' },
      summary: {
        en: 'Turn steam completely off — dry iron only. Steam can leave permanent water rings, puckers, or shrinkage.',
        'zh-TW': '請完全關閉蒸氣功能，僅能乾燙。水氣與蒸氣可能導致水痕、起泡、皺縮或破壞挺度。'
      },
      tip: {
        en: 'Empty the iron tank if it drips, and press gently on the reverse side with a dry cloth.',
        'zh-TW': '避免熨斗漏水滴落，建議於反面隔乾墊布輕燙。'
      }
    },
    {
      id: 'iron-no', cat: 'iron', verdict: 'avoid',
      meta: { en: ['Crossed Iron', 'Heat Sensitive'], 'zh-TW': ['熨斗打叉', '禁止熨燙'] },
      short: { en: 'Do Not Iron', 'zh-TW': '不可熨燙' },
      name: { en: 'Do Not Iron', 'zh-TW': '不可熨燙' },
      summary: {
        en: 'Direct heat can melt, scorch, flatten coatings, or damage trims. Avoid irons and heat presses.',
        'zh-TW': '高溫接觸會導致熔化、焦痕、破壞塗層／印花或壓扁絨毛，請勿直接整燙。'
      },
      tip: {
        en: 'Hang the garment in a steamy bathroom for 10 minutes to relax light travel wrinkles (check water sensitivity).',
        'zh-TW': '輕微壓痕可試著掛在通風處自然回彈（怕水材質請勿置於過濕浴室）。'
      }
    },

    // DRY CLEAN (8)
    {
      id: 'dc-any', cat: 'dryclean', verdict: 'safe',
      meta: { en: ['Empty Circle', 'Professional Care'], 'zh-TW': ['空白圓圈', '專業乾洗'] },
      short: { en: 'Dry Clean', 'zh-TW': '可乾洗' },
      name: { en: 'Professional Dry Clean', 'zh-TW': '可送專業乾洗' },
      summary: {
        en: 'Garment may be professionally dry cleaned by a laundry service.',
        'zh-TW': '可交由專業洗衣店進行乾洗處理。'
      },
      tip: {
        en: 'Point out specific food or oil stains when dropping off so the cleaner treats them before washing.',
        'zh-TW': '送洗時主動告知污漬來源（如油漬、咖啡），讓店家能先針對性去漬。'
      }
    },
    {
      id: 'dc-p', cat: 'dryclean', verdict: 'safe',
      meta: { en: ['Letter P', 'PCE / Normal'], 'zh-TW': ['圓圈 P', '標準乾洗溶劑'] },
      short: { en: 'Dry Clean P', 'zh-TW': '乾洗（P）' },
      name: { en: 'Dry Clean — PCE Solvent (P)', 'zh-TW': '標準專業乾洗（P 溶劑）' },
      summary: {
        en: 'Standard dry cleaning using tetrachloroethylene (PCE) or hydrocarbon solvents.',
        'zh-TW': '可使用四氯乙烯（PCE）或石油系溶劑進行標準專業乾洗。'
      },
      tip: {
        en: 'This letter is mainly guidance for your dry cleaner, indicating standard solvent compatibility.',
        'zh-TW': '圓內字母主要供洗衣店判斷溶劑，P 代表可採標準乾洗溶劑。'
      }
    },
    {
      id: 'dc-p-gentle', cat: 'dryclean', verdict: 'gentle',
      meta: { en: ['P + 1 Bar', 'Mild Solvent'], 'zh-TW': ['P ＋ 1 條線', '緩和乾洗'] },
      short: { en: 'P Gentle', 'zh-TW': '緩和乾洗 P' },
      name: { en: 'Gentle Dry Clean (P)', 'zh-TW': '緩和專業乾洗（P＋1 線）' },
      summary: {
        en: 'Use PCE or hydrocarbon solvent with reduced moisture, shorter cycle, and lower drying temperature.',
        'zh-TW': '使用 P 類溶劑但須採緩和行程：限制水量、縮短時間並降低烘乾溫度。'
      },
      tip: {
        en: 'Common for tailored suits, structured coats, and blended wool trousers.',
        'zh-TW': '常見於剪裁西裝、大衣與含羊毛成分的西褲。'
      }
    },
    {
      id: 'dc-f', cat: 'dryclean', verdict: 'gentle',
      meta: { en: ['Letter F', 'Hydrocarbon / Gentle'], 'zh-TW': ['圓圈 F', '石油系溶劑'] },
      short: { en: 'Dry Clean F', 'zh-TW': '石油系乾洗 F' },
      name: { en: 'Dry Clean — Hydrocarbon (F)', 'zh-TW': '石油系溶劑乾洗（F）' },
      summary: {
        en: 'Clean with milder hydrocarbon / petroleum-based solvents only. Safer for delicate trims and finishes.',
        'zh-TW': '僅限較溫和的石油系（碳氫）溶劑乾洗，避免強力溶劑傷及裝飾或膠合處。'
      },
      tip: {
        en: 'Tell the cleaner about any sequins, buttons, or faux-leather accents so they can cover or protect them.',
        'zh-TW': '若衣物有亮片、特殊鈕扣或合成皮飾邊，送洗時請提醒店家保護。'
      }
    },
    {
      id: 'dc-f-gentle', cat: 'dryclean', verdict: 'caution',
      meta: { en: ['F + 1 Bar', 'Very Mild Solvent'], 'zh-TW': ['F ＋ 1 條線', '極溫和乾洗'] },
      short: { en: 'F Gentle', 'zh-TW': '緩和石油乾洗' },
      name: { en: 'Gentle Hydrocarbon Clean (F)', 'zh-TW': '緩和石油系乾洗（F＋1 線）' },
      summary: {
        en: 'Mild hydrocarbon solvent with strictly limited heat, moisture, and mechanical action.',
        'zh-TW': '以最溫和的石油系溶劑搭配低溫、低轉動、極短時數進行專業乾洗。'
      },
      tip: {
        en: 'Avoid home spot-cleaning kits; they can leave stubborn rings on F-rated fabrics.',
        'zh-TW': '避免自行用市售去漬筆猛擦，容易在 F 等級布料留下難以清除的暈圈。'
      }
    },
    {
      id: 'dc-w', cat: 'dryclean', verdict: 'safe',
      meta: { en: ['Letter W', 'Wet Clean'], 'zh-TW': ['圓圈 W', '專業濕洗'] },
      short: { en: 'Wet Clean W', 'zh-TW': '專業濕洗 W' },
      name: { en: 'Professional Wet Cleaning (W)', 'zh-TW': '專業水洗／濕洗（W）' },
      summary: {
        en: 'Eco-friendly professional wet cleaning in controlled water machines with specialty soaps and tension pressing.',
        'zh-TW': '可交由專業洗衣店使用溫控低速「專業濕洗」設備與專用洗劑整平清潔。'
      },
      tip: {
        en: 'Professional wet cleaning differs from tossing the item into a home washing machine.',
        'zh-TW': '專業濕洗不同於家用洗衣機水洗，具有精準水量與定型熨整程序。'
      }
    },
    {
      id: 'dc-w-gentle', cat: 'dryclean', verdict: 'gentle',
      meta: { en: ['W + 1 Bar', 'Gentle Wet Clean'], 'zh-TW': ['W ＋ 1 條線', '緩和濕洗'] },
      short: { en: 'W Gentle', 'zh-TW': '緩和專業濕洗' },
      name: { en: 'Gentle Wet Cleaning (W)', 'zh-TW': '緩和專業濕洗（W＋1 線）' },
      summary: {
        en: 'Reduced mechanical action and low-heat tension finishing during professional wet cleaning.',
        'zh-TW': '專業濕洗但須採緩和模式，減少攪動並以低溫整燙定型。'
      },
      tip: {
        en: 'Ask whether the local cleaner offers dedicated wet-cleaning care before leaving delicate coats.',
        'zh-TW': '送洗前可詢問店家是否有提供溫控專業濕洗服務。'
      }
    },
    {
      id: 'dc-no', cat: 'dryclean', verdict: 'avoid',
      meta: { en: ['Crossed Circle', 'No Chemical Solvent'], 'zh-TW': ['圓圈打叉', '禁止乾洗'] },
      short: { en: 'No Dry Clean', 'zh-TW': '不可乾洗' },
      name: { en: 'Do Not Dry Clean', 'zh-TW': '不可乾洗' },
      summary: {
        en: 'Chemical dry-cleaning solvents may dissolve dyes, rubberized trims, prints, or waterproofing membranes.',
        'zh-TW': '乾洗溶劑可能溶解染劑、印花、膠條或防水透氣薄膜，請勿送乾洗。'
      },
      tip: {
        en: 'If paired with "Do Not Wash" too, spot-clean gently with a damp cloth or consult a specialist.',
        'zh-TW': '若同時標示「不可水洗」，請僅以微濕軟布局部輕拭或諮詢專業清潔師。'
      }
    }
  ];

  const PRESETS = [
    {
      id: 'wool-knit',
      name: { en: 'Wool Knit', 'zh-TW': '羊毛針織' },
      note: { en: 'Typical sweater tag', 'zh-TW': '常見毛衣洗標' },
      label: { wash: 'wash-30', bleach: 'bleach-no', dry: 'dry-flat-shade', iron: 'iron-low', dryclean: 'dc-p-gentle', washBars: 2 }
    },
    {
      id: 'cotton-tee',
      name: { en: 'Cotton Tee', 'zh-TW': '純棉 T 恤' },
      note: { en: 'Everyday casual wear', 'zh-TW': '日常棉質上衣' },
      label: { wash: 'wash-40', bleach: 'bleach-non-chlorine', dry: 'dry-tumble-low', iron: 'iron-med', dryclean: 'dc-no', washBars: 0 }
    },
    {
      id: 'silk-blouse',
      name: { en: 'Silk Blouse', 'zh-TW': '絲質襯衫' },
      note: { en: 'Delicate natural fiber', 'zh-TW': '細緻天然纖維' },
      label: { wash: 'wash-hand', bleach: 'bleach-no', dry: 'dry-line-shade', iron: 'iron-no-steam', dryclean: 'dc-f-gentle', washBars: 0 }
    },
    {
      id: 'down-jacket',
      name: { en: 'Down Jacket', 'zh-TW': '羽絨外套' },
      note: { en: 'Technical outer layer', 'zh-TW': '保暖機能外套' },
      label: { wash: 'wash-30', bleach: 'bleach-no', dry: 'dry-tumble-low', iron: 'iron-no', dryclean: 'dc-no', washBars: 1 }
    }
  ];

  const byId = Object.fromEntries(SYMBOLS.map(s => [s.id, s]));

  globalThis.LAUNDRY_DATA = { CATEGORIES, SYMBOLS, PRESETS, byId, renderSvg, categoryIcon };
})();
