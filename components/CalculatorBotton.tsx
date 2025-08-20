import { Colors } from "@/constants/Colors";
import { globalStyles } from "@/styles/global-style";
import { Pressable, Text } from "react-native";

import * as Haptics from 'expo-haptics';

interface Props {
  label: string;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
  onPress: () => void;
}

export const CalculatorButton = ({
  label,
  color = Colors.darkGray,
  blackText = false,
  onPress,
  doubleSize = false,
}: Props) => {
  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? 180 : 80,
      })}
      onPress={() => {
        onPress();
        Haptics.selectionAsync();
      }}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? Colors.background : Colors.textPrimary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};
