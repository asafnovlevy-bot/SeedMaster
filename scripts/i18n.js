(() => {
  const LANGS = {
    he: { name: "עברית", dir: "rtl" },
    en: { name: "English", dir: "ltr" },
    ar: { name: "العربية", dir: "rtl" },
    zh: { name: "中文", dir: "ltr" },
    es: { name: "Español", dir: "ltr" }
  };
  const T = {
    "Edition":["מהדורה","Edition","الإصدار","版本","Edición"],
    "Minecraft version":["גרסת Minecraft","Minecraft version","إصدار Minecraft","Minecraft 版本","Versión de Minecraft"],
    "Measure from":["מדידה מנקודת","Measure from","القياس من","测量起点","Medir desde"],
    "World origin (0, 0)":["ראשית העולם (0, 0)","World origin (0, 0)","أصل العالم (0، 0)","世界原点 (0, 0)","Origen del mundo (0, 0)"],
    "Estimated world spawn":["נקודת הופעה משוערת","Estimated world spawn","نقطة الظهور المقدّرة","估算世界出生点","Aparición estimada"],
    "Exact world spawn":["נקודת הופעה מדויקת","Exact world spawn","نقطة الظهور الدقيقة","精确世界出生点","Aparición exacta"],
    "Origin is around 50x faster to search.":["חיפוש מהראשית מהיר בערך פי 50.","Origin is around 50x faster to search.","البحث من نقطة الأصل أسرع بنحو 50 مرة.","从原点搜索速度约快 50 倍。","Buscar desde el origen es unas 50 veces más rápido."],
    "Presets":["חיפושים מוכנים","Presets","إعدادات جاهزة","预设","Búsquedas predefinidas"],
    "Fills in a whole search in one click. Replaces whatever is ticked; your edition, version and target are left alone.":["מגדיר חיפוש שלם בלחיצה. מחליף את הבחירות, אך משאיר את המהדורה, הגרסה ונקודת המדידה.","Fills in a whole search in one click. Replaces whatever is ticked; your edition, version and target are left alone.","يُعدّ بحثًا كاملًا بنقرة واحدة. يستبدل الاختيارات فقط ويُبقي الإصدار والنسخة ونقطة القياس كما هي.","一键填写完整搜索条件。替换当前勾选项，但保留版本、平台和测量目标。","Configura una búsqueda completa con un clic. Sustituye las selecciones, pero conserva edición, versión y punto de referencia."],
    "Name this search":["תן שם לחיפוש","Name this search","سمِّ هذا البحث","为此搜索命名","Nombre de esta búsqueda"],
    "Save current":["שמור נוכחי","Save current","حفظ الحالي","保存当前设置","Guardar actual"],
    "Structures":["מבנים","Structures","الهياكل","建筑","Estructuras"],
    "Every criterion you tick must be satisfied inside the radius.":["כל תנאי שתסמן חייב להתקיים בתוך טווח המרחק.","Every criterion you tick must be satisfied inside the radius.","يجب أن يتحقق كل شرط تحدده ضمن نطاق المسافة.","勾选的每项条件都必须在指定半径内满足。","Cada criterio seleccionado debe cumplirse dentro del radio."],
    "Biomes":["ביומות","Biomes","المناطق الحيوية","生物群系","Biomas"],
    "Sampled on a grid around the target. Slower than structure searches.":["נבדקות ברשת דגימה סביב היעד. חיפוש ביומות איטי יותר מחיפוש מבנים.","Sampled on a grid around the target. Slower than structure searches.","يتم فحصها على شبكة حول الهدف. البحث عن المناطق الحيوية أبطأ من البحث عن الهياكل.","在目标周围按网格采样。搜索生物群系比搜索建筑更慢。","Se muestrean en una cuadrícula alrededor del objetivo. Es más lento que buscar estructuras."],
    "Selected (":["נבחרו (","Selected (","المحدد (","已选择 (","Seleccionados ("],
    "Leave a dropdown on \"Any\" to not care about that detail.":["השאר על „כלשהו” אם הפרט הזה לא משנה לך.","Leave a dropdown on \"Any\" to not care about that detail.","اترك القائمة على «أيّ» إذا لم يكن هذا التفصيل مهمًا.","若不限制该细节，请保留“任意”。","Deja «Cualquiera» si ese detalle no importa."],
    "Proximity rules":["כללי קרבה","Proximity rules","قواعد التقارب","邻近规则","Reglas de proximidad"],
    "Add proximity rule":["הוסף כלל קרבה","Add proximity rule","إضافة قاعدة تقارب","添加邻近规则","Añadir regla de proximidad"],
    "Advanced":["מתקדם","Advanced","متقدم","高级","Avanzado"],
    "Start seed":["סיד התחלתי","Start seed","بذرة البداية","起始种子","Semilla inicial"],
    "random":["אקראי","random","عشوائي","随机","aleatoria"],
    "Stop after":["עצור אחרי","Stop after","إيقاف بعد","停止条件","Detener después de"],
    "matches":["תוצאות","matches","نتائج","个匹配结果","resultados"],
    "Worker threads":["תהליכי חיפוש","Worker threads","مسارات المعالجة","工作线程","Hilos de trabajo"],
    "0 = auto (one per CPU core)":["0 = אוטומטי (אחד לכל ליבת מעבד)","0 = auto (one per CPU core)","0 = تلقائي (مسار لكل نواة معالج)","0 = 自动（每个 CPU 核心一个）","0 = automático (uno por núcleo de CPU)"],
    "Double-check against the exact spawn":["בדיקה נוספת מול נקודת ההופעה המדויקת","Double-check against the exact spawn","تحقق إضافي من نقطة الظهور الدقيقة","根据精确出生点再次验证","Verificar también desde la aparición exacta"],
    "Check one seed":["בדיקת סיד יחיד","Check one seed","فحص بذرة واحدة","检查单个种子","Comprobar una semilla"],
    "paste a seed":["הדבק סיד","paste a seed","ألصق بذرة","粘贴种子","Pega una semilla"],
    "Check":["בדוק","Check","فحص","检查","Comprobar"],
    "Search seeds":["חפש סידים","Search seeds","ابحث عن البذور","搜索种子","Buscar semillas"],
    "Pause":["השהה","Pause","إيقاف مؤقت","暂停","Pausar"],
    "Stop":["עצור","Stop","إيقاف","停止","Detener"],
    "Clear results":["נקה תוצאות","Clear results","مسح النتائج","清除结果","Borrar resultados"],
    "Loading engine...":["טוען מנוע חיפוש...","Loading engine...","جارٍ تحميل محرك البحث...","正在加载搜索引擎…","Cargando el motor…"],
    "seeds scanned":["סידים שנבדקו","seeds scanned","بذور تم فحصها","已扫描种子","semillas analizadas"],
    "threads":["תהליכי חיפוש","threads","مسارات","线程","hilos"],
    "No results yet. Pick some structures and hit search.":["עדיין אין תוצאות. בחר מבנים או ביומות ולחץ על חיפוש.","No results yet. Pick some structures and hit search.","لا توجد نتائج بعد. اختر هياكل أو مناطق حيوية ثم ابدأ البحث.","暂无结果。选择建筑或生物群系后开始搜索。","Aún no hay resultados. Elige estructuras o biomas e inicia la búsqueda."],
    "Results":["תוצאות","Results","النتائج","结果","Resultados"],
    "Saved seeds":["סידים שמורים","Saved seeds","البذور المحفوظة","已保存的种子","Semillas guardadas"],
    "Accuracy & limitations":["דיוק ומגבלות","Accuracy & limitations","الدقة والقيود","准确性与限制","Precisión y limitaciones"],
    "System":["מערכת","System","النظام","系统","Sistema"],
    "GitHub":["GitHub","GitHub","GitHub","GitHub","GitHub"],
    "Java":["Java","Java","Java","Java","Java"],
    "Bedrock":["Bedrock","Bedrock","Bedrock","基岩版","Bedrock"],
    "Popular":["פופולריות","Popular","شائعة","常见","Populares"],
    "Exotic":["מיוחדות","Exotic","نادرة","特殊","Exóticos"],
    "Any":["כלשהו","Any","أيّ","任意","Cualquiera"],
    "Village":["כפר","Village","قرية","村庄","Aldea"],
    "Ruined portal":["שער הרוס","Ruined portal","بوابة مدمرة","废弃传送门","Portal en ruinas"],
    "Pillager outpost":["מוצב שודדים","Pillager outpost","موقع قطاع الطرق","掠夺者前哨站","Puesto de saqueadores"],
    "Desert pyramid":["פירמידה מדברית","Desert pyramid","هرم صحراوي","沙漠神殿","Pirámide del desierto"],
    "Jungle temple":["מקדש ג'ונגל","Jungle temple","معبد الأدغال","丛林神庙","Templo de la jungla"],
    "Witch hut":["בקתה של מכשפה","Witch hut","كوخ الساحرة","女巫小屋","Cabaña de bruja"],
    "Igloo":["איגלו","Igloo","كوخ ثلجي","雪屋","Iglú"],
    "Ocean monument":["מקדש האוקיינוס","Ocean monument","نصب المحيط","海底神殿","Monumento oceánico"],
    "Woodland mansion":["אחוזת יער","Woodland mansion","قصر الغابة","林地府邸","Mansión del bosque"],
    "Ancient city":["עיר עתיקה","Ancient city","مدينة عتيقة","远古城市","Ciudad antigua"],
    "Trial chamber":["תא ניסויים","Trial chamber","قاعة المحاكمة","试炼密室","Cámara de pruebas"],
    "Trail ruins":["שרידי שביל","Trail ruins","أطلال المسار","踪迹废墟","Ruinas del sendero"],
    "Ocean ruin":["חורבה באוקיינוס","Ocean ruin","أطلال المحيط","海洋废墟","Ruina oceánica"],
    "Shipwreck":["ספינה טרופה","Shipwreck","حطام سفينة","沉船","Naufragio"],
    "Buried treasure":["אוצר קבור","Buried treasure","كنز مدفون","埋藏的宝藏","Tesoro enterrado"],
    "Mineshaft":["מכרה נטוש","Mineshaft","منجم مهجور","废弃矿井","Mina abandonada"],
    "Desert well":["באר מדברית","Desert well","بئر صحراوية","沙漠水井","Pozo del desierto"],
    "Amethyst geode":["חלל אמטיסט","Amethyst geode","جيود الجمشت","紫水晶洞","Geoda de amatista"],
    "Stronghold":["מעוז","Stronghold","معقل","要塞","Fortaleza"],
    "Nether fortress":["מבצר נט'ר","Nether fortress","حصن النذر","下界要塞","Fortaleza del Nether"],
    "Bastion remnant":["שריד бастיון","Bastion remnant","بقايا الحصن","堡垒遗迹","Bastión"],
    "Nether ruined portal":["שער נט'ר הרוס","Nether ruined portal","بوابة نذر مدمرة","下界废弃传送门","Portal en ruinas del Nether"],
    "End city":["עיר האנד","End city","مدينة النهاية","末地城","Ciudad del End"],
    "End gateway":["שער מעבר לאנד","End gateway","بوابة النهاية","末地折跃门","Portal del End"],
    "Plains":["מישורים","Plains","سهول","平原","Llanuras"],
    "Forest":["יער","Forest","غابة","森林","Bosque"],
    "Birch forest":["יער ליבנה","Birch forest","غابة البتولا","桦木森林","Bosque de abedules"],
    "Dark forest":["יער אפל","Dark forest","غابة مظلمة","黑森林","Bosque oscuro"],
    "Taiga":["טייגה","Taiga","تايغا","针叶林","Taiga"],
    "Desert":["מדבר","Desert","صحراء","沙漠","Desierto"],
    "Savanna":["סוואנה","Savanna","سافانا","热带草原","Sabana"],
    "Jungle":["ג'ונגל","Jungle","أدغال","丛林","Jungla"],
    "Swamp":["ביצה","Swamp","مستنقع","沼泽","Pantano"],
    "Snowy plains":["מישורים מושלגים","Snowy plains","سهول ثلجية","积雪平原","Llanuras nevadas"],
    "Meadow":["אחו","Meadow","مرج","草甸","Pradera"],
    "Ocean":["אוקיינוס","Ocean","محيط","海洋","Océano"],
    "Beach":["חוף","Beach","شاطئ","海滩","Playa"],
    "Mushroom fields":["שדות פטריות","Mushroom fields","حقول الفطر","蘑菇岛","Campos de champiñones"],
    "Cherry grove":["חורשת דובדבן","Cherry grove","بستان الكرز","樱花树林","Arboleda de cerezos"],
    "Dappled forest":["יער מנומר","Dappled forest","غابة مرقطة","斑驳森林","Bosque moteado"],
    "Ice spikes":["עמודי קרח","Ice spikes","أعمدة جليدية","冰刺之地","Picos de hielo"],
    "Flower forest":["יער פרחים","Flower forest","غابة الزهور","繁花森林","Bosque de flores"],
    "Old growth birch forest":["יער ליבנה עתיק","Old growth birch forest","غابة بتولا قديمة","原始桦木森林","Bosque de abedules antiguo"],
    "Bamboo jungle":["ג'ונגל במבוק","Bamboo jungle","أدغال الخيزران","竹林","Jungla de bambú"],
    "Mangrove swamp":["ביצת מנגרובים","Mangrove swamp","مستنقع المانغروف","红树林沼泽","Pantano de manglares"],
    "Pale garden":["גן חיוור","Pale garden","حديقة شاحبة","苍白花园","Jardín pálido"],
    "Badlands":["אדמות צחراיות","Badlands","الأراضي الوعرة","恶地","Tierras baldías"],
    "Eroded badlands":["אדמות צחיחות סחופות","Eroded badlands","الأراضي الوعرة المتآكلة","风蚀恶地","Tierras baldías erosionadas"],
    "Jagged peaks":["פסגות משוננות","Jagged peaks","قمم وعرة","尖峭山峰","Picos escarpados"],
    "Deep dark":["מעמקים אפלים","Deep dark","الظلام العميق","深暗之域","Oscuridad profunda"],
    "Sulfur caves":["מערות גופרית","Sulfur caves","كهوف الكبريت","硫磺洞穴","Cuevas de azufre"],
    "Lush caves":["מערות שופעות","Lush caves","كهوف وارفة","繁茂洞穴","Cuevas frondosas"],
    "Dripstone caves":["מערות נטיפים","Dripstone caves","كهوف الهوابط","溶洞","Cuevas de estalactitas"],
    "Find Minecraft seeds with the structures and biomes you want.":["מצאו סידים של Minecraft עם המבנים והביומות שאתם רוצים.","Find Minecraft seeds with the structures and biomes you want.","اعثر على بذور Minecraft التي تحتوي على الهياكل والمناطق الحيوية التي تريدها.","寻找包含所需建筑和生物群系的 Minecraft 种子。","Encuentra semillas de Minecraft con las estructuras y biomas que quieras."],
    "Welcome to SeedMaster":["ברוכים הבאים ל־SeedMaster","Welcome to SeedMaster","مرحبًا بك في SeedMaster","欢迎使用 SeedMaster","Te damos la bienvenida a SeedMaster"],
    "Build Minecraft seed searches across structures and biomes. Choose your edition, version, distance rules and search target.":["בנו חיפושי סידים לפי מבנים וביומות. בחרו מהדורה, גרסה, מרחקים ונקודת חיפוש.","Build Minecraft seed searches across structures and biomes. Choose your edition, version, distance rules and search target.","أنشئ عمليات بحث عن بذور Minecraft حسب الهياكل والمناطق الحيوية. اختر الإصدار وقواعد المسافة وهدف البحث.","按建筑和生物群系创建 Minecraft 种子搜索。选择版本、距离规则和搜索目标。","Crea búsquedas de semillas según estructuras y biomas. Elige edición, versión, distancias y objetivo."],
    "Found":["נמצאו","Found","تم العثور على","找到","Encontradas"],
    "Stopped after":["החיפוש נעצר לאחר","Stopped after","توقف البحث بعد","已停止，扫描了","Búsqueda detenida tras"],
    "No matches yet":["עדיין אין התאמות","No matches yet","لا توجد نتائج بعد","暂未找到匹配项","Aún no hay coincidencias"],
    "No matches in":["לא נמצאו התאמות בתוך","No matches in","لا توجد نتائج ضمن","未找到匹配项，扫描范围","No hay coincidencias en"],
    "Search complete":["החיפוש הסתיים","Search complete","اكتمل البحث","搜索完成","Búsqueda completada"],
    "Delete preset":["מחק חיפוש שמור","Delete preset","حذف الإعداد","删除预设","Eliminar búsqueda"],
    "Delete":["מחק","Delete","حذف","删除","Eliminar"],
    "Save current":["שמור נוכחי","Save current","حفظ الحالي","保存当前设置","Guardar actual"],
    "Name for a saved preset":["שם לחיפוש שמור","Name for a saved preset","اسم إعداد محفوظ","已保存预设的名称","Nombre de búsqueda guardada"],
    "Share":["שתף","Share","مشاركة","分享","Compartir"],
    "Copy":["העתק","Copy","نسخ","复制","Copiar"],
    "Map":["מפה","Map","خريطة","地图","Mapa"],
    "Close":["סגור","Close","إغلاق","关闭","Cerrar"],
    "Copy seed":["העתק סיד","Copy seed","نسخ البذرة","复制种子","Copiar semilla"],
    "Show map":["הצג מפה","Show map","عرض الخريطة","显示地图","Mostrar mapa"],
    "Hide map":["הסתר מפה","Hide map","إخفاء الخريطة","隐藏地图","Ocultar mapa"],
    "Language":["שפה","Language","اللغة","语言","Idioma"],
    "© 2026 SeedMaster. All rights reserved for original design, branding and site content. Third-party components retain their own licenses.":["© 2026 SeedMaster. כל הזכויות שמורות לעיצוב, למותג ולתוכן המקורי של האתר. רכיבי צד שלישי כפופים לרישיונות שלהם.","© 2026 SeedMaster. All rights reserved for original design, branding and site content. Third-party components retain their own licenses.","© 2026 SeedMaster. جميع الحقوق محفوظة للتصميم والعلامة التجارية ومحتوى الموقع الأصلي. تخضع مكونات الجهات الخارجية لتراخيصها الخاصة.","© 2026 SeedMaster。网站原创设计、品牌和内容保留所有权利。第三方组件仍受其各自许可证约束。","© 2026 SeedMaster. Todos los derechos reservados para el diseño, la marca y el contenido original del sitio. Los componentes de terceros conservan sus propias licencias."],
    "About":["אודות","About","حول الموقع","关于我们","Acerca de"],
    "Choose language":["בחרו שפה","Choose language","اختر اللغة","选择语言","Elegir idioma"],
    "Hi, I’m Asaf. I’m 11 years old, and I created this website to find Minecraft seeds easily and efficiently. Thank you for everything! I hope you enjoy the website and find it useful.":["היי, אני אסף, אני ילד בן 11 ויצרתי את האתר הזה כדי למצוא סידים בקלות וביעילות. תודה על הכול, ואני מקווה שאתם נהנים מהאתר ומוצאים בו שימוש!","Hi, I’m Asaf. I’m 11 years old, and I created this website to find Minecraft seeds easily and efficiently. Thank you for everything! I hope you enjoy the website and find it useful.","مرحبًا، أنا آساف، عمري 11 عامًا، وأنشأت هذا الموقع للعثور على بذور Minecraft بسهولة وكفاءة. شكرًا لكم على كل شيء! أتمنى أن تستمتعوا بالموقع وأن تجدوه مفيدًا.","大家好，我叫 Asaf，今年 11 岁。我创建这个网站是为了让大家更轻松、高效地寻找 Minecraft 种子。感谢大家的支持！希望你们喜欢这个网站，并觉得它有用！","¡Hola! Soy Asaf, tengo 11 años y creé este sitio web para encontrar semillas de Minecraft de forma fácil y eficiente. ¡Gracias por todo! Espero que disfruten del sitio y les resulte útil."],
    "Engine and third-party license notices":["הודעות רישוי למנוע ולרכיבי צד שלישי","Engine and third-party license notices","إشعارات تراخيص المحرك ومكونات الجهات الخارجية","引擎和第三方许可证声明","Avisos de licencia del motor y de terceros"]
  };
  const langKey = "seedmaster:language";
  const codes=["he","en","ar","zh","es"];
  const labels={he:"עברית",en:"English",ar:"العربية",zh:"中文",es:"Español"};
  let lang="he";
  const textOriginal=new WeakMap(), textApplied=new WeakMap(), attrOriginal=new WeakMap(), attrApplied=new WeakMap();
  const sources=new Map();
  for(const [key,row] of Object.entries(T)){
    sources.set(key,row);
    for(const variant of row) if(variant && !sources.has(variant)) sources.set(variant,row);
  }
  const orderedSources=[...sources.keys()].sort((a,b)=>b.length-a.length);
  const byFirst=new Map();
  for(const source of orderedSources){
    const first=source[0];
    if(!byFirst.has(first))byFirst.set(first,[]);
    byFirst.get(first).push(source);
  }
  const translate=value=>{
    const input=String(value??"");
    const index=codes.indexOf(lang);
    let output="",position=0;
    while(position<input.length){
      const candidates=byFirst.get(input[position])||[];
      let matched=null;
      for(const source of candidates){if(input.startsWith(source,position)){matched=source;break;}}
      if(matched){
        const row=sources.get(matched);
        output+=row?.[index]??matched;
        position+=matched.length;
      }else{output+=input[position];position++;}
    }
    return output;
  };
  const translateNode=node=>{
    const current=node.nodeValue||"";
    if(!textOriginal.has(node)||textApplied.get(node)!==current)textOriginal.set(node,current);
    const next=translate(textOriginal.get(node));
    if(next!==current){textApplied.set(node,next);node.nodeValue=next;}else textApplied.set(node,current);
  };
  const translateAttribute=(el,attr)=>{
    const current=el.getAttribute(attr);if(current===null)return;
    let originals=attrOriginal.get(el),applied=attrApplied.get(el);
    if(!originals){originals=new Map();attrOriginal.set(el,originals);}
    if(!applied){applied=new Map();attrApplied.set(el,applied);}
    if(!originals.has(attr)||applied.get(attr)!==current)originals.set(attr,current);
    const next=translate(originals.get(attr));
    if(next!==current){applied.set(attr,next);el.setAttribute(attr,next);}else applied.set(attr,current);
  };
  const translateTree=root=>{
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())translateNode(walker.currentNode);
    const elements=[];if(root.nodeType===Node.ELEMENT_NODE)elements.push(root);
    root.querySelectorAll?.("*").forEach(el=>elements.push(el));
    for(const el of elements)for(const attr of ["placeholder","aria-label","title"])translateAttribute(el,attr);
  };
  const getLang=()=>{try{const saved=localStorage.getItem(langKey);if(saved&&LANGS[saved])return saved;}catch{}return "he";};
  const apply=next=>{
    if(!LANGS[next])return;lang=next;try{localStorage.setItem(langKey,lang);}catch{}
    document.documentElement.lang=lang;document.documentElement.dir=LANGS[lang].dir;document.documentElement.dataset.language=lang;
    translateTree(document.body);
    const select=document.getElementById("seedmaster-language");if(select&&select.value!==lang)select.value=lang;
  };
  const installObserver=()=>{
    if(window.__seedMasterLanguageObserver)window.__seedMasterLanguageObserver.disconnect();
    const observer=new MutationObserver(records=>{
      for(const record of records){
        if(record.type==="childList")record.addedNodes.forEach(node=>{
          if(node.nodeType===Node.ELEMENT_NODE)translateTree(node);else if(node.nodeType===Node.TEXT_NODE)translateNode(node);
        });
        else if(record.type==="characterData")translateNode(record.target);
        else if(record.type==="attributes")translateAttribute(record.target,record.attributeName);
      }
    });
    observer.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
    window.__seedMasterLanguageObserver=observer;
  };
  const boot=()=>{
    const topbar=document.querySelector(".topbar");if(!topbar)return;
    let actions=topbar.querySelector(".topbar-actions");if(!actions){actions=document.createElement("div");actions.className="topbar-actions";topbar.append(actions);}
    let wrap=document.querySelector("[data-seedmaster-language]");
    if(!wrap){
      wrap=document.createElement("label");wrap.className="language-control";wrap.dataset.seedmasterLanguage="true";
      wrap.innerHTML='<span class="language-globe" aria-hidden="true">◎</span><span class="language-label">Choose language</span><select id="seedmaster-language" aria-label="Choose language"></select>';
      const select=wrap.querySelector("select");
      for(const [code,name] of Object.entries(labels)){const option=document.createElement("option");option.value=code;option.textContent=name;select.append(option);}
      select.addEventListener("change",()=>apply(select.value));actions.prepend(wrap);
    }
    const select=wrap.querySelector("select");if(select)select.value=getLang();
    apply(getLang());installObserver();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();