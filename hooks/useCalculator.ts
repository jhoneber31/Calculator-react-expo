import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "X",
  divide = "÷",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");

  const [number, setNumber] = useState("0");

  const [previousResult, setPreviousResult] = useState("0");

  const lastOperation = useRef<Operator | null>(null);

  useEffect(() => {
    if(lastOperation.current) {
      const firstFormula = formula.split(" ").at(0);
      setFormula(`${firstFormula} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number])
  

  useEffect(() => {
    const subResult = calculateResult();
    setPreviousResult(String(subResult));
    // setFormula(number);
  }, [formula]);

  const clean = () => {
    setNumber("0");
    setPreviousResult("0");
    setFormula("0");
    lastOperation.current = null;
  };

  const toggleSign = () => {
    number.startsWith("-")
      ? setNumber(number.slice(1))
      : setNumber("-" + number);
  };

  const deleteLast = () => {
    if (number.length === 2 && number.startsWith("-")) {
      setNumber("0");
      return;
    }
    setNumber(number.slice(0, -1));
  };

  const calculateResult = () => {
    const [first, operator, second] = formula.split(" ");
    const num1 = Number(first);
    const num2 = Number(second);
    if(isNaN(num2)) return num1
    switch(operator) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        return num1;
    }
  }

  const buildNumber = (numberString: string) => {
    if (number.includes(".") && numberString === ".") return;
    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      //evaluar si es otro 0 y no hay un punto
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }

      //Evaluar es diferente de 0, no hay punto decimal y es el primer numero
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }

      //Evitar 0000
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
    }

    setNumber(number + numberString);
  };

  const setLastNumber = () => {
    calculateTotalResult();
    if (number.endsWith(".")) {
      const newNumber = number.slice(0, -1);
      setPreviousResult(newNumber);
      setNumber("0");
      return;
    }
    setPreviousResult(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.divide;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.multiply;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.subtract;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperation.current = Operator.add;
  };

  const calculateTotalResult = () => {
    const subResult = calculateResult();
    setFormula(subResult.toString());
    lastOperation.current = null;
    setPreviousResult("0");
  };

  return {
    buildNumber,
    formula,
    previousResult,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateResult,
    calculateTotalResult
  };
};
