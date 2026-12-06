// Yara AI 100+ languages: language lists, reply-language detection, multilingual spoken replies.
// Loaded after the main script; extends its globals.
Object.assign(UI_LANGS, {"bn":"বাংলা","ta":"தமிழ்","te":"తెలుగు","mr":"मराठी","gu":"ગુજરાતી","kn":"ಕನ್ನಡ","ml":"മലയാളം","pa":"ਪੰਜਾਬੀ","ur":"اردو","es":"Español","fr":"Français","de":"Deutsch","pt":"Português","it":"Italiano","ru":"Русский","ja":"日本語","ko":"한국어","zh":"中文","ar":"العربية","tr":"Türkçe","nl":"Nederlands","pl":"Polski","uk":"Українська","vi":"Tiếng Việt","th":"ไทย","id":"Bahasa Indonesia","ms":"Bahasa Melayu","fa":"فارسی","he":"עברית","el":"Ελληνικά","sv":"Svenska","da":"Dansk","no":"Norsk","fi":"Suomi","cs":"Čeština","sk":"Slovenčina","sl":"Slovenščina","hr":"Hrvatski","sr":"Српски","bg":"Български","ro":"Română","hu":"Magyar","lt":"Lietuvių","lv":"Latviešu","et":"Eesti","is":"Íslenska","ga":"Gaeilge","cy":"Cymraeg","ca":"Català","eu":"Euskara","gl":"Galego","af":"Afrikaans","sw":"Kiswahili","am":"አማርኛ","zu":"isiZulu","ne":"नेपाली","si":"සිංහල","my":"မြန်မာ","km":"ខ្មែរ","lo":"ລາວ","ka":"ქართული","hy":"Հայերեն","az":"Azərbaycan","kk":"Қазақша","uz":"Oʻzbekcha","mn":"Монгол","fil":"Filipino","jv":"Basa Jawa","su":"Basa Sunda","so":"Af-Soomaali","sq":"Shqip","mk":"Македонски","bs":"Bosanski","mt":"Malti","lb":"Lëtzebuergesch","or":"ଓଡ଼ିଆ","as":"অসমীয়া","ha":"Hausa","yo":"Yorùbá","ig":"Igbo","xh":"isiXhosa","ps":"پښتو","sd":"سنڌي","rw":"Kinyarwanda","ny":"Chichewa","st":"Sesotho","sn":"chiShona","ht":"Kreyòl Ayisyen","mi":"Te Reo Māori","sm":"Gagana Sāmoa","ceb":"Cebuano","mai":"मैथिली","sa":"संस्कृतम्","kok":"कोंकणी","la":"Latina","fo":"Føroyskt","tk":"Türkmençe","bo":"བོད་ཡིག","tn":"Setswana","om":"Afaan Oromoo","ti":"ትግርኛ","mg":"Malagasy","eo":"Esperanto"});
Object.assign(VOICE_LANGS, {"pt-BR":"Português","it-IT":"Italiano","ru-RU":"Русский","ja-JP":"日本語","ko-KR":"한국어","zh-CN":"中文","tr-TR":"Türkçe","nl-NL":"Nederlands","pl-PL":"Polski","uk-UA":"Українська","vi-VN":"Tiếng Việt","th-TH":"ไทย","id-ID":"Bahasa Indonesia","ms-MY":"Bahasa Melayu","fa-IR":"فارسی","he-IL":"עברית","el-GR":"Ελληνικά","sv-SE":"Svenska","da-DK":"Dansk","nb-NO":"Norsk","fi-FI":"Suomi","cs-CZ":"Čeština","sk-SK":"Slovenčina","sl-SI":"Slovenščina","hr-HR":"Hrvatski","sr-RS":"Српски","bg-BG":"Български","ro-RO":"Română","hu-HU":"Magyar","lt-LT":"Lietuvių","lv-LV":"Latviešu","et-EE":"Eesti","is-IS":"Íslenska","ga-IE":"Gaeilge","cy-GB":"Cymraeg","ca-ES":"Català","eu-ES":"Euskara","gl-ES":"Galego","af-ZA":"Afrikaans","sw-KE":"Kiswahili","am-ET":"አማርኛ","zu-ZA":"isiZulu","ne-NP":"नेपाली","si-LK":"සිංහල","my-MM":"မြန်မာ","km-KH":"ខ្មែរ","lo-LA":"ລາວ","ka-GE":"ქართული","hy-AM":"Հայերեն","az-AZ":"Azərbaycan","kk-KZ":"Қазақша","uz-UZ":"Oʻzbekcha","mn-MN":"Монгол","fil-PH":"Filipino","jv-ID":"Basa Jawa","su-ID":"Basa Sunda","so-SO":"Af-Soomaali","sq-AL":"Shqip","mk-MK":"Македонски","bs-BA":"Bosanski","mt-MT":"Malti","lb-LU":"Lëtzebuergesch","or-IN":"ଓଡ଼ିଆ","as-IN":"অসমীয়া","ha-NG":"Hausa","yo-NG":"Yorùbá","ig-NG":"Igbo","xh-ZA":"isiXhosa","ps-AF":"پښتو","sd-PK":"سنڌي","rw-RW":"Kinyarwanda","ny-MW":"Chichewa","st-ZA":"Sesotho","sn-ZW":"chiShona","ht-HT":"Kreyòl Ayisyen","mi-NZ":"Te Reo Māori","sm-WS":"Gagana Sāmoa","ceb-PH":"Cebuano","mai-IN":"मैथिली","sa-IN":"संस्कृतम्","kok-IN":"कोंकणी","la-VA":"Latina","fo-FO":"Føroyskt","tk-TM":"Türkmençe","bo-CN":"བོད་ཡིག","tn-ZA":"Setswana","om-ET":"Afaan Oromoo","ti-ER":"ትግርኛ","mg-MG":"Malagasy","eo-001":"Esperanto"});
const EDGE_VOICES = {"hi-IN":"hi-IN-SwaraNeural","en-IN":"en-IN-NeerjaNeural","bn-IN":"bn-IN-TanishaaNeural","ta-IN":"ta-IN-PallaviNeural","te-IN":"te-IN-ShrutiNeural","mr-IN":"mr-IN-AarohiNeural","gu-IN":"gu-IN-DhwaniNeural","kn-IN":"kn-IN-SapnaNeural","ml-IN":"ml-IN-SobhanaNeural","ur-PK":"ur-PK-UzmaNeural","es-ES":"es-ES-ElviraNeural","fr-FR":"fr-FR-DeniseNeural","de-DE":"de-DE-KatjaNeural","pt-BR":"pt-BR-FranciscaNeural","it-IT":"it-IT-ElsaNeural","ru-RU":"ru-RU-SvetlanaNeural","ja-JP":"ja-JP-NanamiNeural","ko-KR":"ko-KR-SunHiNeural","zh-CN":"zh-CN-XiaoxiaoNeural","ar-SA":"ar-SA-ZariyahNeural","tr-TR":"tr-TR-EmelNeural","nl-NL":"nl-NL-ColetteNeural","pl-PL":"pl-PL-ZofiaNeural","uk-UA":"uk-UA-PolinaNeural","vi-VN":"vi-VN-HoaiMyNeural","th-TH":"th-TH-PremwadeeNeural","id-ID":"id-ID-GadisNeural","ms-MY":"ms-MY-YasminNeural","fa-IR":"fa-IR-DilaraNeural","he-IL":"he-IL-HilaNeural","el-GR":"el-GR-AthinaNeural","sv-SE":"sv-SE-SofieNeural","da-DK":"da-DK-ChristelNeural","nb-NO":"nb-NO-PernilleNeural","fi-FI":"fi-FI-NooraNeural","cs-CZ":"cs-CZ-VlastaNeural","sk-SK":"sk-SK-ViktoriaNeural","sl-SI":"sl-SI-PetraNeural","hr-HR":"hr-HR-GabrijelaNeural","sr-RS":"sr-RS-SophieNeural","bg-BG":"bg-BG-KalinaNeural","ro-RO":"ro-RO-AlinaNeural","hu-HU":"hu-HU-NoemiNeural","lt-LT":"lt-LT-OnaNeural","lv-LV":"lv-LV-EveritaNeural","et-EE":"et-EE-AnuNeural","is-IS":"is-IS-GudrunNeural","ga-IE":"ga-IE-OrlaNeural","cy-GB":"cy-GB-NiaNeural","ca-ES":"ca-ES-AlbaNeural","eu-ES":"eu-ES-AinhoaNeural","gl-ES":"gl-ES-SabelaNeural","af-ZA":"af-ZA-AdriNeural","sw-KE":"sw-KE-ZuriNeural","am-ET":"am-ET-MekdesNeural","zu-ZA":"zu-ZA-ThandoNeural","ne-NP":"ne-NP-HemkalaNeural","si-LK":"si-LK-ThiliniNeural","my-MM":"my-MM-NilarNeural","km-KH":"km-KH-SreymomNeural","lo-LA":"lo-LA-KeomanyNeural","ka-GE":"ka-GE-EkaNeural","hy-AM":"hy-AM-AnahitNeural","az-AZ":"az-AZ-BanuNeural","kk-KZ":"kk-KZ-AigulNeural","uz-UZ":"uz-UZ-MadinaNeural","mn-MN":"mn-MN-YesuiNeural","fil-PH":"fil-PH-BlessicaNeural","jv-ID":"jv-ID-SitiNeural","su-ID":"su-ID-TutiNeural","so-SO":"so-SO-UbaxNeural","sq-AL":"sq-AL-AnilaNeural","mk-MK":"mk-MK-MarijaNeural","bs-BA":"bs-BA-VesnaNeural","mt-MT":"mt-MT-GraceNeural","lb-LU":"lb-LU-ChristaNeural","en-US":"en-US-AriaNeural","en-GB":"en-GB-SoniaNeural"};
const _detectLangPrev = detectLang;
detectLang = function (txt) {
  if (/[\u4E00-\u9FFF]/.test(txt)) return /[\u3040-\u30FF]/.test(txt) ? 'ja-JP' : 'zh-CN';
  if (/[\u3040-\u30FF]/.test(txt)) return 'ja-JP';
  if (/[\uAC00-\uD7AF]/.test(txt)) return 'ko-KR';
  if (/[\u0400-\u04FF]/.test(txt)) return 'ru-RU';
  if (/[\u0370-\u03FF]/.test(txt)) return 'el-GR';
  if (/[\u0590-\u05FF]/.test(txt)) return 'he-IL';
  if (/[\u0E00-\u0E7F]/.test(txt)) return 'th-TH';
  if (/[\u0C80-\u0CFF]/.test(txt)) return 'kn-IN';
  if (/[\u0D00-\u0D7F]/.test(txt)) return 'ml-IN';
  if (/[\u0B00-\u0B7F]/.test(txt)) return 'or-IN';
  if (/[\u0D80-\u0DFF]/.test(txt)) return 'si-LK';
  if (/[\u1000-\u109F]/.test(txt)) return 'my-MM';
  if (/[\u1780-\u17FF]/.test(txt)) return 'km-KH';
  if (/[\u0E80-\u0EFF]/.test(txt)) return 'lo-LA';
  if (/[\u10A0-\u10FF]/.test(txt)) return 'ka-GE';
  if (/[\u0530-\u058F]/.test(txt)) return 'hy-AM';
  if (/[\u1200-\u137F]/.test(txt)) return 'am-ET';
  if (/[\u0600-\u06FF]/.test(txt)) return /[\u0679\u0688\u0691\u06BA\u06BE\u06C1\u06D2]/.test(txt) ? 'ur-PK' : 'ar-SA';
  const lw = ' ' + txt.toLowerCase().replace(/[^a-z\u00C0-\u024F\s]/g, ' ') + ' ';
  const has = (w) => lw.includes(' ' + w + ' ');
  const score = (words) => words.reduce((a, w) => a + (has(w) ? 1 : 0), 0);
  const latin = [
    ['es-ES', score(['el','la','los','las','de','que','en','y','un','una','es','como','por','para','hola','gracias','está','qué','cómo'])],
    ['fr-FR', score(['le','la','les','des','une','est','et','je','tu','vous','bonjour','merci','comment','pour','dans','sur','pas','avec'])],
    ['de-DE', score(['der','die','das','und','ich','du','ist','nicht','ein','eine','wie','was','hallo','danke','für','mit','auf'])],
    ['pt-BR', score(['o','a','os','das','um','uma','e','eu','você','olá','obrigado','como','para','com','não','está'])],
    ['it-IT', score(['il','lo','la','gli','un','una','e','io','tu','ciao','grazie','come','per','con','non','sono','è'])],
    ['nl-NL', score(['de','het','een','en','ik','je','is','niet','hoe','wat','hallo','bedankt','voor','met','op'])],
    ['pl-PL', score(['i','w','na','nie','jest','jak','co','cześć','dziękuję','do','po','się','to'])],
    ['tr-TR', score(['bir','ve','bu','ne','nas\u0131l','merhaba','te\u015fekk\u00fcr','i\u00e7in','ile','de\u011fil','evet'])],
    ['sv-SE', score(['och','att','det','som','en','ett','jag','du','hur','vad','tack','för','med','inte'])],
    ['id-ID', score(['yang','dan','di','ke','dari','ini','itu','saya','kamu','apa','bagaimana','halo','terima','kasih','tidak','untuk'])],
    ['vi-VN', score(['và','c\u1ee7a','là','tôi','b\u1ea1n','gì','th\u1ebf','nào','xin','chào','c\u1ea3m','\u01a1n','không','cho'])],
    ['sw-KE', score(['na','ya','wa','ni','kwa','hujambo','asante','vipi','nini','siyo','ndiyo','hii','ile'])]
  ];
  latin.sort((a, b) => b[1] - a[1]);
  if (latin[0][1] >= 2 && latin[0][1] > latin[1][1]) return latin[0][0];
  return _detectLangPrev(txt);
};
const _speakRawPrev = speakRaw;
speakRaw = async function (txt, done) {
  const clean = (txt || '').replace(/```[\s\S]*?```/g, ' ').replace(/https?:\/\/\S+/g, ' ').replace(/[*`#_>~]/g, '').slice(0, 1500);
  if (!clean.trim()) { if (done) done(); return; }
  const lang = settings.ttsLang === 'auto' ? detectLang(clean) : settings.ttsLang;
  const base = lang.slice(0, 2).toLowerCase();
  if (base === 'hi' || base === 'en') return _speakRawPrev(txt, done);
  const ev = EDGE_VOICES[lang] || EDGE_VOICES[Object.keys(EDGE_VOICES).find((k) => k.slice(0, 2).toLowerCase() === base)];
  if (ev) {
    try {
      const r = await fetch(SU + '/functions/v1/tts', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + SP, 'apikey': SP }, body: JSON.stringify({ text: clean, voice: ev }) });
      if (!r.ok) throw new Error('tts failed');
      const blob = await r.blob();
      const a = new Audio(URL.createObjectURL(blob));
      _ttsAudio = a; a.onended = () => { if (done) done(); }; a.onerror = () => { if (done) done(); };
      await a.play(); return;
    } catch (e) {}
  }
  const hasSynth = 'speechSynthesis' in window;
  const v = hasSynth ? pickVoice(lang) : null;
  if (!v && !base.startsWith('en')) { speakCloud(clean, lang, done); return; }
  if (!hasSynth) { if (done) done(); return; }
  const u = new SpeechSynthesisUtterance(clean); u.lang = v ? v.lang.replace('_', '-') : lang; if (v) u.voice = v;
  u.onend = () => { if (done) done(); }; u.onerror = () => { if (done) done(); };
  speechSynthesis.cancel(); speechSynthesis.speak(u);
};

// Boot ran before this file loaded, so re-render now that all 100+ dictionaries are installed.
try { if (typeof applyUI === 'function') applyUI(); } catch (e) {}
