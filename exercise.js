'use strict';
// Fixed teaching example. The two changes are independent.
const labels = ['见价人数','愿买 / 拒绝','每单时长（分）','每单贡献（元）','回本需几单','最多做几单','本轮安排'];
const scenarios = {
  base: {
    pick: 'A', title: '先验证 A',
    reason: '两案各有 2 人愿买，各自的交付容量都足以覆盖回本单量。A 没有人拒绝，B 有 1 人拒绝，先验证净意向更多的 A。',
    values: [['4','4'],['2 / 0','2 / 1'],['30','40'],['25','93'],['6','2'],['8','4'],['验证 2 小时','暂缓']]
  },
  cut: {
    pick: 'A → B', title: 'A 只剩 1 人愿买',
    reason: '删去 A 的整条记录 L1，见价人数也少一人。练习要求至少 2 人愿买且多于拒绝者，只有 B 仍达标。',
    values: [['3','4'],['1 / 0','2 / 1'],['30','40'],['25','93'],['6','2'],['8','4'],['暂缓','验证 2 小时']]
  },
  slow: {
    pick: 'A → B', title: 'A 的交付时间不够',
    reason: '恢复全部意向，只把每单服务时间延长一半。A 要做 14 单才能回本，最多做 5 单。B 需要 3 单，刚好能做 3 单。',
    values: [['4','4'],['2 / 0','2 / 1'],['45','60'],['10','73'],['14','3'],['5','3'],['暂缓','验证 2 小时']]
  }
};
const buttons = document.querySelectorAll('#switches button');
function show(mode) {
  const scene = scenarios[mode];
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  document.getElementById('pick').textContent = scene.pick;
  document.getElementById('headline').textContent = scene.title;
  document.getElementById('why').textContent = scene.reason;
  const body = document.getElementById('rows');
  body.replaceChildren();
  labels.forEach((label,i) => {
    const row = body.insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = label;
    row.append(heading);
    scene.values[i].forEach((v,j) => {
      const cell = row.insertCell();
      const baseline = scenarios.base.values[i][j];
      if (v !== baseline) {
        cell.className = 'changed';
        const before = document.createElement('span');
        before.textContent = baseline + ' → ';
        cell.append(before);
      }
      cell.append(v);
    });
  });
}
buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.mode)));
show('base');
