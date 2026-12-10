(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const planner = byId('planner');
  const total = Number(planner.dataset.total);
  const rate = byId('daily');
  const done = byId('completed');
  const result = byId('days');
  const message = byId('detail');
  const lang = document.documentElement.lang;
  const format = n => n.toLocaleString(lang);
  const copy = {
    ko: { day:'학습일', done:'모든 항목을 한 번씩 학습했습니다.', invalid:'하루 분량과 완료 수를 범위 안의 정수로 입력하세요.', remaining:n=>'남은 수량 '+format(n)+'개', last:n=>'마지막 학습일 '+format(n)+'개' },
    en: { day:'study days', done:'You have completed one pass.', invalid:'Enter whole numbers within the limits for both fields.', remaining:n=>format(n)+' remaining', last:n=>format(n)+' on the last day' },
    ja: { day:'学習日', done:'すべての項目を一巡しました。', invalid:'各欄の範囲内で整数を入力してください。', remaining:n=>'残り'+format(n)+'件', last:n=>'最終日'+format(n)+'件' }
  }[lang];
  function calculate() {
    if (!rate.validity.valid || !done.validity.valid) {
      result.textContent='—';
      byId('unit').textContent='';
      message.textContent=copy.invalid;
      return;
    }
    const count=total-done.valueAsNumber;
    const days=Math.ceil(count/rate.valueAsNumber);
    result.textContent=format(days);
    byId('unit').textContent=lang==='en' && days===1 ? 'study day' : copy.day;
    message.textContent=count===0 ? copy.done : copy.remaining(count)+' · '+copy.last(count-(days-1)*rate.valueAsNumber);
  }
  planner.addEventListener('input',calculate);
  planner.addEventListener('submit',e=>e.preventDefault());
  planner.addEventListener('reset',e=>{
    e.preventDefault();
    rate.value=rate.defaultValue;
    done.value=done.defaultValue;
    calculate();
  });
  const select=byId('edition');
  const guide=byId('guide');
  const initial=guide.getAttribute('href');
  function choose() {
    if (!['ko','ja','en'].includes(select.value)) return;
    guide.href=initial.replace(/\/(ko|ja|en)\/apps\//,'/'+select.value+'/apps/');
    guide.hreflang=select.value;
  }
  select.addEventListener('change',choose);
  window.addEventListener('pageshow',()=>{choose();calculate()});
  byId('language-row').hidden=false;
  byId('controls').hidden=false;
  byId('restore').hidden=false;
  choose();
  calculate();
})();
