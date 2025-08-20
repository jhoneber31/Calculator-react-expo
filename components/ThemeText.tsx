import { globalStyles } from "@/styles/global-style";
import { Text, TextProps } from "react-native";

interface Props extends TextProps {
  variant?: "h1" | "h2";
}

export const ThemeText = ({ children, variant, ...rest }: Props) => {
  return (
    <Text
      {...rest}
      style={[
        { color: "white", fontFamily: "SpaceMono" },
        variant === "h1" && globalStyles.mainResult,
        variant === "h2" && globalStyles.subResult,
      ]}
      numberOfLines={4}
      adjustsFontSizeToFit
    >
      {children}
    </Text>
  );
};
