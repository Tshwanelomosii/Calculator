const screen = document.getElementById('screen');
let first = null;
let operator = null;
let typing = false;

function solve(a,b,op){
    if(op ==='+') return a+b;
    if(op ==='-') return a-b;
    if(op ==='*') return a*b;
    return b ===  0 ? NaN : a/b;
}

function press(key) {
    if (screen.textContent === 'Error'&& key !== 'C') press('C');

    if (key >= '0' && key <= '9') { screen.textContent = typing && screen.textContent !== '0' ? screen.textContent + key : key; typing = true; }
       else if (key === '.') { if  (!typing) screen.textContent = '0';
         else if (!screen.textContent.includes('.')) screen.textContent += '.'; typing = true;
            } else if (key === 'C') { screen.textContent = '0'; first = null; operator = null; typing = false;
                 } else {
                     if(operator && (typing || key === '=')) {
                             const result = solve(first,Number(screen.textContent),operator);
                                 screen.textContent = Number.isFinite(result) ? 
                                     Number(result.toPrecision(12)) : 'Error';
                                          operator = null;
                  }
    }
      if (key !== '=' && screen.textContent !== 'Error') {
          first = Number(screen.textContent);
          operator = key;
      }
      typing = false;
    }
      document.querySelectorAll('button').forEach((button) =>
    {
        button.addEventListener('click',()=>
        press(button.textContent));
    })

