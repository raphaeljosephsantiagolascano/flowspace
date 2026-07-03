import React, { useRef } from 'react';
import { Animated, Pressable, PressableProps, ViewStyle, StyleProp, GestureResponderEvent } from 'react-native';

interface TapProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  /** scale on press (default 0.97, matching the prototype's .fs-tap:active) */
  scale?: number;
  children?: React.ReactNode;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

/**
 * Pressable that gently scales down on press — the RN analog of `.fs-tap`.
 * The style (including layout props like `flex`) is applied to the pressable
 * itself so it participates correctly in the parent's flex layout.
 */
export function Tap({ style, scale = 0.97, onPressIn, onPressOut, children, ...rest }: TapProps) {
  const anim = useRef(new Animated.Value(1)).current;

  const handleIn = (e: GestureResponderEvent) => {
    Animated.spring(anim, { toValue: scale, useNativeDriver: true, speed: 40, bounciness: 0 }).start();
    onPressIn?.(e);
  };
  const handleOut = (e: GestureResponderEvent) => {
    Animated.spring(anim, { toValue: 1, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
    onPressOut?.(e);
  };

  return (
    <AnimatedPressable onPressIn={handleIn} onPressOut={handleOut} style={[style, { transform: [{ scale: anim }] }]} {...rest}>
      {children}
    </AnimatedPressable>
  );
}
