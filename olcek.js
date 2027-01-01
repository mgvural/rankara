/* =====================================================================
   SPORIUM tarama ölçekleri: soru metinleri, puanlama ve yorum kuralları.
   Tek kaynak: ön anket (onanket.html), hekim ekranı (index.html) ve Word formu bu dosyayı kullanır.
   Kaynaklar:
   - SMHAT-1 (IOC Sport Mental Health Assessment Tool 1; Gouttebarge ve ark., Br J Sports Med 2021):
     APSQ, GAD-7, PHQ-9, ASSQ (uyku güçlüğü puanı), madde kullanımı, BEDA-Q ve eşikleri.
   - GAD-7 Türkçe madde metinleri: Konkan ve ark., Nöropsikiyatri Arşivi 2013 (YAB-7), Tablo 1.
   - AUDIT: hekimin kullandığı Türkçe "Alkol Kullanım Bozukluklarını Tanıma Testi" formu, olduğu gibi.
   - LEAF-Q: Melin ve ark., Br J Sports Med 2014; form ve puanlama anahtarı (Supplemental Digital Content 1–2, 30.10.2013).
   - LEAM-Q: Lundy ve ark., Nutrients 2022; Supplementary File S2 (son form ve puanlama anahtarı).
   - OSTRC-H2: Clarsen ve ark., Br J Sports Med 2020 (şiddet puanı A=0, B=8, C=17, D=25; kapı bekçisi mantığı).
   - Seans-RPE: Haddad ve ark., Front Neurosci 2017 (Foster CR-10; yük = RPE × süre).
   Türkçe metinler APSQ, PHQ-9, ASSQ, madde kullanımı, BEDA-Q, LEAF-Q, LEAM-Q ve OSTRC-H2 için kliniğin
   kendi çevirisidir; geçerliği sınanmış Türkçe sürüm değildir.
   ===================================================================== */
