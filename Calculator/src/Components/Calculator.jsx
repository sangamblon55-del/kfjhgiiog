import { useState } from "react";
import Display from "./Display";
import Button from "./Button";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);
  const [loading, setLoading] = useState(false);

  // =========================
  // NUMBER INPUT
  // =========================
  const inputNumber = (number) => {
    if (loading) return;

    if (display === "Error") {
      setDisplay(number);
      setWaitingForNumber(false);
      return;
    }

    if (waitingForNumber) {
      setDisplay(number);
      setWaitingForNumber(false);
    } else {
      setDisplay(display === "0" ? number : display + number);
    }
  };

  // =========================
  // DECIMAL INPUT
  // =========================
  const inputDecimal = () => {
    if (loading) return;

    if (display === "Error") {
      setDisplay("0.");
      setWaitingForNumber(false);
      return;
    }

    if (waitingForNumber) {
      setDisplay("0.");
      setWaitingForNumber(false);
      return;
    }

    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  // =========================
  // CLEAR CALCULATOR
  // =========================
  const clearCalculator = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNumber(false);
    setLoading(false);
  };

  // =========================
  // CONVERT OPERATOR
  // =========================
  const convertOperator = (operation) => {
    switch (operation) {
      case "×":
        return "*";

      case "÷":
        return "/";

      case "+":
        return "+";

      case "-":
        return "-";

      default:
        return operation;
    }
  };

  // =========================
  // CALCULATE USING REAL API
  // =========================
  const calculateWithAPI = async (first, second, operation) => {
    try {
      setLoading(true);

      const apiOperator = convertOperator(operation);

      // Create mathematical expression
      const expression = `${first}${apiOperator}${second}`;

      // Math.js API
      const url = `https://api.mathjs.org/v4/?expr=${encodeURIComponent(
        expression
      )}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const result = await response.text();

      if (!result || result.toLowerCase().includes("error")) {
        throw new Error("Invalid calculation");
      }

      setDisplay(result);

      return result;
    } catch (error) {
      console.error("API Error:", error);
      setDisplay("Error");

      return "Error";
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OPERATOR
  // =========================
  const chooseOperator = (nextOperator) => {
    if (loading || display === "Error") {
      return;
    }

    const currentValue = parseFloat(display);

    if (Number.isNaN(currentValue)) {
      return;
    }

    // If user changes operator before entering
    // the second number
    if (operator && waitingForNumber) {
      setOperator(nextOperator);
      return;
    }

    // Store first number
    if (previousValue === null) {
      setPreviousValue(currentValue);
    }

    setOperator(nextOperator);
    setWaitingForNumber(true);
  };

  // =========================
  // EQUALS
  // =========================
  const handleEquals = async () => {
    if (
      loading ||
      operator === null ||
      previousValue === null ||
      display === "Error"
    ) {
      return;
    }

    const currentValue = parseFloat(display);

    if (Number.isNaN(currentValue)) {
      setDisplay("Error");
      return;
    }

    const result = await calculateWithAPI(
      previousValue,
      currentValue,
      operator
    );

    if (result !== "Error") {
      setPreviousValue(null);
      setOperator(null);
      setWaitingForNumber(true);
    }
  };

  // =========================
  // PERCENTAGE
  // =========================
  const handlePercentage = () => {
    if (loading || display === "Error") {
      return;
    }

    const value = parseFloat(display);

    if (Number.isNaN(value)) {
      return;
    }

    setDisplay(String(value / 100));
  };

  // =========================
  // PLUS / MINUS
  // =========================
  const handlePlusMinus = () => {
    if (loading || display === "Error") {
      return;
    }

    const value = parseFloat(display);

    if (Number.isNaN(value)) {
      return;
    }

    setDisplay(String(value * -1));
  };

  return (
    <div className="calculator">
      {/* DISPLAY */}
      <Display value={loading ? "..." : display} />

      {/* BUTTONS */}
      <div className="buttons">
        {/* ROW 1 */}
        <Button
          value="AC"
          className="clear"
          onClick={clearCalculator}
        />

        <Button
          value="±"
          className="function"
          onClick={handlePlusMinus}
        />

        <Button
          value="%"
          className="function"
          onClick={handlePercentage}
        />

        <Button
          value="÷"
          className="operator"
          onClick={() => chooseOperator("÷")}
        />

        {/* ROW 2 */}
        <Button
          value="7"
          onClick={() => inputNumber("7")}
        />

        <Button
          value="8"
          onClick={() => inputNumber("8")}
        />

        <Button
          value="9"
          onClick={() => inputNumber("9")}
        />

        <Button
          value="×"
          className="operator"
          onClick={() => chooseOperator("×")}
        />

        {/* ROW 3 */}
        <Button
          value="4"
          onClick={() => inputNumber("4")}
        />

        <Button
          value="5"
          onClick={() => inputNumber("5")}
        />

        <Button
          value="6"
          onClick={() => inputNumber("6")}
        />

        <Button
          value="-"
          className="operator"
          onClick={() => chooseOperator("-")}
        />

        {/* ROW 4 */}
        <Button
          value="1"
          onClick={() => inputNumber("1")}
        />

        <Button
          value="2"
          onClick={() => inputNumber("2")}
        />

        <Button
          value="3"
          onClick={() => inputNumber("3")}
        />

        <Button
          value="+"
          className="operator"
          onClick={() => chooseOperator("+")}
        />

        {/* ROW 5 */}
        <Button
          value="0"
          className="zero"
          onClick={() => inputNumber("0")}
        />

        <Button
          value="."
          onClick={inputDecimal}
        />

        <Button
          value="="
          className="equals"
          onClick={handleEquals}
        />
      </div>
    </div>
  );
}

export default Calculator;
