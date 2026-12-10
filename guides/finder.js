(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const form = byId('filters'), ui = byId('ui'), data = JSON.parse(byId('data').textContent);
  const query = byId('query'), subject = byId('subject'), content = byId('content');
  const words = {
    en: {back:'App directory', headline:'Course finder', intro:'Open a course title to see its guide in English. Each course lists the languages available for studying.',exam:'Exam courses',vocab:'Vocabulary courses',search:'Course or exam code',topic:'Subject',language:'Study language',allSubjects:'All subjects',anyLanguage:'All languages',reset:'Reset',order:'Grouped by subject',empty:'No matches. Try a shorter title or clear a filter.',questions:'questions',terms:'items',info:'App info',support:'Support',top:'Back to top ↑'},
    ko: {back:'앱 안내 목록',headline:'전체 과정 찾기',intro:'과정명을 누르면 한국어 학습 안내가 열립니다. 실제 학습에 사용할 수 있는 언어는 과정별로 표시됩니다.',exam:'자격시험',vocab:'어휘 과정',search:'과정명 또는 시험 코드',topic:'분야',language:'학습 언어',allSubjects:'전체 분야',anyLanguage:'모든 언어',reset:'초기화',order:'분야별 보기',empty:'일치하는 과정이 없습니다. 검색어를 줄이거나 필터를 초기화해 보세요.',questions:'문항',terms:'학습 항목',info:'앱 안내',support:'고객지원',top:'맨 위로 ↑'},
    ja: {back:'アプリ一覧',headline:'講座を探す',intro:'講座名を選ぶと日本語の学習ガイドが開きます。各講座で学習に使える言語は個別に表示しています。',exam:'資格試験',vocab:'語彙講座',search:'講座名または試験コード',topic:'分野',language:'学習言語',allSubjects:'すべての分野',anyLanguage:'すべての言語',reset:'リセット',order:'分野別に表示',empty:'該当する講座がありません。検索語を短くするか、条件をリセットしてください。',questions:'問',terms:'学習項目',info:'アプリ情報',support:'サポート',top:'先頭へ ↑'}
  };
  const norm = value => value.normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}+#]+/gu,'');
  const groups = Array.from(document.querySelectorAll('[data-topic]'), section => ({
    section, id:section.dataset.topic,
    rows:Array.from(section.querySelectorAll('li'), row => {
      const link = row.querySelector('.guide'), id = row.dataset.id;
      return {row, link, titles:data.titles[id], langs:row.dataset.langs.split(' '),
        key:norm([row.querySelector('.name').textContent,...data.titles[id],...Object.values(data.topics[section.dataset.topic])].join(' '))};
    })
  }));
  function filter() {
    const parts = query.value.trim().split(/\s+/u).map(norm).filter(Boolean);
    let total=0;
    for (const group of groups) {
      let count=0;
      for (const item of group.rows) {
        const show=(!subject.value || subject.value===group.id) && (!content.value || item.langs.includes(content.value)) && parts.every(term=>item.key.includes(term));
        item.row.hidden=!show;
        if (show) count++;
      }
      group.section.hidden=count===0;
      group.section.querySelector('small').textContent=String(count);
      total+=count;
    }
    byId('matches').textContent=ui.value==='ko' ? total+'개 과정' : ui.value==='ja' ? total+'件の講座' : total+(total===1?' course':' courses');
    byId('empty').hidden=total>0;
  }
  function localize() {
    const lang=ui.value, i=['ko','en','ja'].indexOf(lang);
    document.documentElement.lang=lang;
    document.title=words[lang].headline+' · StudyCert Lab';
    for (const node of document.querySelectorAll('[data-word]')) node.textContent=words[lang][node.dataset.word];
    for (const option of subject.options) if (option.value) option.textContent=data.topics[option.value][lang];
    for (const group of groups) {
      group.section.querySelector('h2 span').textContent=data.topics[group.id][lang];
      for (const item of group.rows) {
        const link=item.link;
        link.textContent=item.titles[i];
        link.href=link.href.replace(/\/(ko|ja|en)\/apps\//,'/'+lang+'/apps/');
        link.lang=link.hreflang=lang;
      }
    }
    filter();
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('reset',e=>{e.preventDefault();query.value=subject.value=content.value='';filter();query.focus()});
  query.addEventListener('input',filter);
  subject.addEventListener('change',filter);
  content.addEventListener('change',filter);
  ui.addEventListener('change',localize);
  const preferred=navigator.language.slice(0,2);
  ui.value=Object.hasOwn(words,preferred)?preferred:'en';
  localize();
  form.hidden=false;
})();
