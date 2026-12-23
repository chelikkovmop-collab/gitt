const display = document.querySelector('.calc__display');
const keys = document.querySelector('.calc__keys');

let expr = '';

function evaluateSimple(expression) {
  const tokens = expression.match(/(\d+(?:\.\d+)?|[+\-*/])/g);
  if (!tokens) return '0';

  const nums = [Number(tokens[0])];
  const ops = [];

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const num = Number(tokens[i + 1]);
    if (Number.isNaN(num)) return 'Ошибка';

    if (op === '*' || op === '/') {
      const prev = nums.pop();
      if (op === '/' && num === 0) return 'Ошибка';
      nums.push(op === '*' ? prev * num : prev / num);
    } else {
      nums.push(num);
      ops.push(op);
    }
  }

  let result = nums[0];
  for (let i = 0; i < ops.length; i++) {
    result = ops[i] === '+' ? result + nums[i + 1] : result - nums[i + 1];
  }
  return Number.isFinite(result) ? String(result) : 'Ошибка';
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const { value, action } = btn.dataset;

  if (action === 'clear') {
    expr = '';
    display.value = '0';
    return;
  }

  if (action === 'back') {
    expr = expr.slice(0, -1);
    display.value = expr || '0';
    return;
  }

  if (action === 'calc') {
    const res = evaluateSimple(expr);
    display.value = res;
    expr = res === 'Ошибка' ? '' : res;
    return;
  }

  if (value) {
    expr += value;
    display.value = expr;
  }
});
