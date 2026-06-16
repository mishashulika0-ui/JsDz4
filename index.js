function stats(str) {
    let letters = 0;
    let digits = 0;
    let others = 0;

    for (let i = 0; i < str.length; i++) {
        let c = str[i];
        if (c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z') {
            letters++;
        } else if (c >= '0' && c <= '9') {
            digits++;
        } else {
            others++;
        }
    }

    return "Літер: " + letters + ", цифр: " + digits + ", інших: " + others;
}

function numberToText(num) {
    let ones = ["", "одна", "дві", "три", "чотири", "п'ять", "шість", "сім", "вісім", "дев'ять"];
    let teens = ["десять", "одинадцять", "дванадцять", "тринадцять", "чотирнадцять", "п'ятнадцять", "шістнадцять", "сімнадцять", "вісімнадцять", "дев'ятнадцять"];
    let tens = ["", "десять", "двадцять", "тридцять", "сорок", "п'ятдесят", "шістдесят", "сімдесят", "вісімдесят", "дев'яносто"];

    if (num < 10 || num > 99) return "Введіть двозначне число";

    if (num >= 10 && num <= 19) {
        return teens[num - 10];
    }

    let ten = Math.floor(num / 10);
    let one = num % 10;

    if (one === 0) {
        return tens[ten];
    }
    return tens[ten] + " " + ones[one];
}

function replaceCase(str) {
    let result = "";

    for (let i = 0; i < str.length; i++) {
        let c = str[i];
        if (c >= '0' && c <= '9') {
            result += "_";
        } else if (c >= 'a' && c <= 'z') {
            result += c.toUpperCase();
        } else if (c >= 'A' && c <= 'Z') {
            result += c.toLowerCase();
        } else {
            result += c;
        }
    }

    return result;
}

function cssToCamel(str) {
    let result = "";
    let nextUpper = false;

    for (let i = 0; i < str.length; i++) {
        let c = str[i];
        if (c === '-') {
            nextUpper = true;
        } else {
            if (nextUpper) {
                result += c.toUpperCase();
                nextUpper = false;
            } else {
                result += c;
            }
        }
    }

    return result;
}

function abbreviation(phrase) {
    let result = "";
    let upper = phrase.toUpperCase();

    for (let i = 0; i < upper.length; i++) {
        if (i === 0 || upper[i - 1] === ' ') {
            result += upper[i];
        }
    }

    return result;
}

function joinStrings() {
    let result = "";
    for (let i = 0; i < arguments.length; i++) {
        result += arguments[i];
    }
    return result;
}

function calc(expression) {
    let parts = expression.split(' ');
    let a = Number(parts[0]);
    let op = parts[1];
    let b = Number(parts[2]);

    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return a / b;
    return "Невідома дія";
}

function urlInfo(url) {
    let protocol = "";
    let domain = "";
    let path = "";

    let protocolEnd = url.indexOf("://");
    if (protocolEnd !== -1) {
        protocol = url.substring(0, protocolEnd);
        url = url.substring(protocolEnd + 3);
    }

    let pathStart = url.indexOf("/");
    if (pathStart !== -1) {
        domain = url.substring(0, pathStart);
        path = url.substring(pathStart);
    } else {
        domain = url;
        path = "/";
    }

    return "протокол: " + protocol + ", домен: " + domain + ", шлях: " + path;
}

function splitString(str, delimiter) {
    let result = [];
    let current = "";

    for (let i = 0; i < str.length; i++) {
        if (str[i] === delimiter) {
            result.push(current);
            current = "";
        } else {
            current += str[i];
        }
    }
    result.push(current);

    return result;
}


function print(template) {
    let result = "";

    for (let i = 0; i < template.length; i++) {
        if (template[i] === '%' && i + 1 < template.length) {
            let index = Number(template[i + 1]);
            if (index >= 1 && index < arguments.length) {
                result += arguments[index];
                i++;
            } else {
                result += template[i];
            }
        } else {
            result += template[i];
        }
    }

    return result;
}

// Тести
console.log(stats("Hello123!"));
console.log(numberToText(35));
console.log(replaceCase("Hello123"));
console.log(cssToCamel("font-size"));
console.log(abbreviation("cascading style sheets"));
console.log(joinStrings("Hello", " ", "world", "!"));
console.log(calc("5 + 3"));
console.log(urlInfo("https://itstep.org/ua/about"));
console.log(splitString("10/08/2020", "/"));
console.log(print("Today is %1 %2.%3.%4", "Monday", 10, 8, 2020));