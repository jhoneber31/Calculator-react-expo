import { CalculatorButton } from "@/components/CalculatorBotton";
import { ThemeText } from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { useCalculator } from "@/hooks/useCalculator";
import { globalStyles } from "@/styles/global-style";
import { View, Text } from "react-native";

const CalculatorApp = () => {
  const {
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
  } = useCalculator();

  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ paddingHorizontal: 30, paddingBottom: 20 }}>
        <ThemeText variant="h1">{formula}</ThemeText>
        {previousResult === formula ? (
          <ThemeText variant="h2"> </ThemeText>
        ) : (
          <ThemeText variant="h2">{previousResult}</ThemeText>
        )}
      </View>
      {/* Fila de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={clean}
          label="C"
        />
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={toggleSign}
          label="+/-"
        />
        <CalculatorButton
          blackText
          color={Colors.lightGray}
          onPress={deleteLast}
          label="del"
        />
        <CalculatorButton
          color={Colors.orange}
          onPress={divideOperation}
          label="÷"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => buildNumber("7")} label="7" />
        <CalculatorButton onPress={() => buildNumber("8")} label="8" />
        <CalculatorButton onPress={() => buildNumber("9")} label="9" />
        <CalculatorButton
          color={Colors.orange}
          onPress={multiplyOperation}
          label="x"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => buildNumber("4")} label="4" />
        <CalculatorButton onPress={() => buildNumber("5")} label="5" />
        <CalculatorButton onPress={() => buildNumber("6")} label="6" />
        <CalculatorButton
          color={Colors.orange}
          onPress={subtractOperation}
          label="-"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton onPress={() => buildNumber("1")} label="1" />
        <CalculatorButton onPress={() => buildNumber("2")} label="2" />
        <CalculatorButton onPress={() => buildNumber("3")} label="3" />
        <CalculatorButton
          color={Colors.orange}
          onPress={addOperation}
          label="+"
        />
      </View>
      <View style={globalStyles.row}>
        <CalculatorButton
          doubleSize
          onPress={() => buildNumber("0")}
          label="0"
        />
        <CalculatorButton onPress={() => buildNumber(".")} label="." />
        <CalculatorButton
          color={Colors.orange}
          onPress={calculateTotalResult}
          label="="
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
