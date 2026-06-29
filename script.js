let expression = "";

let shift = false;

let degreeMode = true;

let memory = 0;

const exp = document.getElementById("expression");
const result = document.getElementById("result");

function refresh() {
  exp.textContent = expression;
}

function factorial(n) {
  n = Math.floor(n);

  if (n < 0) return "ERROR";

  let total = 1;

  for (let i = 2; i <= n; i++) {
    total *= i;
  }

  return total;
}

function permutation(n, r) {
  return factorial(n) / factorial(n - r);
}

function combination(n, r) {
  return factorial(n) / (factorial(r) * factorial(n - r));
}

document.querySelectorAll("button").forEach((btn) => {
  btn.onclick = () => {
    let value = btn.innerText;

    /* MEMORY */

    if (value === "MC") {
      memory = 0;
      result.textContent = "0";
      return;
    }

    if (value === "MR") {
      expression += memory;
      refresh();
      return;
    }

    if (value === "M+") {
      memory += Number(result.textContent) || 0;
      return;
    }

    if (value === "M−") {
      memory -= Number(result.textContent) || 0;
      return;
    }

    /* SHIFT */

    if (value === "SHIFT") {
      shift = !shift;
      btn.classList.toggle("shift-active");
      return;
    }

    /* PI */

    if (value === "π") {
      expression += Math.PI;
      refresh();
      return;
    }

    /* CLEAR */

    if (value === "AC") {
      expression = "";
      result.textContent = "0";
      refresh();
      return;
    }

    /* DELETE */

    if (value === "⌫") {
      expression = expression.slice(0, -1);
      refresh();
      return;
    }

    /* DEG */

    if (value === "DEG" || value === "RAD") {
      degreeMode = !degreeMode;

      btn.innerText =
        degreeMode
          ? "DEG"
          : "RAD";

      return;
    }

    /* CALCULATE */

    if (value === "=") {
      try {

        let output;

        /* SIN */

        if (expression.startsWith("sin")) {

          let num =
            eval(
              expression.replace(
                "sin",
                ""
              )
            );

          output =
            shift
              ? Math.asin(num)
              : Math.sin(
                  degreeMode
                    ? num * Math.PI / 180
                    : num
                );
        }

        /* COS */

        else if (
          expression.startsWith(
            "cos"
          )
        ) {

          let num =
            eval(
              expression.replace(
                "cos",
                ""
              )
            );

          output =
            shift
              ? Math.acos(num)
              : Math.cos(
                  degreeMode
                    ? num * Math.PI / 180
                    : num
                );
        }

        /* TAN */

        else if (
          expression.startsWith(
            "tan"
          )
        ) {

          let num =
            eval(
              expression.replace(
                "tan",
                ""
              )
            );

          output =
            shift
              ? Math.atan(num)
              : Math.tan(
                  degreeMode
                    ? num * Math.PI / 180
                    : num
                );
        }

        /* LOG */

        else if (
          expression.startsWith(
            "log"
          )
        ) {

          output =
            Math.log10(
              Number(
                expression.replace(
                  "log",
                  ""
                )
              )
            );
        }

        /* ROOT */

        else if (
          expression.startsWith(
            "√"
          )
        ) {

          output =
            Math.sqrt(
              Number(
                expression.replace(
                  "√",
                  ""
                )
              )
            );
        }

        /* FACTORIAL */

        else if (
          expression.endsWith(
            "!"
          )
        ) {

          output =
            factorial(
              Number(
                expression.replace(
                  "!",
                  ""
                )
              )
            );
        }

        /* SQUARE */

        else if (
          expression.includes(
            "x²"
          )
        ) {

          let num =
            Number(
              expression.replace(
                "x²",
                ""
              )
            );

          output =
            num * num;
        }

        /* NPR */

        else if (
          expression.includes(
            "nPr"
          )
        ) {

          let p =
            expression.split(
              "nPr"
            );

          output =
            permutation(
              Number(
                p[0]
              ),
              Number(
                p[1]
              )
            );
        }

        /* NCR */

        else if (
          expression.includes(
            "nCr"
          )
        ) {

          let c =
            expression.split(
              "nCr"
            );

          output =
            combination(
              Number(
                c[0]
              ),
              Number(
                c[1]
              )
            );
        }

        else {

          output =
            eval(
              expression
            );

        }

        shift = false;

        let s =
          document.getElementById(
            "shift"
          );

        if (s) {
          s.classList.remove(
            "shift-active"
          );
        }

        let finalResult =
          Number(output)
            .toFixed(8)
            .replace(
              /\.?0+$/,
              ""
            );

        result.textContent =
          finalResult;

        let history =
          document.getElementById(
            "history"
          );

        if (history) {

          history.textContent =
            expression +
            " = " +
            finalResult;

        }

      }

      catch {

        result.textContent =
          "ERROR";

      }

      return;

    }

    expression += value;

    refresh();

  };

});

document.addEventListener(

"keydown",

e=>{

let key=
e.key;

document
.querySelectorAll(
"button"
)

.forEach(

btn=>{

if(

btn.innerText

===

key

){

btn.click();

}

}

);

if(
key==="Enter"
){

document
.querySelector(
".equal"
)

.click();

}

if(
key==="Backspace"
){

let del=

Array
.from(

document
.querySelectorAll(
"button"
)

)

.find(

b=>

b.innerText

===

"⌫"

);

if(del)
del.click();

}

}

);