// Carry only known directory names between pages. No identifiers or browser storage.
(() => {
  const entries = [
    ['appinquirer.com', 'inquirer', '20261221'],
    ['getindieapps.com', 'getindie', '20261231'],
    ['nosubscriptionapps.com', 'nosubapps', '20270102'],
    ['iphoneapplicationlist.com', 'iphonelist', '20261231'],
    ['iapp4me.com', 'iapp4me', '20261231'],
    ['bestiphoneduo.com', 'bestduo', '20261231'],
    ['appnews.com', 'appnews', '20261231'],
    ['appbank.net', 'appbank', '20261231'],
    ['macdailynews.com', 'macdaily', '20270101'],
    ['bilt.me', 'bilt_web', '20270102'],
    ['ecomstackai.com', 'ecomstack', '20270102'],
    ['vikalp.net', 'vikalp_web', '20270102'],
    ['best-app.io', 'bestapp_web', '20270102'],
    ['digitunity.org', 'digitunity', '20270102'],
    ['eslmaterials.org', 'eslmat', '20270102'],
    ['eslunited.org', 'eslunit', '20270102'],
    ['peplio.com', 'pepliohub', '20270102'],
    ['idropnews.com', 'idrop', '20270102'],
    ['toomanyadapters.com', 'tmacafe', '20270102'],
    ['creatoraihub.io', 'caihub', '20270102'],
    ['creatorandtools.com', 'ctools', '20270101'],
    ['podwires.com', 'podwires', '20270101'],
    ['videotools.io', 'vtools', '20270102'],
    ['videomaker.com', 'vmaker', '20270102'],
    ['photofocus.com', 'pfocus', '20270102'],
    ['techgranddad.com', 'techgranddad', '20270102'],
    ['ia.pixfan.fr', 'pixfan', '20270101'],
    ['pixfan.com', 'pixfan', '20270101'],
    ['duo-ready.com', 'duoready', '20270101'],
    ['intouchwithios.com', 'intouch', '20270101'],
    ['yourtechmakeover.com', 'ytm', '20270101'],
    ['iphoneography.ca', 'ipcast', '20270101'],
    ['macobserver.com', 'tmo', '20270101'],
    ['macworld.com', 'macworld', '20270101'],
    ['techrationale.com', 'techr_web', '20270101'],
    ['iphonelife.com', 'ilife_web', '20270101'],
    ['iphoneincanada.ca', 'iic_web', '20270101'],
    ['iphoneness.com', 'ipness_web', '20270101'],
    ['duoproductivity.com', 'duoprod_web', '20270101'],
    ['slrlounge.com', 'slr_web', '20270101'],
    ['orisbuild.com', 'orisbuild', '20270101'],
    ['tryutils.com', 'tryutils', '20270101'],
    ['freenosignup.com', 'freenosignup', '20270101'],
    ['richmondcameraclub.co.uk', 'rccuk', '20270101'],
    ['ultimatefreetools.com', 'ultfree', '20270101'],
    ['toolmakers.dev', 'toolmakers', '20270101'],
    ['davidcleland.com', 'dcphoto', '20270102'],
    ['cameraclublwv.org', 'lwvclass', '20270102'],
    ['artmorph.org', 'artmorph', '20270102'],
    ['videoconsortium.org', 'vconsort', '20270102'],
    ['guides.ire.org', 'ireguide', '20270102'],
    ['theumva.org', 'umva', '20270102'],
    ['appleworldhellas.com', 'awh_web', '20270101'],
    ['dovelyne.com', 'dov_web', '20270101'],
    ['gadgetlistings.com', 'gadget_web', '20270101'],
    // Keep both Spotlight referrals distinct from the submitted App Store URLs.
    ['devscope.love', 'devscope_web', '20270101'],
    ['applescoop.org', 'scoop_web', '20270101'],
    ['upstartapps.com', 'upstartapps', '20261231'],
    ['suzaku.or.jp', 'suzaku', '20261231'],
    ['techtools.cz', 'techtools', '20261221'],
    ['startupbase.io', 'startupbase'],
    ['tinylaunch.com', 'tinylaunch'],
    ['peerpush.com', 'peerpush'],
    ['uneed.best', 'uneed'],
    ['alternativeto.net', 'alternativeto'],
    ['twelve.tools', 'twelve'],
    ['fazier.com', 'fazier'],
    ['toolpilot.ai', 'toolpilot'],
    ['dang.ai', 'dang'],
    ['toolfame.com', 'toolfame'],
    ['launchigniter.com', 'launchigniter'],
    ['saascity.io', 'saascity'],
    ['nicklaunches.com', 'nicklaunches'],
    ['theresanaiforthat.com', 'taaft'],
    ['launchllama.com', 'launchllama'],
    ['coderhype.com', 'coderhype', '20270101'],
    ['codehype.com', 'codehype'],
    ['aidirectori.es', 'aidirectories'],
    ['producthunt.com', 'producthunt'],
    ['shotlingo.com', 'shotlingo'],
    ['toolalternatives.com', 'toolalt'],
    ['launchsignal.ai', 'launchsignal'],
    ['alphadigits.com', 'alphadigits'],
    ['therundown.ai', 'rundown'],
    ['futuretools.io', 'futuretools'],
    ['library.phygital.plus', 'phygital'],
    ['bestofai.io', 'bestofai'],
    ['listedstartups.com', 'listed'],
    ['canopystack.dev', 'canopy'],
    ['verifiedtools.info', 'verified'],
    ['thetooldirectory.com', 'tooldir'],
    ['aitoolsup.com', 'aitoolsup'],
    ['every-ai.com', 'everyai'],
    ['nextgentools.me', 'nextgen'],
    ['index.dodopayments.com', 'dodo'],
    ['pitchwall.co', 'pitchwall'],
    ['insidr.ai', 'insidr'],
    ['launchingnext.com', 'launchnext'],
    ['gofans.cn', 'gofans'],
    ['semilaunch.com', 'semi'],
    ['startupalternatives.com', 'startupalt'],
    ['backdata.net', 'backdata'],
    ['todaylaunches.com', 'todaylaunch'],
    ['superframeworks.com', 'superfw'],
    ['aiforme.wiki', 'aiforme'],
    ['mergeek.com', 'mergeek'],
    ['thetoolbus.ai', 'toolbus'],
    ['freeinstead.app', 'freeinstead'],
    ['aitoolzdir.com', 'aitoolz'],
    ['llmrelevance.com', 'llmrel'],
    ['aimarketing.directory', 'aimkt'],
    ['scoutforge.net', 'scoutforge'],
    ['tracxn.com', 'tracxn'],
    ['feedmystartup.com', 'feedmy'],
    ['saaspa.ge', 'saaspage'],
    ['allmyfaves.com', 'allfaves'],
    ['ynteractive.com', 'stepthrough'],
    ['bestaitools4u.com', 'bestaitools4u'],
    ['ai-powered.com', 'aipowered'],
    ['curlship.com', 'curlship'],
    ['neira.app', 'neirapp'],
    ['my9ai.com', 'my9ai'],
    ['newaitoolstoday.com', 'newaitoday'],
    ['hanyai.com', 'hanyai'],
    ['aifinder.im', 'aifinderkr'],
    ['employeestore.app', 'employeestore'],
    ['everydayusedapps.com', 'everydayapps'],
    ['aicompare.to', 'aicompareto'],
    ['aitorisetsu.me', 'aitori'],
    ['azimut.tools', 'azimut'],
    ['aitoolsynergy.com', 'aisynergy'],
    ['agenthub.kr', 'agenthubkr'],
    ['peerpush.net', 'peerpush'],
    ['immokiradar.de', 'immoki', '20261227'],
    ['ki-werkzeug.com', 'kiwerkzeug', '20261227'],
    ['mundoia.net', 'mundoia', '20261227'],
    ['ejaj.cz', 'ejaj', '20261227'],
    ['launchgrowjoy.com', 'growjoy', '20261227'],
    ['commerceaihub.com', 'commerceai', '20261227'],
    ['ai.codigital.co.jp', 'coai', '20261227'],
    ['meilleurs-ia.fr', 'meilleursia', '20261227'],
    ['latamaitools.com', 'latamtools', '20261227'],
    ['raied.tech', 'raied', '20261227'],
    ['novai.ai', 'novai', '20261227'],
    ['appkesfet.com', 'appkesfet', '20261227'],
    ['redsharknews.com', 'redshark_web', '20270102'],
    ['cined.com', 'cined_web', '20270102'],
    ['multimediatechnologyreviews.arlisna.hcommons.org', 'arlismtr', '20270102'],
    ['barkytech.com', 'barkytech', '20270102'],
    ['teknoblog.com', 'teknoblog_web', '20270102'],
    ['fuel.ia.br', 'fuelbr', '20261228'],
    ['lunarisagency.fr', 'lunaris', '20261228'],
    ['ainiche.net', 'ainiche', '20261228'],
    ['appdropping.com', 'appdropping', '20261228'],
    ['tsukutta.app', 'tsukutta', '20261228'],
    ['applishow.com', 'applishow', '20261228'],
    ['localalternative.io', 'localalt', '20261229'],
    ['cozit.app', 'cozit', '20261229'],
    ['shotlingo.com', 'shotlingo', '20261229'],
    ['bokuapp.life', 'bokuapp', '20261229'],
    ['devoch.jp', 'devoch', '20261229'],
    ['upfynd.com', 'upfynd', '20261229'],
    ['ai-shinchaku.com', 'shinchaku', '20261229'],
    ['aisotools.com', 'aisotools', '20261229'],
    ['makeroo.app', 'makeroo', '20261229'],
    ['toolsift.ai', 'toolsift', '20261229'],
    ['aipikr.com', 'aipikr', '20261229'],
    ['aiindigo.com', 'aiindigo', '20261229'],
    ['aitoolsportal.org', 'aitoolsportal', '20261229'],
    ['aitoolsfinderpro.com', 'aitoolsfinderpro', '20261229'],
    ['truelaunch.app', 'truelaunch', '20261229'],
    ['aitoolsnavi.com', 'aitoolsnavi', '20261231']
  ];
  const sources = new Map(entries);
  // Keep issue dates stable for links already distributed by each directory.
  const campaigns = new Map(entries.map(([, key, date = '20261226']) =>
    [key, 'ps_' + key + '_' + date]));
  // The submitted guide URL uses ?ps_from=devscope.
  campaigns.set('devscope', campaigns.get('devscope_web'));
  // Only website visits use the new tags. The directories keep their
  // December tags on the direct App Store buttons.
  campaigns.set('everydayapps', 'ps_everyday_web_20270101');
  campaigns.set('listed', 'ps_listed_web_20270101');
  campaigns.set('techtools', 'ps_techtools_web_20270101');
  campaigns.set('upfynd', 'ps_upfynd_web_20270102');
  campaigns.set('appkesfet', 'ps_appkesfet_web_20270102');
  // Only the route from the free-limit explanation to the timed clips exercise.
  campaigns.set('scopehome', 'ps_scopehome_20270102');
  campaigns.set('range500', 'ps_range500_web_20270102');
  campaigns.set('rangeclip', 'ps_rangeclip_web_20270102');
  campaigns.set('devoch', 'ps_devoch_web_20270102');
  campaigns.set('cozit', 'ps_cozit_web_20270101');
  // These individual links do not represent all visits from their social networks.
  campaigns.set('pin_recorte', 'ps_pin_recorte_20261229');
  campaigns.set('th_five', 'ps_th_five_20261230');
  campaigns.set('th_ball', 'ps_th_ball_20261230');
  campaigns.set('th_jp_picks', 'ps_th_jp_picks_20261231');
  campaigns.set('th_month', 'ps_th_month_20261231');
  campaigns.set('th_closest', 'ps_th_closest_20261231');
  campaigns.set('th_bison', 'ps_th_bison_20261231');
  campaigns.set('pin_shore', 'ps_pin_shore_20261230');
  campaigns.set('pin_midnight', 'ps_pin_midnight_20261230');
  campaigns.set('pin_cover', 'ps_pin_cover_20261231');
  campaigns.set('pin_three', 'ps_pin_three_20261231');
  campaigns.set('pin_radius', 'ps_pin_radius_20261231');
  campaigns.set('pin_month', 'ps_pin_month_20270101');
  campaigns.set('x_sofdie', 'ps_x_sofdie_20270102');
  campaigns.set('pin_twenty', 'ps_pin_twenty_20270102');
  campaigns.set('creatorlist', 'ps_creatorlist_20270102');
  campaigns.set('yt_midnight', 'ps_yt_midnight_20261230');
  // The Japanese listing has a separate direct App Store button.
  campaigns.set('senden_help', 'ps_senden_help_20261230');
  campaigns.set('helpmarq', 'ps_helpmarq_20261230');
  // Keep a recognized external source in preference to these links between guides.
  campaigns.set('size_preview', 'ps_size_preview_20270102');
  campaigns.set('similar_book', 'ps_similar_book_20270102');
  campaigns.set('home_chat', 'ps_home_chat_20261231');
  campaigns.set('home_picks', 'ps_home_picks_20261231');
  campaigns.set('home_video', 'ps_home_video_20270101');
  campaigns.set('home_bridge', 'ps_home_bridge_20270101');
  campaigns.set('home_address', 'ps_home_address_20270101');
  campaigns.set('home_similar', 'ps_home_similar_20270101');
  campaigns.set('home_midnight', 'ps_home_midnight_20270101');
  campaigns.set('th_visit', 'ps_th_visit_20270101');
  campaigns.set('visit_qr', 'ps_visit_qr_20270101');
  campaigns.set('th_size', 'ps_th_size_20270101');
  campaigns.set('th_twenty', 'ps_th_twenty_20270101');
  campaigns.set('th_oneclip', 'ps_th_oneclip_20270102');
  // A new link to a public trio has no information about the person who copied it.
  campaigns.set('trio_en', 'ps_trio_en_20261231');
  campaigns.set('trio_ja', 'ps_trio_ja_20261231');
  // The sample QR opens the same guide on another device, without an identifier.
  campaigns.set('tram_qr', 'ps_tram_qr_20261230');
  campaigns.set('shore_qr', 'ps_shore_qr_20261230');
  campaigns.set('shore_ja_qr', 'ps_shore_ja_qr_20261231');
  campaigns.set('scene_fr_qr', 'ps_scene_fr_qr_20261231');
  campaigns.set('nogps_qr', 'ps_nogps_qr_20261231');
  campaigns.set('month_qr', 'ps_month_qr_20261231');
  campaigns.set('midguide_qr', 'ps_midguide_qr_20261230');
  campaigns.set('midja_qr', 'ps_midja_qr_20261231');
  campaigns.set('midfilm_qr', 'ps_midfilm_qr_20261230');
  campaigns.set('picks_qr', 'ps_picks_qr_20261230');
  const params = new URLSearchParams(location.search);
  const tags = ['ps_from', 'ref', 'utm_source'].map(key => params.get(key));
  const name = tags.find(tag => campaigns.has(tag)) ||
    (document.referrer && sources.get(new URL(document.referrer).hostname.replace(/^www\./, '')));
  if (!name) return;

  // Keep any explicit chapter link, including the original English exercise.
  if (name === 'devoch' && !location.hash) {
    document.getElementById('bridge-ja')?.setAttribute('data-start', '');
  }
  const campaign = campaigns.get(name);
  const base = new URL(document.querySelector('link[rel=stylesheet]').href);
  const root = new URL('../', base).pathname;
  function applySource(link) {
    if (link.getAttribute('href').startsWith('#')) return;
    const url = new URL(link.href);
    if (url.origin === 'https://apps.apple.com' && url.pathname === '/app/apple-store/id6450878015') {
      url.searchParams.set('ct', campaign);
    } else if (url.origin === location.origin && url.pathname.startsWith(root) &&
               url.pathname.endsWith('/')) {
      url.searchParams.set('ps_from', name);
    } else return;
    link.href = url.href;
  }
  document.querySelectorAll('a[href]').forEach(applySource);
})();
