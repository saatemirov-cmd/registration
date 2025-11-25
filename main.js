let div1 = document.createElement('div');
div1.className = 'box';
document.body.append(div1);

let div2 = document.createElement('h1');
div2.textContent = 'registration';
div1.append(div2);

let div3 = document.createElement('block');
div1.append(div3);

let inp1 = document.createElement('label');
inp1.textContent = 'name';
div3.append(inp1);

let inp2 = document.createElement('input');
inp2.type = 'text';
inp2.placeholder = 'enter your name';
div3.append(inp2);

let inp3 = document.createElement('label');
inp3.textContent = 'last name';
div3.append(inp3);

let inp4 = document.createElement('input');
inp4.type = 'text';
inp4.placeholder = 'enter your last name';
div3.append(inp4);

let inp5 = document.createElement('label');
inp5.textContent = 'e-mail';
div3.append(inp5);

let email = document.createElement('input');
email.type = 'text';
email.placeholder = 'enter your e-mail address';
div3.append(email);

let a = document.createElement('label');
a.textContent = 'password';
div3.append(a);

let input = document.createElement('input');
input.type = 'password';
input.placeholder = 'enter your password';
div3.append(input);

let inp6 = document.createElement('button');
inp6.type = 'submit';
inp6.textContent = 'send';
div1.append(inp6);