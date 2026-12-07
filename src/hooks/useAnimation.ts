import { useState } from "react";
import { Animated, Easing } from "react-native";

export const useAnimation = () => {
    const [animatedOpacity] = useState(() => new Animated.Value(0));
    const [animatedTop] = useState(() => new Animated.Value(0));

    const fadeIn = ({ duration = 300, toValue = 1, useNativeDriver = true, easing = Easing.linear }) => {
        Animated.timing(animatedOpacity, {
            toValue: toValue,
            duration: duration,
            useNativeDriver: useNativeDriver,
            easing: easing
        }).start();
        startMovingTopPosition({ duration: duration, useNativeDriver: useNativeDriver, easing: easing });
    }
    const fadeOut = ({ duration = 300, useNativeDriver = true, easing = Easing.ease } = {}) => {
        Animated.timing(animatedOpacity, {
            toValue: 0,
            duration: duration,
            useNativeDriver: useNativeDriver,
            easing: easing
        }).start();

        Animated.timing(animatedTop, {
            toValue: -100,
            duration: duration,
            useNativeDriver: useNativeDriver,
            easing: easing
            /* }).start(() => animatedTop.setValue(-100)); */
        }).start();
    }

    const startMovingTopPosition = ({ initialValue = -100, duration = 700, useNativeDriver = true, easing = Easing.ease } = {}) => {
        animatedTop.setValue(initialValue);
        Animated.timing(animatedTop, {
            toValue: 0,
            duration: duration,
            useNativeDriver: useNativeDriver,
            easing: easing
        }).start();
    }
    return {
        animatedOpacity,
        animatedTop,
        fadeIn,
        fadeOut,
        startMovingTopPosition
    }
}
