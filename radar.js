'use strict';
const byId = id => document.getElementById(id);
const fields = ['seen', 'yes', 'no', 'paid'].map(byId);
const examples = [[6, 0, 4, 0], [5, 3, 1, 0], [4, 1, 1, 1]];
const form = byId('experiment');
let sample = true;

function decide([seen, yes, no, paid]) {
  if (![seen, yes, no, paid].every(n => Number.isInteger(n) && n >= 0 && n <= 10000)) {
    throw new Error('请为每项输入 0 至 10,000 的整数。');
  }
  if (yes + no + paid > seen) throw new Error('接受、拒绝与实付之和不能超过见价人数。请排除重复记录。');
  if (paid) return ['继续小规模交付', 4, '出现实付。交付成本与复购仍未知。',
    '手工完成一次核心任务，记录耗时、成本和退款。若单笔无法覆盖交付成本，先改范围。'];
  if (seen >= 5 && !yes && no >= 3) return ['暂停当前报价', 0, '多次明确拒绝，尚无价格意向或实付。',
    '先从现有拒绝记录中找一个共同替代方案。没有证据证明新方案更省事之前，停止加功能。'];
  if (yes >= 2 && yes > no) return ['再验证一次', 2, '愿按价购买的人多于拒绝者，但还没有实付。',
    '用一个真实任务做手动样品，核对交付格式与时间。没有实际付款依据前不扩建。'];
  return ['先补证据', 1, '证据不足或相互冲突。沉默与好评都不能算购买意向。',
    seen < 5 ? '准备一个输入、一个结果和一个明确价格。下一轮先补齐到 5 个见价样本。' :
      '只改一个条件，例如交付时间。新开一轮记录 5 个同类见价样本，分开比较拒绝原因。'];
}

function invalidate(message) {
  byId('decision').hidden = true;
  byId('state').textContent = message;
}
function calculate() {
  const counts = fields.map(field => field.valueAsNumber);
  try {
    const [verdict, hours, reason, action] = decide(counts);
    const [seen, yes, no, paid] = counts;
    const evidence = '见价 ' + seen + ' · 愿买 ' + yes + ' · 拒绝 ' + no + ' · 实付 ' + paid +
      ' · 未明确 ' + (seen - yes - no - paid);
    byId('state').textContent = sample ? '练习数据 · 虚构' : '本次输入 · 请核对全部四项';
    byId('decision').hidden = false;
    byId('verdict').textContent = verdict;
    byId('hours').textContent = hours;
    byId('reason').textContent = evidence + '。' + reason;
    byId('action').textContent = action;
    document.querySelectorAll('#meter i').forEach((tick, i) => tick.classList.toggle('lit', i < hours));
    return ['独立开发雷达 / 实验单', byId('state').textContent, evidence, verdict + ' · 最多 ' + hours + ' 小时',
      reason, action, '启发式规则，未核验输入。请勿据此预测收入。'].join('\n');
  } catch (error) {
    invalidate(error.message);
  }
}
function fill(values, isSample) {
  sample = isSample;
  fields.forEach((field, i) => { field.value = values[i]; });
  calculate();
}
form.addEventListener('input', () => {
  sample = false;
  invalidate('数字已修改，请核对所有练习初值并重新生成。');
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const valid = calculate();
  if (!valid || matchMedia('(max-width: 760px)').matches) byId('state').scrollIntoView({block: 'center'});
});
document.querySelectorAll('[data-demo]').forEach(button => {
  button.onclick = () => fill(examples[button.dataset.demo], true);
});
byId('clear').onclick = () => fill([0, 0, 0, 0], false);
byId('save').onclick = () => {
  const report = calculate();
  if (!report) return;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', report], {type: 'text/plain;charset=utf-8'}));
  link.download = 'radar-' + (sample ? 'example-' : '') + Date.now() + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
};
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => {
  button.onclick = () => {
    filters.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
    document.querySelectorAll('article').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== card.dataset.kind;
    });
  };
});
calculate();