(function (G) {
  'use strict';
  const SIK4 = ['Hiç', 'Birkaç gün', 'Günlerin yarısından fazlası', 'Hemen her gün'];
  const APSQ_O = ['Hiçbir zaman', 'Arada bir', 'Bazen', 'Çoğu zaman', 'Her zaman'];
  const BEDA_O = ['Her zaman', 'Genellikle', 'Sık sık', 'Bazen', 'Nadiren', 'Hiçbir zaman'];
  const EH = ['Evet', 'Hayır'];

  /* ---------------- soru tanımları (ön anket biçimi) ---------------- */
  const Q = {
    apsq: { t: 'mat', k: 'apsq', l: 'Aşağıdaki ifadeler son 30 gün içinde nasıl hissettiğinizle ilgilidir. Her ifade için size en uygun cevabı seçin.', o: APSQ_O, items: [
      ['a1', 'Takım arkadaşlarımla bir arada olmakta zorlandım'],
      ['a2', 'Yapmam gerekenleri yapmakta zorlandım'],
      ['a3', 'İsteğim (motivasyonum) azaldı'],
      ['a4', 'Sinirli, öfkeli ya da saldırgan oldum'],
      ['a5', 'Sakatlanma ya da performansımla ilgili endişelerimi durduramadım'],
      ['a6', 'Antrenmanlar bana daha stresli geldi'],
      ['a7', 'Takıma ya da kadroya seçilme baskısıyla baş etmekte zorlandım'],
      ['a8', 'Spor hayatım bittikten sonraki yaşamım için endişelendim'],
      ['a9', 'Rahatlamak için alkole ya da başka maddelere ihtiyaç duydum'],
      ['a10', 'Spor dışında alışılmadık riskler aldım']] },
    gad7: { t: 'mat', k: 'gad7', l: 'Son 2 hafta içinde aşağıdaki sorunlar sizi ne sıklıkla rahatsız etti?', o: SIK4, items: [
      ['g1', 'Sinirli, kaygılı ya da endişeli hissetme'],
      ['g2', 'Endişelerinizi kontrol edememe ya da durduramama'],
      ['g3', 'Farklı konularda çok fazla endişelenme'],
      ['g4', 'Gevşeyip rahatlayamama'],
      ['g5', 'Yerinizde duramayacak kadar kıpır kıpır, huzursuz olma'],
      ['g6', 'Çabuk sinirlenme, kızma ya da huzursuz olma'],
      ['g7', 'Çok kötü bir şey olacak diye korkma']] },
    phq9: { t: 'mat', k: 'phq9', l: 'Son 2 hafta içinde aşağıdaki sorunlar sizi ne sıklıkla rahatsız etti?', o: SIK4, items: [
      ['p1', 'Bir şeyler yapmaya karşı ilgi ya da zevk duymama'],
      ['p2', 'Kendini çökkün, moralsiz ya da umutsuz hissetme'],
      ['p3', 'Uykuya dalmada ya da uykuyu sürdürmede güçlük ya da çok fazla uyuma'],
      ['p4', 'Kendini yorgun hissetme ya da enerjinin az olması'],
      ['p5', 'İştahsızlık ya da aşırı yeme'],
      ['p6', 'Kendini kötü hissetme; başarısız olduğunu ya da kendini veya aileni hayal kırıklığına uğrattığını düşünme'],
      ['p7', 'Gazete okumak ya da televizyon izlemek gibi işlere dikkatini vermekte güçlük'],
      ['p8', 'Başkalarının fark edebileceği kadar yavaş hareket etme ya da konuşma; ya da tersine, her zamankinden çok daha fazla hareket edecek kadar kıpır kıpır ve huzursuz olma'],
      ['p9', 'Ölmüş olmanın daha iyi olacağını düşünme ya da kendine bir şekilde zarar verme düşünceleri']],
      uyari: (v) => (v && v.p9 != null && v.p9 >= 1 ? 'Son madde için verdiğiniz cevap önemlidir. Bu düşünceler şu anda da varsa randevuyu beklemeyin; 112’yi arayın ya da en yakın acil servise başvurun.' : '') },
    assq: [
      { t: 'single', k: 'as1', l: 'Son dönemde gece gerçekte kaç saat uyudunuz? (Yatakta geçirdiğiniz süreden farklı olabilir.)', o: ['5–6 saat', '6–7 saat', '7–8 saat', '8–9 saat', '9 saatten fazla'] },
      { t: 'single', k: 'as2', l: 'Uykunuzun kalitesinden ne kadar memnunsunuz?', o: ['Çok memnunum', 'Biraz memnunum', 'Ne memnunum ne memnun değilim', 'Biraz memnun değilim', 'Hiç memnun değilim'] },
      { t: 'single', k: 'as3', l: 'Son dönemde her gece uykuya dalmanız genellikle ne kadar sürdü?', o: ['15 dakika ya da daha kısa', '16–30 dakika', '31–60 dakika', '60 dakikadan uzun'] },
      { t: 'single', k: 'as4', l: 'Uykunuzu sürdürmekte ne sıklıkla güçlük çekiyorsunuz?', o: ['Hiç', 'Haftada bir-iki kez', 'Haftada üç-dört kez', 'Haftada beş-yedi gün'] },
      { t: 'single', k: 'as5', l: 'Son dönemde uyumak için ne sıklıkla ilaç aldınız (reçeteli ya da reçetesiz)?', o: ['Hiç', 'Haftada bir-iki kez', 'Haftada üç-dört kez', 'Haftada beş-yedi kez'] }],
    madde: { t: 'mat', k: 'madde', l: 'Aşağıdaki sorular son 3 ayda madde kullanımınızla ilgilidir. Kafein ya da nikotin gibi yasal maddeleri, yasa dışı maddeleri (yasal olduğu ülkelerde de esrar dahil) ve reçete edildiğinden farklı biçimde (daha yüksek dozda, ezerek, koklayarak ya da enjekte ederek) kullanılan ilaçları düşünün. Alkolü dahil etmeyin.', o: EH, neg: true, items: [
      ['m1', 'Son 3 ayda madde kullanımını azaltmanız ya da bırakmanız gerektiğini düşündünüz mü?'],
      ['m2', 'Son 3 ayda biri, madde kullanımını azaltmanızı ya da bırakmanızı söyleyerek canınızı sıktı mı?'],
      ['m3', 'Son 3 ayda madde kullanma miktarınız nedeniyle kendinizi suçlu ya da kötü hissettiniz mi?'],
      ['m4', 'Son 3 ayda madde kullanma isteğiyle uyandığınız oldu mu?']] },
    maddeler: { t: 'multi', k: 'maddeler', l: 'Son 3 ayda aşağıdaki madde ya da maddelerden hangisi hayatınızda endişeye ya da soruna yol açtı? (Stres, moral bozukluğu, uykusuzluk, maddi sıkıntı, ilişki sorunları, aşırı kullanım, yoksunluk, kavga, işe ya da okula gidememe, tıbbi sorunlar gibi.)', none: 'Hiçbiri', neg: true,
      o: ['Esrar (marihuana)', 'Esrar yağı', 'Esrarlı yiyecekler', 'Sentetik kannabinoid (bonzai, K2, Spice)', 'Ekstazi (MDMA) ya da GHB', 'Kafein', 'Nikotin', 'Kokain', 'Metamfetamin', 'Metilfenidat (DEHB ilacı)', 'Amfetamin (DEHB ilacı)', 'Ketamin ya da PCP', 'Halüsinojen (LSD, mantar)', 'Uçucu madde (tiner, bali)', 'Eroin ya da afyon', 'Opioid ağrı kesici', 'Sentetik katinon', 'Diğer'] },
    beda: [
      { t: 'mat', k: 'beda', l: 'Aşağıdaki ifadeler beslenme alışkanlıklarınız, yemek, kilonuz ve vücudunuzla ilgili düşüncelerinizle ilgilidir. Son 2 hafta içinde her ifade sizin için ne kadar geçerliydi?', o: BEDA_O, items: [
        ['b1', 'Fazla yedikten sonra kendimi aşırı suçlu hissederim'],
        ['b2', 'Daha zayıf olma isteği aklımı meşgul eder'],
        ['b3', 'Karnımın çok büyük olduğunu düşünürüm'],
        ['b4', 'Vücudumun şeklinden memnunum'],
        ['b5', 'Ailem benden her konuda mükemmel olmamı bekledi'],
        ['b6', 'Çocukken anne babamı ve öğretmenlerimi hayal kırıklığına uğratmamak için çok uğraşırdım']] },
      { t: 'single', k: 'b7', l: 'Şu anda kilo vermeye çalışıyor musunuz?', o: EH },
      { t: 'single', k: 'b8', l: 'Daha önce kilo vermeye çalıştınız mı?', o: EH },
      { t: 'single', k: 'b9', l: 'Kaç kez kilo vermeye çalıştınız?', o: ['1–2 kez', '3–5 kez', '5 kezden fazla'], when: (a) => a.b8 === 'Evet' }],
    audit: [
      { t: 'single', k: 'au1', l: '1. Alkollü içecekleri ne sıklıkta kullanırsınız?', o: ['Hiçbir zaman', 'Ayda bir veya daha az', 'Haftada bir veya daha az', 'Haftada 2-4 kez', 'Haftada 5 kez veya daha fazla'] },
      { t: 'single', k: 'au2', l: '2. Alkol aldığınız zaman günde kaç standart içki içersiniz?', o: ['1', '2', '3-4', '5-6', '7 ve daha fazla'] },
      { t: 'single', k: 'au3', l: '3. Bir seferde 6 veya daha fazla standart içki içme sıklığınız?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Her gün veya yaklaşık her gün'] },
      { t: 'single', k: 'au4', l: '4. Geçtiğimiz yıl içinde kaç kez içmeye başladıktan sonra alkol alımını durduramadınız?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Her gün veya yaklaşık her gün'] },
      { t: 'single', k: 'au5', l: '5. Geçen yıl içinde alkollü içki içmeniz nedeniyle normalde sizden bekleneni yapmakta kaç kez başarısız oldunuz?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Hergün veya yaklaşık hergün'] },
      { t: 'single', k: 'au6', l: '6. Geçen yıl fazla alkollü içki içtiğiniz bir gecenin sabahında kendinize gelebilmek için alkollü bir içki almanız kaç kez gerekti?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Hergün veya yaklaşık hergün'] },
      { t: 'single', k: 'au7', l: '7. Geçen yıl kaç kez alkollü bir içki içtikten sonra suçluluk veya pişmanlık duyduğunuz oldu?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Hergün veya yaklaşık hergün'] },
      { t: 'single', k: 'au8', l: '8. Geçen yıl içinde ne sıklıkta alkollü içki içtiğiniz için ertesi sabah bir önceki gece olanları hatırlayamadınız?', o: ['Hiç bir zaman', 'Ayda bir kezden az', 'Her ay', 'Her hafta', 'Hergün veya yaklaşık hergün'] },
      { t: 'single', k: 'au9', l: '9. Siz veya bir başkası sizin alkol almanız yüzünden yaralandı mı?', o: ['Hayır', 'Evet, fakat geçen yıl değil', 'Evet, geçen yıl içinde'] },
      { t: 'single', k: 'au10', l: '10. Bir arkadaşınız, bir doktor veya başka bir sağlık çalışanı size alkol almayı kesmenizi önerdi mi?', o: ['Hayır', 'Evet, fakat geçen yıl değil', 'Evet, geçen yıl içinde'] }],
    leafq: [
      { t: 'single', k: 'lq1a', l: 'Son bir yılda sakatlık nedeniyle antrenmana ya da yarışmalara ara verdiğiniz oldu mu?', o: ['Hayır, hiç', 'Evet, bir-iki kez', 'Evet, üç-dört kez', 'Evet, beş kez ya da daha fazla'] },
      { t: 'single', k: 'lq1a1', l: 'Son bir yılda sakatlık nedeniyle toplam kaç gün antrenmana ya da yarışmaya katılamadınız?', o: ['1–7 gün', '8–14 gün', '15–21 gün', '22 gün ya da daha fazla'], when: (a) => !!a.lq1a && a.lq1a !== 'Hayır, hiç' },
      { t: 'text', k: 'lq1a2', l: 'Son bir yılda ne tür sakatlıklar geçirdiniz?', when: (a) => !!a.lq1a && a.lq1a !== 'Hayır, hiç' },
      { t: 'single', k: 'lq2a', l: 'Adet döneminiz dışında da karnınızda gaz ya da şişkinlik hissediyor musunuz?', o: ['Evet, günde birkaç kez', 'Evet, haftada birkaç kez', 'Evet, haftada bir-iki kez ya da daha seyrek', 'Nadiren ya da hiç'] },
      { t: 'single', k: 'lq2b', l: 'Adetinizle ilişkilendirilemeyen kramp ya da karın ağrınız oluyor mu?', o: ['Evet, günde birkaç kez', 'Evet, haftada birkaç kez', 'Evet, haftada bir-iki kez ya da daha seyrek', 'Nadiren ya da hiç'] },
      { t: 'single', k: 'lq2c', l: 'Ortalama ne sıklıkla büyük abdest yapıyorsunuz?', o: ['Günde birkaç kez', 'Günde bir kez', 'İki günde bir', 'Haftada iki kez', 'Haftada bir ya da daha seyrek'] },
      { t: 'single', k: 'lq2d', l: 'Dışkınızı genellikle nasıl tanımlarsınız?', o: ['Normal (yumuşak)', 'İshal gibi (sulu)', 'Sert ve kuru'] },
      { t: 'single', k: 'lq31a', l: 'Doğum kontrol hapı kullanıyor musunuz?', o: EH },
      { t: 'single', k: 'lq31a1', l: 'Doğum kontrol hapını neden kullanıyorsunuz?', o: ['Doğum kontrolü için', 'Adet ağrılarını azaltmak için', 'Kanamayı azaltmak için', 'Adet döngüsünü yarışmalara göre ayarlamak için', 'Kullanmazsam adetim kesiliyor', 'Diğer'], when: (a) => a.lq31a === 'Evet' },
      { t: 'single', k: 'lq31a2', l: 'Daha önce doğum kontrol hapı kullandınız mı?', o: EH, when: (a) => a.lq31a === 'Hayır' },
      { t: 'text', k: 'lq31a21', l: 'Ne zaman ve ne kadar süreyle kullandınız?', when: (a) => a.lq31a === 'Hayır' && a.lq31a2 === 'Evet' },
      { t: 'single', k: 'lq31b', l: 'Başka bir hormonlu doğum kontrol yöntemi (hormonlu implant ya da spiral gibi) kullanıyor musunuz?', o: EH },
      { t: 'single', k: 'lq31b1', l: 'Hangisi?', o: ['Hormon bandı', 'Hormonlu halka', 'Hormonlu spiral', 'Hormonlu implant', 'Diğer'], when: (a) => a.lq31b === 'Evet' },
      { t: 'single', k: 'lq32a', l: 'İlk adetinizi kaç yaşında gördünüz?', o: ['11 yaş ya da daha küçük', '12–14 yaş', '15 yaş ya da daha büyük', 'Hatırlamıyorum', 'Hiç adet görmedim'], help: '“Hiç adet görmedim” cevabını verdiyseniz bu bölümde başka soru yoktur.' },
      { t: 'single', k: 'lq32b', l: 'İlk adetiniz kendiliğinden mi geldi?', o: ['Evet', 'Hayır', 'Hatırlamıyorum'], when: LQ_MENS },
      { t: 'single', k: 'lq32b1', l: 'Adet döngünüzü başlatmak için hangi yöntem kullanıldı?', o: ['Hormon tedavisi', 'Kilo alma', 'Egzersizi azaltma', 'Diğer'], when: (a) => LQ_MENS(a) && a.lq32b === 'Hayır' },
      { t: 'single', k: 'lq32c', l: 'Adetleriniz normal mi?', o: ['Evet', 'Hayır', 'Bilmiyorum'], when: LQ_MENS },
      { t: 'single', k: 'lq32c1', l: 'Son adetiniz ne zamandı?', o: ['0–4 hafta önce', '1–2 ay önce', '3–4 ay önce', '5 ay ya da daha önce'], when: (a) => LQ_MENS(a) && a.lq32c === 'Evet' },
      { t: 'single', k: 'lq32c2', l: 'Adetleriniz düzenli mi (28–34 günde bir)?', o: ['Evet, çoğunlukla', 'Hayır, çoğunlukla değil'], when: (a) => LQ_MENS(a) && a.lq32c === 'Evet' },
      { t: 'single', k: 'lq32c3', l: 'Kanamanız genellikle kaç gün sürüyor?', o: ['1–2 gün', '3–4 gün', '5–6 gün', '7–8 gün', '9 gün ya da daha fazla'], when: (a) => LQ_MENS(a) && a.lq32c === 'Evet' },
      { t: 'single', k: 'lq32c4', l: 'Hiç aşırı adet kanaması sorununuz oldu mu?', o: EH, when: (a) => LQ_MENS(a) && a.lq32c === 'Evet' },
      { t: 'single', k: 'lq32c5', l: 'Son bir yılda kaç kez adet gördünüz?', o: ['12 ya da daha fazla', '9–11', '6–8', '3–5', '0–2'], when: (a) => LQ_MENS(a) && a.lq32c === 'Evet' },
      { t: 'single', k: 'lq32c6', l: 'Son adetiniz ne zamandı?', o: ['2–3 ay önce', '4–5 ay önce', '6 ay ya da daha önce', 'Hamileyim, bu nedenle adet görmüyorum'], when: (a) => LQ_MENS(a) && (a.lq32c === 'Hayır' || a.lq32c === 'Bilmiyorum') },
      { t: 'single', k: 'lq32d', l: 'Hamilelik dışında adetleriniz hiç art arda 3 ay ya da daha uzun süre kesildi mi?', o: ['Hayır, hiç', 'Evet, daha önce oldu', 'Evet, şu anda öyle'], when: LQ_MENS },
      { t: 'single', k: 'lq32e', l: 'Antrenmanınızın yoğunluğunu, sıklığını ya da süresini artırdığınızda adetlerinizin değiştiğini fark ediyor musunuz?', o: EH, when: LQ_MENS },
      { t: 'multi', k: 'lq32e1', l: 'Nasıl değişiyor? (Birden fazla seçebilirsiniz.)', o: ['Daha az kanıyorum', 'Daha az gün kanıyorum', 'Adetim kesiliyor', 'Daha çok kanıyorum', 'Daha çok gün kanıyorum'], when: (a) => LQ_MENS(a) && a.lq32e === 'Evet' }],
    leamq: { t: 'mat', k: 'leamq', neg: true, l: 'Cinsel istek, antrenman, dinlenme ve beslenme arasındaki dengenin bir göstergesi olabilir. Sabahları ereksiyonla uyanmak da yaygındır. Durumunuzu en iyi anlatan cevabı seçin.', oi: true, items: [
      ['l1', 'Genel olarak cinsel isteğimi şöyle değerlendiririm', ['Yüksek', 'Orta', 'Düşük', 'Cinselliğe pek ilgim yok']],
      ['l2', 'Son bir ayda cinsel isteğim', ['Her zamankinden güçlüydü', 'Her zamanki gibiydi', 'Her zamankinden biraz azdı', 'Her zamankinden çok daha azdı']],
      ['l3', 'Son bir ayda sabah ereksiyonla uyanma sıklığım', ['Haftada 5–7 kez', 'Haftada 3–4 kez', 'Haftada 1–2 kez', 'Nadiren ya da hiç']],
      ['l4', 'Bu sıklık, benim için normal saydığıma göre', ['Daha sık', 'Aynı', 'Biraz daha seyrek', 'Çok daha seyrek']]] },
    ostrc: [
      { t: 'single', k: 'os1', l: 'Son 7 gün içinde sakatlık, hastalık ya da başka bir sağlık sorunu nedeniyle antrenmana ve yarışmalara katılmakta güçlük çektiniz mi?', o: ['Sağlık sorunu olmadan tam katıldım', 'Tam katıldım, ama bir sağlık sorunum vardı', 'Bir sağlık sorunu nedeniyle daha az katıldım', 'Bir sağlık sorunu nedeniyle katılamadım'], help: 'Birden fazla sağlık sorununuz varsa son 7 gündeki en önemlisini düşünün.' },
      { t: 'single', k: 'os2', l: 'Son 7 gün içinde sakatlık, hastalık ya da başka bir sağlık sorunu nedeniyle antrenmanınızı ya da yarışmanızı ne ölçüde değiştirdiniz?', o: ['Hiç değiştirmedim', 'Az ölçüde', 'Orta ölçüde', 'Büyük ölçüde'], when: OS_MID },
      { t: 'single', k: 'os3', l: 'Son 7 gün içinde sakatlık, hastalık ya da başka bir sağlık sorunu performansınızı ne ölçüde etkiledi?', o: ['Hiç etkilemedi', 'Az ölçüde', 'Orta ölçüde', 'Büyük ölçüde'], when: OS_MID },
      { t: 'single', k: 'os4', l: 'Son 7 gün içinde ne ölçüde belirti ya da sağlık yakınması yaşadınız?', o: ['Belirti ya da yakınmam olmadı', 'Hafif ölçüde', 'Orta ölçüde', 'Şiddetli ölçüde'], when: OS_MID },
      { t: 'text', k: 'osnot', l: 'Sağlık sorununuz neydi? (kısaca)', when: (a) => !!a.os1 && a.os1 !== 'Sağlık sorunu olmadan tam katıldım' }]
  };
  function LQ_MENS(a) { return a.lq32a !== 'Hiç adet görmedim'; }
  function OS_MID(a) { return !!a.os1 && a.os1 !== 'Sağlık sorunu olmadan tam katıldım' && a.os1 !== 'Bir sağlık sorunu nedeniyle katılamadım'; }

  /* ---------------- puanlama ---------------- */
  const matVals = (q, v, val) => q.items.map(([k]) => (v && Number.isInteger(v[k]) ? val(v[k], k) : null));
  const sum = (a) => a.reduce((s, x) => s + (x || 0), 0);
  const full = (a) => a.every((x) => x != null);
  const ASSQ_V = { as1: [4, 3, 2, 1, 0], as2: [0, 1, 2, 3, 4], as3: [0, 1, 2, 3], as4: [0, 1, 2, 3], as5: [0, 1, 2, 3] };
  const AUDIT_V = (i, j) => j; /* Türkçe formdaki puanlar: 1–8. sorular 0–4, 9–10. sorular 0–2 */
  const LQ_V = { lq1a: [0, 1, 2, 3], lq1a1: [1, 2, 3, 4], lq2a: [3, 2, 1, 0], lq2b: [3, 2, 1, 0], lq2c: [1, 0, 2, 3, 4], lq2d: [0, 1, 2],
    lq31a1: [0, 0, 0, 0, 1, 0], lq32a: [0, 0, 1, 0, 8], lq32b: [0, 1, 1], lq32b1: [1, 1, 1, 1], lq32c: [0, 2, 1], lq32c1: [0, 1, 2, 3], lq32c2: [0, 1], lq32c3: [1, 0, 0, 0, 0],
    lq32c4: [0, 0], lq32c5: [0, 1, 2, 3, 4], lq32c6: [1, 2, 3, 0], lq32d: [0, 1, 2], lq32e: [1, 0] };
  const LQ_E1 = [1, 1, 2, 0, 0];
  const LM_V = [[0, 1, 2, 3], [0, 0, 1, 2], [0, 0, 1, 2], [0, 0, 1, 2]];
  const OS_V = [0, 8, 17, 25];
  const NEG = 'Yanıtlamak istemiyorum';
  const qOf = (k) => [].concat(...Object.values(Q).map((x) => (Array.isArray(x) ? x : [x]))).find((q) => q.k === k);
  const single = (a, k) => { const q = qOf(k); const v = a[k]; if (v == null || v === NEG) return -1; return q.o.indexOf(v); };

  /* Sonuç: { id, ad, puan, aralik, durum: 'ok'|'warn'|'bad'|'neu', yorum, eksik } ; yalnız hekim ekranı içindir. */
  function sonuc(a, opt) {
    a = a || {}; opt = opt || {}; const R = [];
    const add = (o) => R.push(o);
    /* APSQ */
    let apsq = null;
    if (a.apsq && typeof a.apsq === 'object') {
      const v = matVals(Q.apsq, a.apsq, (j) => j + 1); const n = v.filter((x) => x != null).length;
      if (n) { const s = sum(v); apsq = full(v) ? s : null;
        add({ id: 'apsq', ad: 'APSQ (psikolojik sıkıntı, SMHAT-1 1. adım)', puan: s, aralik: '10–50', eksik: 10 - n,
          durum: !full(v) ? 'neu' : s >= 17 ? 'warn' : 'ok',
          yorum: !full(v) ? `${10 - n} madde cevapsız; puan değerlendirilemez.` : s >= 17 ? 'Puan ≥17: SMHAT-1’e göre 2. adım tarama ölçekleri uygulanır.' : 'Puan 10–16: SMHAT-1’e göre ek işlem gerekmez.' }); } }
    /* 2. adım ölçekleri */
    const step2 = [];
    if (a.gad7 && typeof a.gad7 === 'object') { const v = matVals(Q.gad7, a.gad7, (j) => j); if (v.some((x) => x != null)) { const s = sum(v), f = full(v);
      const sev = s >= 15 ? 'ağır' : s >= 10 ? 'orta' : s >= 5 ? 'hafif' : 'minimal';
      step2.push(f && s >= 10); add({ id: 'gad7', ad: 'GAD-7 (kaygı)', puan: s, aralik: '0–21', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s >= 10 ? 'warn' : 'ok',
        yorum: !f ? 'Eksik madde var; puan değerlendirilemez.' : `Puan ${s}: ${sev} düzey${s >= 10 ? '; eşik (≥10) aşıldı' : ''}.` }); } }
    if (a.phq9 && typeof a.phq9 === 'object') { const v = matVals(Q.phq9, a.phq9, (j) => j); if (v.some((x) => x != null)) { const s = sum(v), f = full(v), i9 = v[8];
      const sev = s >= 20 ? 'ağır' : s >= 15 ? 'orta-ağır' : s >= 10 ? 'orta' : s >= 5 ? 'hafif' : 'minimal';
      step2.push(f && s >= 10); add({ id: 'phq9', ad: 'PHQ-9 (depresyon)', puan: s, aralik: '0–27', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s >= 10 ? 'warn' : 'ok',
        yorum: !f ? 'Eksik madde var; puan değerlendirilemez.' : `Puan ${s}: ${sev} düzey${s >= 10 ? '; eşik (≥10) aşıldı' : ''}.` });
      if (i9 != null && i9 >= 1) { step2.push(true); add({ id: 'phq9i9', ad: 'PHQ-9 9. madde (ölüm ya da kendine zarar verme düşünceleri)', puan: i9, aralik: '0–3', durum: 'bad',
        yorum: 'SMHAT-1: sporcunun güvenliğini sağlamak için hemen harekete geçin; klinik değerlendirme (3b) gerekir.' }); } } }
    { const ks = ['as1', 'as2', 'as3', 'as4', 'as5']; const v = ks.map((k) => { const j = single(a, k); return j >= 0 ? ASSQ_V[k][j] : null; });
      if (v.some((x) => x != null)) { const s = sum(v), f = full(v); const sev = s >= 11 ? 'ağır' : s >= 8 ? 'orta' : s >= 5 ? 'hafif' : 'yok';
        step2.push(f && s >= 8); add({ id: 'assq', ad: 'ASSQ (uyku güçlüğü)', puan: s, aralik: '0–17', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s >= 8 ? 'warn' : 'ok',
          yorum: !f ? 'Eksik madde var; puan değerlendirilemez.' : `Puan ${s}: ${sev === 'yok' ? 'klinik uyku sorunu yok' : sev + ' uyku güçlüğü'}${s >= 8 ? '; eşik (≥8) aşıldı' : ''}.` }); } }
    if (a.madde && typeof a.madde === 'object') { const v = matVals(Q.madde, a.madde, (j) => (j === 0 ? 1 : 0)); if (v.some((x) => x != null)) { const s = sum(v), f = full(v);
      const dr = Array.isArray(a.maddeler) ? a.maddeler.filter((x) => x !== 'Hiçbiri' && x !== NEG) : [];
      step2.push(f && s >= 2); add({ id: 'madde', ad: 'Madde kullanımı (SMHAT-1 5. tarama)', puan: s, aralik: '0–4', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s >= 2 ? 'warn' : 'ok',
        yorum: (!f ? 'Eksik madde var. ' : s >= 2 ? 'Eşik (≥2) aşıldı. ' : '') + (dr.length ? 'Soruna yol açan: ' + dr.join(', ') + '.' : 'Soruna yol açan madde bildirilmedi.') }); } }
    if (a.beda && typeof a.beda === 'object') { const v = matVals(Q.beda[0], a.beda, (j, k) => (k === 'b4' ? [0, 0, 0, 1, 2, 3][j] : [3, 2, 1, 0, 0, 0][j])); if (v.some((x) => x != null)) { const s = sum(v), f = full(v);
      const ek = [a.b7 === 'Evet' ? 'şu anda kilo vermeye çalışıyor' : '', a.b8 === 'Evet' ? 'daha önce kilo vermeye çalışmış' + (a.b9 ? ' (' + a.b9 + ')' : '') : ''].filter(Boolean);
      step2.push(f && s >= 4); add({ id: 'beda', ad: 'BEDA-Q (yeme bozukluğu)', puan: s, aralik: '0–18', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s >= 4 ? 'warn' : 'ok',
        yorum: (!f ? 'Eksik madde var; puan değerlendirilemez.' : `Puan ${s}${s >= 4 ? '; eşik (≥4) aşıldı' : ''}.`) + (ek.length ? ' Sporcu ' + ek.join(', ') + '.' : '') }); } }
    if (apsq != null && apsq >= 17) {
      const done = R.some((r) => ['gad7', 'phq9', 'assq', 'madde', 'beda'].includes(r.id));
      add({ id: 'smhat', ad: 'SMHAT-1 sonucu', durum: !done ? 'warn' : step2.some(Boolean) ? 'bad' : 'warn',
        yorum: !done ? '2. adım ölçekleri doldurulmamış; vizitte uygulanmalı.' : step2.some(Boolean) ? 'En az bir tarama ölçeği eşikte ya da üzerinde: 3b adımı, klinik değerlendirme (ağırlık, karmaşıklık, tanısal belirsizlik) ve gerekirse ruh sağlığı uzmanına yönlendirme.' : 'Tüm tarama ölçekleri eşiğin altında: 3a adımı, kısa müdahale ve APSQ ile yeniden değerlendirme.' }); }
    /* AUDIT */
    { const v = []; for (let i = 0; i < 10; i++) { const j = single(a, 'au' + (i + 1)); v.push(j >= 0 ? AUDIT_V(i, j) : null); }
      if (v.some((x) => x != null)) { const s = sum(v), f = full(v), r = sum(v.slice(0, 3)), b = sum(v.slice(3, 6)), z = sum(v.slice(6));
        add({ id: 'audit', ad: 'AUDIT (alkol kullanımı)', puan: s, aralik: '0–36', eksik: v.filter((x) => x == null).length, durum: !f ? 'neu' : s > 8 ? 'warn' : 'ok',
          yorum: (!f ? 'Eksik madde var. ' : '') + `Riskli kullanım (1–3. sorular) ${r}, bağımlılık (4–6) ${b}, zararlı kullanım (7–10) ${z} puan. ` + (f ? (s > 8 ? 'Formdaki nota göre 8 puanın üzeri alkolle ilgili sorun düşündürür.' : 'Formdaki 8 puan sınırının altında.') : '') }); } }
    /* LEAF-Q */
    { const has = Object.keys(LQ_V).some((k) => a[k] != null) || Array.isArray(a.lq32e1);
      if (has) { const p = (k) => { const j = single(a, k); return j >= 0 ? LQ_V[k][j] : 0; };
        const never = a.lq32a === 'Hiç adet görmedim';
        const inj = p('lq1a') + (a.lq1a && a.lq1a !== 'Hayır, hiç' ? p('lq1a1') : 0);
        const gi = p('lq2a') + p('lq2b') + p('lq2c') + p('lq2d');
        let md = (a.lq31a === 'Evet' ? p('lq31a1') : 0) + p('lq32a');
        if (!never) { md += p('lq32b') + (a.lq32b === 'Hayır' ? p('lq32b1') : 0) + p('lq32c') + p('lq32d') + p('lq32e');
          if (a.lq32c === 'Evet') md += p('lq32c1') + p('lq32c2') + p('lq32c3') + p('lq32c4') + p('lq32c5'); else if (a.lq32c) md += p('lq32c6');
          if (a.lq32e === 'Evet' && Array.isArray(a.lq32e1)) md += sum(a.lq32e1.map((x) => LQ_E1[qOf('lq32e1').o.indexOf(x)] || 0)); }
        const tot = inj + gi + md; const sub = [inj >= 2 ? 'sakatlık' : '', gi >= 2 ? 'sindirim' : '', md >= 4 ? 'adet işlevi' : ''].filter(Boolean);
        const miss = ['lq1a', 'lq2a', 'lq2b', 'lq2c', 'lq2d', 'lq32a'].filter((k) => a[k] == null).length;
        add({ id: 'leafq', ad: 'LEAF-Q (kadın sporcuda düşük enerji uygunluğu)', puan: tot, aralik: 'toplam', eksik: miss, durum: tot >= 8 ? 'warn' : miss ? 'neu' : 'ok', redsRisk: tot >= 8,
          yorum: `Sakatlık ${inj} (eşik ≥2), sindirim ${gi} (≥2), adet işlevi ${md} (≥4) puan. ` + (tot >= 8 ? 'Toplam ≥8: triad ve düşük enerji uygunluğu açısından risk; REDs 2023’e göre klinik değerlendirme.' : 'Toplam 8’in altında.') + (sub.length ? ' Eşiği aşan alt bölüm: ' + sub.join(', ') + '.' : '') + (never ? ' Hiç adet görmediğini bildirdi (8 puan).' : '') + (miss ? ` ${miss} temel soru cevapsız.` : '') + ' Doğrulama çalışması 18–39 yaş dayanıklılık sporcusu ve dansçı kadınlarda yapılmıştır.' }); } }
    /* LEAM-Q */
    if (a.leamq && typeof a.leamq === 'object') { const v = Q.leamq.items.map(([k], i) => (Number.isInteger(a.leamq[k]) ? LM_V[i][a.leamq[k]] : null));
      if (v.some((x) => x != null)) { const low = (v[0] != null && v[0] >= 2) || (v[2] != null && v[2] >= 2 && v[3] != null && v[3] >= 1);
        add({ id: 'leamq', ad: 'LEAM-Q cinsel istek bölümü (erkek sporcuda düşük enerji uygunluğu)', puan: sum(v), aralik: '0–9', eksik: v.filter((x) => x == null).length, durum: low ? 'warn' : 'ok', redsRisk: low,
          yorum: low ? 'Düşük cinsel istek ölçütü karşılanıyor (A1 ≥2 ya da B1 ≥2 ve B2 ≥1). Lundy 2022’de olguları kontrollerden ayıran tek bulgu; REDs açısından klinik değerlendirme önerilir.' : 'Düşük cinsel istek ölçütü karşılanmıyor.' }); } }
    /* OSTRC-H2 */
    { const j1 = single(a, 'os1'); if (j1 >= 0) { let s, t;
      if (j1 === 0) { s = 0; t = 'Son 7 günde sağlık sorunu yok.'; }
      else if (j1 === 3) { s = 100; t = 'Sağlık sorunu nedeniyle son 7 günde katılamadı.'; }
      else { s = OS_V[j1] + ['os2', 'os3', 'os4'].reduce((x, k) => { const j = single(a, k); return x + (j >= 0 ? OS_V[j] : 0); }, 0); t = 'Sağlık sorunuyla katılıyor.'; }
      add({ id: 'ostrc', ad: 'OSTRC-H2 (son 7 gün sağlık sorunu)', puan: s, aralik: '0–100', durum: s === 100 ? 'warn' : s > 0 ? 'neu' : 'ok',
        yorum: t + (a.osnot ? ' Sorun: ' + String(a.osnot).slice(0, 200) + '.' : '') + ' Şiddet puanı için doğrulanmış bir eşik yoktur; izlemde değişim için kullanılır.' }); } }
    /* Seans-RPE haftalık yük */
    { const g = +a.gun, d = +a.sure, r = +a.rpe; if (isFinite(g) && isFinite(d) && isFinite(r) && a.gun != null && a.sure != null && a.rpe != null) {
      add({ id: 'srpe', ad: 'Seans-RPE haftalık yük', puan: g * d * r, aralik: 'AU', durum: 'neu', yorum: `${g} gün × ${d} dk × RPE ${r} = ${g * d * r} AU (Foster CR-10; yük = RPE × süre). Olağan hafta beyanına dayanır.` }); } }
    return R;
  }

  const OLCEK = { Q, sonuc, NEG, version: '1' };
  if (typeof module !== 'undefined' && module.exports) module.exports = OLCEK; else G.OLCEK = OLCEK;
})(typeof window !== 'undefined' ? window : this);
