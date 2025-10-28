import React, { useMemo } from "react"
import { Pressable, StyleSheet } from "react-native"
import Animated, {
  Extrapolate,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated"
import type { BottomSheetBackdropProps } from "@gorhom/bottom-sheet"

type CustomBackdropProps = BottomSheetBackdropProps & {
  onPress?: () => void
}

export const CustomBackdrop = ({
  animatedIndex,
  style,
  onPress,
}: CustomBackdropProps) => {
  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      animatedIndex.value,
      [-1, 0],
      [0, 0.5],
      Extrapolate.CLAMP
    ),
  }))

  const containerStyle = useMemo(
    () => [
      style,
      {
        backgroundColor: "#000000",
      },
      containerAnimatedStyle,
    ],
    [style, containerAnimatedStyle]
  )

  return (
    <Animated.View style={containerStyle}>
      <Pressable onPress={onPress} style={StyleSheet.absoluteFill} />
    </Animated.View>
  )
}
