import React, { useRef } from 'react';
import { Animated, Pressable } from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/** Button that dips slightly while it is held. */
export default function PressableScale({ style, children, ...props }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (value) =>
    Animated.spring(scale, { toValue: value, speed: 40, bounciness: 4, useNativeDriver: true }).start();

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...props}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      style={[style, { transform: [{ scale }] }]}
    >
      {children}
    </AnimatedPressable>
  );
}
