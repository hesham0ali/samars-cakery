/* بيانات المنتجات — عدّل هنا الأسماء والأسعار والصور */
window.SC = {
  phone: '201060059480',            // رقم الواتساب بالصيغة الدولية
  city: 'الإسكندرية',
  currency: 'ج.م',
  products: [
    {
      id: 'candy-cane', name: 'كوكيز عصا الحلوى', price: 270, unit: 'بوكس 12',
      tags: ['cookies', 'seasonal'], img: 'candy-cane',
      desc: 'عجينة زبدة طرية بلونين، مشكّلة يدويًا على شكل عصا الكريسماس. حلاوة خفيفة وقوام هش، والشكل وحده بيكمّل أي سفرة أو بوكس هدية.'
    },
    {
      id: 'choco-houses', name: 'كوكيز بيوت الشوكولاتة', price: 285, unit: 'بوكس 8',
      tags: ['cookies', 'seasonal'], img: 'choco-houses',
      desc: 'كوكيز مغطّى بالكامل بشوكولاتة بالحليب ومضغوط بنقشة بيوت وأشجار الكريسماس. مقرمش من بره وطري من جوه.'
    },
    {
      id: 'butter-embossed', name: 'كوكيز الزبدة المنقوشة', price: 255, unit: 'بوكس 10',
      tags: ['cookies'], img: 'butter-embossed',
      desc: 'كوكيز زبدة كلاسيكي بنقشات غزلان وأشجار محفورة بقوالب خشبية. بزبدة حقيقية وفانيليا، من غير أي ألوان صناعية.'
    },
    {
      id: 'mini-choco', name: 'كوكيز الشوكولاتة الميني', price: 240, unit: 'بوكس 20',
      tags: ['cookies'], img: 'mini-choco',
      desc: 'قطع صغيرة بحجم اللقمة، نصها مغموس في شوكولاتة بالحليب. الأنسب للضيافة ولعلب التوزيعات.'
    },
    {
      id: 'iced-snow', name: 'كوكيز الثلج المزيّنة', price: 330, unit: 'بوكس 9',
      tags: ['cookies', 'seasonal'], img: 'iced-snow',
      desc: 'ندفات ثلج وأشجار وشخصيات مزيّنة بالرويال آيسنج بالذهبي والفضي، واحدة واحدة بالإيد. كل قطعة مختلفة عن التانية.'
    },
    {
      id: 'characters', name: 'كوكيز شخصيات الكريسماس', price: 360, unit: 'بوكس 6',
      tags: ['cookies', 'seasonal'], img: 'characters',
      desc: 'سانتا، رجل الثلج، شجرة الكريسماس، وكوكيز الرنة المرسومة بالتفصيل. أكبر حجمًا وأغنى في التزيين — الأفضل كهدية.'
    },
    {
      id: 'white-box', name: 'بوكس هدايا الكريسماس الأبيض', price: 495, unit: '12 قطعة',
      tags: ['gifts', 'seasonal'], img: 'white-box',
      gallery: ['white-box', 'iced-snow', 'characters', 'butter-embossed'],
      sizes: [{ label: 'بوكس 6', price: 285 }, { label: 'بوكس 12', price: 495 }, { label: 'بوكس 24', price: 930 }],
      desc: 'بوكس أبيض أنيق بغطاء شفاف، متعبّى بكوكيز مزيّن مشكّل. يجي معه كرت إهداء مكتوب بخط اليد.'
    },
    {
      id: 'red-box', name: 'بوكس الكريسماس بالشريط الأحمر', price: 555, unit: '16 قطعة',
      tags: ['gifts', 'seasonal'], img: 'red-ribbon-box',
      gallery: ['red-ribbon-box', 'white-box', 'characters', 'iced-snow'],
      sizes: [{ label: 'بوكس 6', price: 285 }, { label: 'بوكس 12', price: 495 }, { label: 'بوكس 24', price: 930 }],
      desc: 'تشكيلة مختارة من كوكيز الكريسماس: عصا الحلوى، بيوت الشوكولاتة، وكوكيز مزيّنة بالرويال آيسنج. بوكس شفاف مربوط بشريط أحمر ومعه كرت إهداء وستيكر البراند.'
    },
    {
      id: 'box-chocolate-lovers', name: 'بوكس Chocolate Lovers', price: 160, unit: 'كوكيز كبيرة + 15 ميني',
      tags: ['gifts', 'seasonal'], img: 'box-chocolate-lovers',
      desc: 'قطعة كوكيز كبيرة غرقانة شوكولاتة، ومعها 15 قطعة ميني شوكولاتة بأشكال الكريسماس.'
    },
    {
      id: 'box-4pc', name: 'بوكس الكوكيز — 4 قطع', price: 160, unit: '4 قطع',
      tags: ['gifts', 'seasonal'], img: null,
      desc: 'بوكس مميز يحتوي على 4 قطع كوكيز متنوعة.'
    },
    {
      id: 'box-6pc', name: 'بوكس الكوكيز — 6 قطع', price: 300, unit: '6 قطع',
      tags: ['gifts', 'seasonal'], img: 'box-6pc',
      desc: '6 قطع كوكيز بتصميمات ونكهات متنوعة.'
    },
    {
      id: 'box-9pc', name: 'بوكس الكوكيز — 9 قطع', price: 450, unit: '9 قطع',
      tags: ['gifts', 'seasonal'], img: 'box-9pc',
      desc: '9 قطع كوكيز بتفاصيل كريسماس مميزة.'
    },
    {
      id: 'box-family', name: 'بوكس العيلة — Family Cookie Box', price: 950, unit: '20 قطعة',
      tags: ['gifts', 'seasonal'], img: 'box-family',
      desc: 'بوكس العيلة الكبير، 20 قطعة كوكيز متنوعة ومميزة.'
    },
    {
      id: 'box-coloring', name: 'بوكس التلوين — Christmas Coloring Box', price: 220, unit: '4 قطع + أدوات تلوين',
      tags: ['gifts', 'seasonal'], img: 'box-coloring',
      desc: '4 قطع كوكيز مع أدوات الرسم والتلوين — تجربة ممتعة للأطفال والكبار.'
    },
    {
      id: 'cake-dates', name: 'كيكة التمر والتوفي', price: 360, unit: 'حجم وسط',
      tags: ['cakes'], img: null,
      desc: 'كيكة تمر رطبة بصوص التوفي الدافي، تتقدّم سخنة أو على درجة حرارة الغرفة.'
    },
    {
      id: 'cake-basque', name: 'كيكة الباسك بالفانيلا', price: 420, unit: 'حجم وسط',
      tags: ['cakes'], img: null,
      desc: 'باسك تشيز كيك بوجه محروق وقلب كريمي بالفانيلا. تتقدّم باردة.'
    },
    {
      id: 'cake-redvelvet', name: 'كيكة الرد فلفت بالجبن', price: 405, unit: 'حجم وسط',
      tags: ['cakes'], img: null,
      desc: 'طبقات رد فلفت بكريمة الجبن، مش تقيلة على المعدة ومتوازنة في السكر.'
    }
  ],
  categories: [
    { id: 'all', label: 'الكل' },
    { id: 'cookies', label: 'كوكيز' },
    { id: 'cakes', label: 'كيك' },
    { id: 'gifts', label: 'بوكسات هدايا' },
    { id: 'seasonal', label: 'موسمي' }
  ]
};
