/* Language and colour mode. Loaded in <head> so the page never flashes the wrong one.
   To edit a translation, change its line below: [English, French, Arabic]. */
{
  const L = [
    // header, opening
    ['Skip to the projects', 'Aller aux projets', 'الانتقال إلى المشاريع'],
    ['Work', 'Projets', 'المشاريع'],
    ['About', 'À propos', 'نبذة'],
    ['Contact', 'Contact', 'تواصل'],
    ['Language', 'Langue', 'اللغة'],
    ['Switch to dark mode', 'Passer en mode sombre', 'التبديل إلى الوضع الداكن'],
    ['Switch to light mode', 'Passer en mode clair', 'التبديل إلى الوضع الفاتح'],
    ['AI and data science engineer. I make forecasting, language and energy tools that people can trust.', 'Ingénierie en IA et science des données. Je conçois des outils de prévision, d’analyse du langage et d’énergie auxquels on peut se fier.', 'هندسة الذكاء الاصطناعي وعلم البيانات. أطوّر أدوات موثوقة للتنبؤ وتحليل اللغة والطاقة.'],

    // HEnergy screen
    ['Bedroom 14 m²', 'Chambre 14 m²', 'غرفة 14 م²'],
    ['Hall 9 m²', 'Hall 9 m²', 'بهو 9 م²'],
    ['Kitchen 11 m²', 'Cuisine 11 m²', 'مطبخ 11 م²'],
    ['Living 24 m²', 'Séjour 24 m²', 'صالون 24 م²'],
    ['Heating need', 'Besoin de chauffage', 'احتياج التدفئة'],
    ['kWh/m²·yr', 'kWh/m²·an', 'kWh/m² سنويًا'],
    ['Wall U-value', 'Coefficient U du mur', 'معامل U للجدار'],
    ['0.40', '0,40', '0.40'],
    ['No insulation', 'Sans isolation', 'بدون عزل'],
    ['4 cm', '4 cm', '4 سم'],
    ['8 cm, best cost', '8 cm, coût optimal', '8 سم، أفضل تكلفة'],
    ['12 cm', '12 cm', '12 سم'],

    // PharmaDash screen
    ['Dashboard', 'Tableau de bord', 'لوحة القيادة'],
    ['Stock levels', 'Niveaux de stock', 'مستويات المخزون'],
    ['Consumption', 'Consommation', 'الاستهلاك'],
    ['Forecasts', 'Prévisions', 'التوقعات'],
    ['Alerts', 'Alertes', 'التنبيهات'],
    ['Expiry', 'Péremption', 'انتهاء الصلاحية'],
    ['Products tracked', 'Produits suivis', 'منتجات متابَعة'],
    ['Below safety stock', 'Sous le stock de sécurité', 'دون مخزون الأمان'],
    ['Expiring in 60 days', 'Périmés sous 60 jours', 'تنتهي خلال 60 يومًا'],
    ['Paracetamol 1 g, daily use and 25-day forecast', 'Paracétamol 1 g, usage quotidien et prévision à 25 jours', 'باراسيتامول 1 غ، الاستهلاك اليومي وتوقع 25 يومًا'],
    ['Paracetamol 1 g, daily use and forecast', 'Paracétamol 1 g, usage quotidien et prévision', 'باراسيتامول 1 غ، الاستهلاك اليومي والتوقع'],
    ['Paracetamol 1 g inj.', 'Paracétamol 1 g inj.', 'باراسيتامول 1 غ حقن'],
    ['Ceftriaxone 1 g', 'Ceftriaxone 1 g', 'سيفترياكسون 1 غ'],
    ['Omeprazole 40 mg', 'Oméprazole 40 mg', 'أوميبرازول 40 ملغ'],
    ['Enoxaparin 4000 IU', 'Énoxaparine 4000 UI', 'إينوكسابارين 4000 وحدة'],
    ['6 days', '6 jours', '6 أيام'],
    ['9 days', '9 jours', '9 أيام'],
    ['24 days', '24 jours', '24 يومًا'],
    ['31 days', '31 jours', '31 يومًا'],
    ['7 days', '7 jours', '7 أيام'],
    ['30 days', '30 jours', '30 يومًا'],
    ['90 days', '90 jours', '90 يومًا'],
    ['Order', 'Commander', 'للطلب'],
    ['OK', 'OK', 'كافٍ'],
    ['60 days ago', 'il y a 60 jours', 'قبل 60 يومًا'],
    ['in 7 days', 'dans 7 jours', 'بعد 7 أيام'],
    ['in 30 days', 'dans 30 jours', 'بعد 30 يومًا'],
    ['in 90 days', 'dans 90 jours', 'بعد 90 يومًا'],
    ['Today', 'Aujourd’hui', 'اليوم'],
    ['Forecast, 80% interval', 'Prévision, intervalle à 80 %', 'التوقع، مجال 80%'],

    // PharmaDash
    ['What will the hospital pharmacy need next month?', 'De quoi la pharmacie de l’hôpital aura-t-elle besoin le mois prochain ?', 'ما الذي ستحتاجه صيدلية المستشفى الشهر المقبل؟'],
    ['Consumption is extracted from Odoo stock movements, cleaned, and forecast for the 100 most-used products. The model knows Algeria’s calendar: the Friday–Saturday weekend, public holidays and Ramadan.', 'La consommation est extraite des mouvements de stock Odoo, nettoyée, puis prévue pour les 100 produits les plus utilisés. Le modèle connaît le calendrier algérien : le week-end du vendredi et samedi, les jours fériés et le Ramadan.', 'يُستخرج الاستهلاك من حركات المخزون في Odoo، ثم تُنظَّف البيانات ويُتوقَّع استهلاك أكثر 100 منتج استعمالًا. يراعي النموذج التقويم الجزائري: عطلة الجمعة والسبت، والأعياد الرسمية، وشهر رمضان.'],
    ['lower error than the best baseline, over three rolling cut-offs', 'd’erreur en moins que la meilleure méthode de référence, sur trois périodes de test glissantes', 'خطأ أقل من أفضل طريقة مرجعية، عبر ثلاث فترات اختبار متتالية'],
    ['The dashboard puts stock levels, expiring lots and alerts beside each forecast. A Dockerised pipeline refreshes the data every week.', 'Le tableau de bord place les niveaux de stock, les lots bientôt périmés et les alertes à côté de chaque prévision. Un pipeline Docker actualise les données chaque semaine.', 'تعرض لوحة القيادة مستويات المخزون والدفعات القريبة من انتهاء الصلاحية والتنبيهات بجانب كل توقع. وتُحدَّث البيانات كل أسبوع عبر مسار آلي يعمل بـ Docker.'],
    ['EHPH Hospital, at Groupe des Sociétés Hasnaoui', 'Hôpital EHPH, au sein du Groupe des Sociétés Hasnaoui', 'مستشفى EHPH، ضمن Groupe des Sociétés Hasnaoui'],
    ['Private repository. Screen redrawn with invented figures.', 'Dépôt privé. Écran redessiné avec des chiffres fictifs.', 'مستودع خاص. الشاشة معاد رسمها بأرقام خيالية.'],

    // HEnergy
    ['How much insulation does this building need?', 'De quelle épaisseur d’isolant ce bâtiment a-t-il besoin ?', 'كم يحتاج هذا المبنى من العزل؟'],
    ['A pre-study simulator for new and existing buildings. It reads architectural plans, rebuilds the envelope façade by façade, runs a monthly energy balance, then compares insulation options by cost and prints a PDF report.', 'Un simulateur de pré-étude pour bâtiments neufs et existants. Il lit les plans d’architecte, reconstitue l’enveloppe façade par façade, calcule un bilan énergétique mensuel, puis compare le coût des solutions d’isolation et produit un rapport PDF.', 'محاكٍ للدراسة الأولية للمباني الجديدة والقائمة. يقرأ المخططات المعمارية، ويعيد بناء غلاف المبنى واجهةً بواجهة، ويحسب الميزان الطاقوي الشهري، ثم يقارن تكلفة خيارات العزل ويُصدر تقريرًا بصيغة PDF.'],
    ['Climate data for all 58 wilayas is built in, so it works offline.', 'Les données climatiques des 58 wilayas sont intégrées : il fonctionne donc hors ligne.', 'البيانات المناخية للولايات الـ58 مدمجة، لذلك يعمل دون إنترنت.'],
    ['Private repository. Simplified, redrawn screen.', 'Dépôt privé. Écran simplifié et redessiné.', 'مستودع خاص. شاشة مبسطة ومعاد رسمها.'],
    ['Drag to add insulation', 'Glissez pour ajouter de l’isolant', 'حرّك لإضافة العزل'],
    ['cm', 'cm', 'سم'],
    ['ISO 6946 method, common double brick wall, generic values.', 'Méthode ISO 6946, mur courant en double brique, valeurs génériques.', 'طريقة ISO 6946، جدار شائع من الطوب المزدوج، قيم عامة.'],
    ['less heat lost than the bare wall', 'de chaleur perdue en moins que le mur nu', 'أقل فقدانًا للحرارة من الجدار دون عزل'],
    ['The bare wall, before insulation', 'Le mur nu, avant isolation', 'الجدار قبل العزل'],
    ['Inside', 'Int.', 'الداخل'],
    ['Outside', 'Ext.', 'الخارج'],
    ['Brick', 'Brique', 'طوب'],
    ['Air', 'Air', 'هواء'],
    ['Insulation', 'Isolant', 'عازل'],

    // Sentiment
    ['Sentiment in Darija', 'Sentiments en darija', 'المشاعر بالدارجة'],
    ['Customers don’t pick one language, so the pipeline can’t either.', 'Les clients ne choisissent pas une seule langue. Le pipeline non plus.', 'الزبائن لا يكتبون بلغة واحدة، والنظام كذلك.'],
    ['It removes spam, detects the language of each social media comment, scores sentiment (emoji included), separates questions from opinions and finds recurring themes. An LLM turns the results into a PDF report for the team.', 'Il élimine le spam, détecte la langue de chaque commentaire, évalue le sentiment (emojis compris), sépare les questions des avis et repère les thèmes récurrents. Un LLM transforme les résultats en rapport PDF pour l’équipe.', 'يزيل الرسائل المزعجة، ويتعرف على لغة كل تعليق، ويقيّم المشاعر (بما فيها الرموز التعبيرية)، ويفصل الأسئلة عن الآراء، ويستخرج المواضيع المتكررة. ثم يحوّل نموذج لغوي النتائج إلى تقرير PDF للفريق.'],
    ['El Medina Center and other group brands', 'El Medina Center et d’autres marques du groupe', 'El Medina Center وعلامات أخرى للمجموعة'],
    ['Comments and readings written by hand for this page', 'Commentaires et analyses rédigés à la main pour cette page', 'التعليقات والتحليلات مكتوبة يدويًا لهذه الصفحة'],
    ['Darija', 'Darija', 'الدارجة'],
    ['Darija in Arabic script', 'Darija en arabe', 'الدارجة بحروف عربية'],
    ['Emoji', 'Emojis', 'رموز تعبيرية'],
    ['Darija, Latin letters', 'Darija, lettres latines', 'الدارجة بحروف لاتينية'],
    ['Darija, Arabic script', 'Darija, écriture arabe', 'الدارجة بحروف عربية'],
    ['Emoji only', 'Emojis uniquement', 'رموز تعبيرية فقط'],
    ['Sentiment', 'Sentiment', 'المشاعر'],
    ['Theme', 'Thème', 'الموضوع'],
    ['In English', 'En français', 'بالعربية الفصحى'],
    ['Positive', 'Positif', 'إيجابي'],
    ['Negative', 'Négatif', 'سلبي'],
    ['Neutral, a question', 'Neutre, une question', 'محايد، سؤال'],
    ['Atmosphere', 'Ambiance', 'الأجواء'],
    ['Prices', 'Prix', 'الأسعار'],
    ['None', 'Aucun', 'لا يوجد'],
    ['Lovely atmosphere, we’ll be back!', 'Très belle ambiance, on reviendra !', 'أجواء جميلة جدًا، سنعود!'],
    ['The car park is always full at weekends.', 'Déjà en français.', 'موقف السيارات ممتلئ دائمًا في نهاية الأسبوع.'],
    ['When does the centre open on Friday?', 'À quelle heure le centre ouvre-t-il le vendredi ?', 'مكتوب بالفصحى أصلًا.'],
    ['The shops are good, but prices are very high.', 'Les boutiques sont bien, mais les prix sont très élevés.', 'المحلات جيدة، لكن الأسعار مرتفعة جدًا.'],
    ['No words needed.', 'Pas besoin de mots.', 'لا حاجة إلى كلمات.'],

    // El Medina
    ['El Medina assistants', 'Assistants El Medina', 'مساعدا El Medina'],
    ['One answers messages. One drafts replies and waits for a human.', 'L’un répond aux messages. L’autre rédige des réponses et attend une validation humaine.', 'أحدهما يجيب عن الرسائل، والآخر يقترح الردود وينتظر موافقة بشرية.'],
    ['The Messenger bot handles opening hours, parking, directions and shop searches from prepared answers, and calls an LLM only when none of them fits. The comment assistant drafts replies in the customer’s language, but nothing goes public until someone approves it.', 'Le bot Messenger traite les horaires, le parking, l’itinéraire et la recherche de boutiques avec des réponses préparées, et ne fait appel à un LLM que si aucune ne convient. L’assistant de commentaires rédige des réponses dans la langue du client, mais rien n’est publié sans validation.', 'يجيب بوت Messenger عن أوقات العمل والموقف والموقع والبحث عن المتاجر من ردود جاهزة، ولا يستعين بنموذج لغوي إلا إذا لم يناسب أي منها السؤال. أما مساعد التعليقات فيقترح ردودًا بلغة الزبون، ولا يُنشر شيء قبل الموافقة عليه.'],
    ['Hello! How can I help?', 'Bonjour ! Comment puis-je vous aider ?', 'مرحبًا! كيف يمكنني المساعدة؟'],
    ['Merci!', 'Merci !', 'شكرًا!'],
    ['Welcome to El Medina Center.', 'Bienvenue à El Medina Center.', 'مرحبًا بكم في El Medina Center.'],
    ['How can I help you?', 'Comment puis-je vous aider ?', 'كيف يمكنني مساعدتكم؟'],
    ['Opening hours', 'Horaires', 'ساعات العمل'],
    ['Find a shop', 'Trouver une boutique', 'استفسار متجر'],
    ['Parking', 'Parking', 'الباركينج'],
    ['Location', 'Adresse', 'الموقع'],
    ['Here are this week’s opening hours.', 'Voici les horaires de cette semaine.', 'إليكم ساعات العمل لهذا الأسبوع.'],
    ['Which shop are you looking for? Type its name.', 'Quelle boutique cherchez-vous ? Écrivez son nom.', 'ما المتجر الذي تبحثون عنه؟ اكتبوا اسمه.'],
    ['Here is how to reach the car park.', 'Voici comment accéder au parking.', 'إليكم كيفية الوصول إلى موقف السيارات.'],
    ['Here is the centre on the map.', 'Voici le centre sur la carte.', 'إليكم موقع المركز على الخريطة.'],
    ['Comment', 'Commentaire', 'تعليق'],
    ['Draft', 'Brouillon', 'مسودة'],
    ['Edited draft', 'Brouillon modifié', 'مسودة معدّلة'],
    ['Published', 'Publié', 'منشور'],
    ['Approved by you', 'Validé par vous', 'تمت الموافقة'],
    ['Publish reply', 'Publier la réponse', 'نشر الرد'],
    ['Is there a play area for kids?', 'Y a-t-il un espace de jeux pour enfants ?', 'هل توجد مساحة ألعاب للأطفال؟'],
    ['AI draft, edit it if you like', 'Brouillon de l’IA, modifiable', 'مسودة الذكاء الاصطناعي، قابلة للتعديل'],
    ['Hello! Thank you for your question. We’ll check with the team and reply here shortly.', 'Bonjour ! Merci pour votre question. Nous vérifions avec l’équipe et vous répondons ici très vite.', 'مرحبًا! شكرًا على سؤالكم. سنتحقق مع الفريق ونرد عليكم هنا قريبًا.'],
    ['Private repositories. Simplified demos with invented messages.', 'Dépôts privés. Démos simplifiées avec des messages fictifs.', 'مستودعات خاصة. عروض مبسطة برسائل خيالية.'],

    // BI Bot
    ['Everyone gets their own page of the dashboard, before they ask.', 'Chacun reçoit sa page du tableau de bord, avant même de la demander.', 'كل شخص يتلقى صفحته من لوحة القيادة قبل أن يطلبها.'],
    ['The bot opens a Power BI report in a real browser, moves through its pages and filters, and captures each view. A mapping file says who should see what, and each person receives only their own.', 'Le bot ouvre un rapport Power BI dans un vrai navigateur, parcourt ses pages et ses filtres, et capture chaque vue. Un fichier de correspondance indique qui doit voir quoi, et chacun ne reçoit que sa part.', 'يفتح البوت تقرير Power BI في متصفح حقيقي، ويتنقل بين صفحاته ومرشحاته، ويلتقط كل عرض. ويحدد ملف مخصص من يرى ماذا، فلا يتلقى كل شخص إلا ما يخصه.'],
    ['Dashboard uses invented figures', 'Tableau de bord avec des chiffres fictifs', 'لوحة القيادة بأرقام خيالية'],
    ['View the code', 'Voir le code', 'عرض الشيفرة'],
    ['Sales by region', 'Ventes par région', 'المبيعات حسب المنطقة'],
    ['West', 'Ouest', 'الغرب'],
    ['Centre', 'Centre', 'الوسط'],
    ['East', 'Est', 'الشرق'],
    ['To: West region manager', 'À : responsable région Ouest', 'إلى: إدارة منطقة الغرب'],
    ['To: Centre region manager', 'À : responsable région Centre', 'إلى: إدارة منطقة الوسط'],
    ['To: East region manager', 'À : responsable région Est', 'إلى: إدارة منطقة الشرق'],
    ['Your West figures for today', 'Vos chiffres du jour, Ouest', 'أرقام اليوم لمنطقة الغرب'],
    ['Your Centre figures for today', 'Vos chiffres du jour, Centre', 'أرقام اليوم لمنطقة الوسط'],
    ['Your East figures for today', 'Vos chiffres du jour, Est', 'أرقام اليوم لمنطقة الشرق'],

    // Smart glasses
    ['Smart glasses', 'Lunettes intelligentes', 'نظارات ذكية'],
    ['Braille and sign language in, speech out.', 'Du braille et de la langue des signes à la parole.', 'من برايل ولغة الإشارة إلى الكلام.'],
    ['My Master’s project pairs glasses with a computer vision system that turns Braille and sign language into written text and synthesised speech. The thesis was graded 20/20 and won the faculty’s first prize for innovation.', 'Mon projet de Master associe des lunettes à un système de vision par ordinateur qui convertit le braille et la langue des signes en texte et en voix de synthèse. Le mémoire a obtenu 20/20 et le premier prix de l’innovation de la faculté.', 'يجمع مشروع الماستر بين نظارات ونظام رؤية حاسوبية يحوّل برايل ولغة الإشارة إلى نص مكتوب وكلام منطوق. نالت المذكرة علامة 20/20 والجائزة الأولى للابتكار في الكلية.'],
    ['Master’s thesis, 2023', 'Mémoire de Master, 2023', 'مذكرة ماستر، 2023'],
    ['Computer vision, speech synthesis', 'Vision par ordinateur, synthèse vocale', 'رؤية حاسوبية، تركيب الكلام'],
    ['Add letter', 'Ajouter la lettre', 'إضافة الحرف'],
    ['Say it', 'Écouter', 'استماع'],
    ['Clear', 'Effacer', 'مسح'],
    ['Your word appears here', 'Votre mot apparaît ici', 'تظهر الكلمة هنا'],
    ['Press the dots to form a letter. A small demo of the idea, not the thesis software.', 'Appuyez sur les points pour former une lettre. Une petite démo de l’idée, pas le logiciel du mémoire.', 'الضغط على النقاط يكوّن حرفًا لاتينيًا. عرض صغير للفكرة، وليس برنامج المذكرة.'],
    ['Dot 1', 'Point 1', 'النقطة 1'], ['Dot 2', 'Point 2', 'النقطة 2'], ['Dot 3', 'Point 3', 'النقطة 3'],
    ['Dot 4', 'Point 4', 'النقطة 4'], ['Dot 5', 'Point 5', 'النقطة 5'], ['Dot 6', 'Point 6', 'النقطة 6'],

    // The Perfume HQ
    ['A beauty shop built for how Algeria pays.', 'Une boutique beauté pensée pour les paiements en Algérie.', 'متجر تجميل مصمم لطرق الدفع في الجزائر.'],
    ['A complete storefront: catalogue, search, cart, checkout, wishlist and customer accounts, with an admin area for products. Prices are in dinars, and customers can choose CIB, Edahabia or cash on delivery.', 'Une boutique complète : catalogue, recherche, panier, commande, favoris et comptes clients, avec un espace d’administration des produits. Les prix sont en dinars, et les clients choisissent entre CIB, Edahabia et paiement à la livraison.', 'متجر متكامل: كتالوج وبحث وسلة وطلب ومفضلة وحسابات للزبائن، مع مساحة لإدارة المنتجات. الأسعار بالدينار، ويمكن الدفع ببطاقة CIB أو الذهبية أو عند الاستلام.'],
    ['Perfume', 'Parfums', 'عطور'],
    ['Makeup', 'Maquillage', 'مكياج'],
    ['Skincare', 'Soins', 'عناية بالبشرة'],
    ['Gift sets', 'Coffrets', 'علب هدايا'],
    ['Private repository', 'Dépôt privé', 'مستودع خاص'],

    // other projects
    ['Also on my GitHub', 'Aussi sur mon GitHub', 'أيضًا على GitHub'],
    ['Job board API', 'API d’offres d’emploi', 'واجهة برمجية لعروض العمل'],
    ['REST back end for jobs, companies, skills, applications and saved jobs.', 'Back-end REST pour les offres, entreprises, compétences, candidatures et offres enregistrées.', 'خدمة REST للعروض والشركات والمهارات والترشيحات والعروض المحفوظة.'],
    ['Django REST Framework,', 'Django REST Framework,', 'Django REST Framework،'],
    ['view the code', 'voir le code', 'عرض الشيفرة'],
    ['Landing page for a stationery, office and creative supplies shop.', 'Page d’accueil pour une boutique de papeterie, bureau et loisirs créatifs.', 'صفحة رئيسية لمتجر قرطاسية ولوازم مكتبية وفنية.'],
    ['TypeScript, React, private', 'TypeScript, React, privé', 'TypeScript وReact، خاص'],
    ['Sales forecaster', 'Prévision des ventes', 'توقع المبيعات'],
    ['Interface joining forecasting, procurement and production planning.', 'Interface réunissant prévision, approvisionnement et planification de la production.', 'واجهة تجمع بين التوقع والتموين وتخطيط الإنتاج.'],
    ['TypeScript, Supabase, private', 'TypeScript, Supabase, privé', 'TypeScript وSupabase، خاص'],

    // about
    ['From mathematics to production AI', 'Des mathématiques à l’IA en production', 'من الرياضيات إلى الذكاء الاصطناعي التطبيقي'],
    ['Dec 2024 to now', 'Depuis déc. 2024', 'منذ ديسمبر 2024'],
    ['AI and Data Science Engineer', 'Ingénierie IA et science des données', 'هندسة الذكاء الاصطناعي وعلم البيانات'],
    ['Groupe des Sociétés Hasnaoui, Sidi Bel Abbès. AI models, data warehouse components, ERP modules, BI dashboards and the automation around them.', 'Groupe des Sociétés Hasnaoui, Sidi Bel Abbès. Modèles d’IA, composants d’entrepôt de données, modules ERP, tableaux de bord BI et leur automatisation.', 'Groupe des Sociétés Hasnaoui، سيدي بلعباس. نماذج ذكاء اصطناعي، ومكونات مستودع بيانات، ووحدات ERP، ولوحات BI وأتمتتها.'],
    ['Jun to Oct 2024', 'Juin à oct. 2024', 'جوان إلى أكتوبر 2024'],
    ['Software Development Engineer and Data Administrator', 'Développement logiciel et administration de données', 'تطوير البرمجيات وإدارة البيانات'],
    ['Independent National Electoral Authority. Supported the management platforms used during the September 2024 presidential election, and received an official attestation of recognition.', 'Autorité nationale indépendante des élections. Support des plateformes de gestion utilisées lors de la présidentielle de septembre 2024, avec une attestation officielle de reconnaissance.', 'السلطة الوطنية المستقلة للانتخابات. دعم منصات التسيير المستعملة في رئاسيات سبتمبر 2024، مع شهادة تقدير رسمية.'],
    ['2021 to 2023', '2021 à 2023', '2021 إلى 2023'],
    ['Master’s in Computer Science', 'Master en informatique', 'ماستر في الإعلام الآلي'],
    ['Web and Knowledge Engineering, Djillali Liabès University.', 'Ingénierie du web et des connaissances, Université Djillali Liabès.', 'هندسة الويب والمعارف، جامعة جيلالي ليابس.'],
    ['2018 to 2021', '2018 à 2021', '2018 إلى 2021'],
    ['Bachelor’s in Computer Science', 'Licence en informatique', 'ليسانس في الإعلام الآلي'],
    ['Computer Systems, Djillali Liabès University.', 'Systèmes informatiques, Université Djillali Liabès.', 'أنظمة معلوماتية، جامعة جيلالي ليابس.'],
    ['Baccalaureate in Mathematics', 'Baccalauréat en mathématiques', 'بكالوريا رياضيات'],
    ['Awarded with honours (mention Bien).', 'Mention Bien.', 'بتقدير جيد.'],
    ['Recognition and training', 'Distinctions et formations', 'جوائز وتكوينات'],
    ['First Prize for Technological and Electronic Innovation', 'Premier prix de l’innovation technologique et électronique', 'الجائزة الأولى للابتكار التكنولوجي والإلكتروني'],
    ['Faculty of Exact Sciences, 2023', 'Faculté des sciences exactes, 2023', 'كلية العلوم الدقيقة، 2023'],
    ['Startup–Patent certificate', 'Certificat Startup–Brevet', 'شهادة مؤسسة ناشئة – براءة اختراع'],
    ['Djillali Liabès University, 2023', 'Université Djillali Liabès, 2023', 'جامعة جيلالي ليابس، 2023'],
    ['CIRCO circular business design track', 'Parcours CIRCO de conception circulaire', 'مسار CIRCO لتصميم الأعمال الدائرية'],
    ['with GIZ and Konrad-Adenauer-Stiftung, 2024', 'avec la GIZ et la Konrad-Adenauer-Stiftung, 2024', 'مع GIZ وKonrad-Adenauer-Stiftung\u200f، 2024'],
    ['Design thinking and prototyping', 'Design thinking et prototypage', 'التفكير التصميمي والنماذج الأولية'],
    ['University incubator, 2024', 'Incubateur universitaire, 2024', 'حاضنة الأعمال الجامعية، 2024'],
    ['Entrepreneurship summer school', 'Université d’été de l’entrepreneuriat', 'المدرسة الصيفية للمقاولاتية'],
    ['University and ANADE, 2022', 'Université et ANADE, 2022', 'الجامعة وANADE\u200f، 2022'],
    ['Languages', 'Langues', 'اللغات'],
    ['Arabic', 'Arabe', 'العربية'],
    ['Native', 'Langue maternelle', 'اللغة الأم'],
    ['French', 'Français', 'الفرنسية'],
    ['English', 'Anglais', 'الإنجليزية'],
    ['C1, IELTS Academic 7.0 overall (May 2026)', 'C1, IELTS Academic 7.0 au total (mai 2026)', 'C1، المعدل العام 7.0 في IELTS Academic (ماي 2026)'],
    ['What I work with', 'Mes outils', 'أدوات العمل'],
    ['Modelling', 'Modélisation', 'النمذجة'],
    ['Time-series forecasting, NLP, Transformers, computer vision, LLM APIs', 'Prévision de séries temporelles, NLP, Transformers, vision par ordinateur, API de LLM', 'التنبؤ بالسلاسل الزمنية، معالجة اللغة، Transformers، الرؤية الحاسوبية، واجهات LLM'],
    ['Data', 'Données', 'البيانات'],
    ['Shipping', 'Mise en production', 'النشر والتشغيل'],
    ['Let’s talk about', 'Parlons de', 'لنتحدث عن'],
    ['your data', 'vos données', 'بياناتكم'],

    // descriptions for screen readers
    ['Main', 'Principal', 'القائمة الرئيسية'],
    ['Projects', 'Projets', 'المشاريع'],
    ['Portrait of Yasmine Guendil', 'Portrait de Yasmine Guendil', 'صورة Yasmine Guendil'],
    ['Forecast horizon', 'Horizon de prévision', 'مدة التوقع'],
    ['Past daily consumption followed by a forecast line inside a shaded 80% interval', 'Consommation quotidienne passée, suivie d’une prévision dans un intervalle à 80 %', 'الاستهلاك اليومي السابق يليه خط التوقع داخل مجال 80%'],
    ['Example floor plan with windows marked', 'Exemple de plan avec les fenêtres indiquées', 'مثال لمخطط طابق مع تحديد النوافذ'],
    ['Section through a double brick wall with external insulation and its temperature profile, 20 °C inside and 5 °C outside', 'Coupe d’un mur en double brique avec isolation extérieure et profil de température, 20 °C à l’intérieur et 5 °C à l’extérieur', 'مقطع في جدار من الطوب المزدوج مع عزل خارجي ومنحنى الحرارة، 20 درجة في الداخل و5 درجات في الخارج'],
    ['Choose a comment', 'Choisir un commentaire', 'اختيار تعليق'],
    ['Messenger bot demo', 'Démo du bot Messenger', 'عرض بوت Messenger'],
    ['Choose who receives the email', 'Choisir le destinataire', 'اختيار متلقي البريد'],
    ['Dashboard with the chosen region highlighted', 'Tableau de bord avec la région choisie en évidence', 'لوحة القيادة مع إبراز المنطقة المختارة'],
    ['Braille dots', 'Points braille', 'نقاط برايل'],
    ['Dark perfume bottle on marble', 'Flacon de parfum sombre sur du marbre', 'زجاجة عطر داكنة على الرخام'],
    ['Lipstick, brushes and palette on marble', 'Rouge à lèvres, pinceaux et palette sur du marbre', 'أحمر شفاه وفرش ولوحة ألوان على الرخام'],
    ['Skincare bottles against a plaster wall', 'Flacons de soin devant un mur en plâtre', 'منتجات عناية أمام جدار جبسي'],
    ['Black gift box with a gold ribbon', 'Coffret noir avec un ruban doré', 'علبة هدايا سوداء بشريط ذهبي'],
    ['Stationery laid out on a white desk', 'Papeterie disposée sur un bureau blanc', 'قرطاسية على مكتب أبيض'],
  ];

  const root = document.documentElement, CODES = ['en', 'fr', 'ar'];
  const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* private browsing */ } };
  const dict = new Map(L.map((r) => [r[0], r]));

  /* language: link (?lang=fr), then last choice, then the visitor's browser */
  const asked = new URLSearchParams(location.search).get('lang');
  const browser = (navigator.languages || [navigator.language]).map((l) => l.slice(0, 2)).find((l) => CODES.includes(l));
  let lang = [asked, read('lang'), browser, 'en'].find((l) => CODES.includes(l));

  /* colour mode: last choice, then the visitor's device */
  const device = matchMedia('(prefers-color-scheme: dark)');
  let theme = ['dark', 'light'].find((m) => m === read('theme'));

  const paint = () => {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = theme || (device.matches ? 'dark' : 'light');
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', root.dataset.theme === 'dark' ? '#24111c' : '#e9d8c6');
  };
  paint();

  const heard = [];
  const tell = () => { paint(); heard.forEach((f) => f()); };
  device.addEventListener('change', tell);

  window.prefs = {
    get lang() { return lang; }, set lang(l) { lang = l; save('lang', l); tell(); },
    get theme() { return root.dataset.theme; }, set theme(m) { theme = m; save('theme', m); tell(); },
    has: (s) => dict.has(s),
    t: (s) => {
      const out = dict.get(s)?.[CODES.indexOf(lang)] ?? s;
      return lang === 'fr' ? out.replace(/ (?=[?!:;%])/g, '\u00a0') : out;
    },
    /* run now, and again after every change of language or colour mode */
    live: (f) => { heard.push(f); f(); },
  };
}
