(() => {
  const labels = {
    ja: ['言語を選択','60秒のおもちゃパズル！','縦か横にそろえてブロックを消そう！仲間のスキルでハイスコアをめざしてね。','ヘルプ・プライバシー','お問い合わせ'],
    en: ['Language','60 seconds of block puzzle fun!','Fill a row or column to clear it. Use your toy friends’ skills to chase a new high score!','Help & privacy','Contact support'],
    id: ['Bahasa','Puzzle balok dalam 60 detik!','Penuhi baris atau kolom untuk menghapusnya. Gunakan keahlian teman-teman mainanmu untuk mencetak rekor baru!','Bantuan dan privasi (EN)','Hubungi dukungan'],
    'es-MX': ['Idioma','¡60 segundos de rompecabezas!','Completa filas o columnas para eliminarlas. ¡Usa las habilidades de tus juguetes para superar tu récord!','Ayuda y privacidad (EN)','Contactar a soporte'],
    'pt-BR': ['Idioma','60 segundos de quebra-cabeça!','Complete linhas ou colunas para eliminá-las. Use as habilidades dos seus brinquedos para bater seu recorde!','Ajuda e privacidade (EN)','Falar com o suporte'],
    th: ['ภาษา','สนุกกับเกมต่อบล็อกใน 60 วินาที!','วางบล็อกให้เต็มแถวแนวตั้งหรือแนวนอนเพื่อลบบล็อก ใช้สกิลของเหล่าเพื่อนของเล่นเพื่อทำลายสถิติของคุณ!','ช่วยเหลือและความเป็นส่วนตัว (EN)','ติดต่อทีมงาน'],
    ko: ['언어','60초 장난감 블록 퍼즐!','가로나 세로로 한 줄을 채우면 블록이 사라져요. 장난감 친구들의 스킬로 최고 점수에 도전하세요!','도움말 및 개인정보 처리방침 (영어)','고객 지원 문의'],
    'zh-Hans': ['语言','60 秒玩具方块拼图！','填满一行或一列就能消除方块。和玩具伙伴一起施展技能，挑战最高分！','帮助与隐私（英文）','联系客服'],
    'zh-Hant': ['語言','60 秒玩具方塊拼圖！','排滿一橫排或一直排就能消除方塊。和玩具夥伴一起施展技能，挑戰最高分！','說明與隱私（英文）','聯絡客服']
  };
  function match(locale) {
    const code = locale.toLowerCase().replaceAll('_','-');
    if (/^zh(-|$)/.test(code)) {
      if (code.includes('-hans')) return 'zh-Hans';
      return /-(hant|tw|hk|mo)(-|$)/.test(code) ? 'zh-Hant' : 'zh-Hans';
    }
    const base = code.split('-')[0];
    return Object.keys(labels).find(key => key.split('-')[0] === base);
  }
  const select = document.querySelector('#lang');
  function apply(key) {
    const [language, title, description, help, contact] = labels[key];
    document.documentElement.lang = key;
    select.value = key;
    select.setAttribute('aria-label',language);
    document.querySelector('#title').textContent = title;
    document.querySelector('#description').textContent = description;
    document.querySelector('#help span').textContent = help;
    document.querySelector('#help').setAttribute('href',key === 'ja' ? './toypia/' : './toypia/#en');
    document.querySelector('#contact span').textContent = contact;
    document.title = key === 'ja' ? 'トイピア - ブロックパズル｜TOYPIA' : 'TOYPIA – ' + title;
  }
  const preferred = (navigator.languages || [navigator.language]).map(match).find(Boolean);
  let saved;
  try { saved = localStorage.getItem('toypia.home.language'); } catch {}
  apply(Object.keys(labels).includes(saved) ? saved : preferred || 'en');
  select.addEventListener('change', () => {
    apply(select.value);
    try { localStorage.setItem('toypia.home.language',select.value); } catch {}
  });
  const menu = document.getElementById('languages');
  menu.hidden = false;
  menu.style.display = '';
})();
