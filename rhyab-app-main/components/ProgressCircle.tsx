// components/ProgressCircle.tsx
import { Colors } from "@/constants/theme";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";

type Props = {
  size?: number;
  strokeWidth?: number;
  progress: number; // 0-100
  strokeColor?: string;
  iconColor?: string;
  icon?: string;
  label?: string;
  valueText?: string;
  valueColor?: string;
  valueFontSize?: number;
  valueLineHeight?: number;
  labelIcon?: string;
  labelIconColor?: string;
};

export default function ProgressCircle({
  size = 140,
  strokeWidth = 8,
  progress,
  strokeColor,
  iconColor,
  icon,
  label,
  valueText,
  valueColor,
  valueFontSize,
  valueLineHeight,
  labelIcon,
  labelIconColor,
}: Props) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * progress) / 100;

  return (
    <View style={{ alignItems: "center" }}>
      <View>
        <Svg width={size} height={size}>
          {/* Ytre transparent sirkel */}
          <Circle
            opacity="0.0"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Indre hvit sirkel */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius - strokeWidth / 2} // litt mindre, for å vise ytre stroke
            fill={Colors.white}
          />
          {/* Blå progresjon */}
          <Circle
            stroke={strokeColor ?? Colors.primary}
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform={`rotate(90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        {/* Prosent og ikon midt i sirkelen */}
        <View
          style={{
            position: "absolute",
            width: size,
            height: size,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon ? (
            <MaterialCommunityIcons
              name={icon as any}
              size={36}
              color={iconColor ?? strokeColor ?? Colors.primary}
            />
          ) : null}
          <Text
            style={{
              fontSize: valueFontSize ?? 22,
              lineHeight: valueLineHeight,
              fontWeight: "bold",
              color: valueColor ?? Colors.primary,
              marginTop: icon ? 4 : 0,
              textAlign: "center",
            }}
          >
            {valueText ?? `${progress}%`}
          </Text>
        </View>
      </View>
      {/* Label under */}
      {label ? (
        <View
          style={{
            marginTop: 12,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text style={{ color: Colors.white, fontSize: 18 }}>{label}</Text>
          {labelIcon ? (
            <MaterialCommunityIcons
              name={labelIcon as any}
              size={18}
              color={labelIconColor ?? Colors.white}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}
