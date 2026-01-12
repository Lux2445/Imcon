import { useMemo } from 'react';
import React from 'react';
import Animated from 'react-native-reanimated';
import { AppConfig } from '../../app/app-config';
import { useStyle } from './app-safe-area-view.styles.module';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
export function AppSafeAreaView({ children, style, edges, }) {
    // ---------------------------------------------------------------------------
    // variables
    // ---------------------------------------------------------------------------
    const styles = useStyle();
    const insets = useSafeAreaInsets();
    const childMemoized = useMemo(() => children, [children]);
    const padding = {
        paddingTop: AppConfig.isTablet || edges?.top === 'off' ? 0 : insets.top,
        paddingBottom: edges?.bottomOff ? 0 : insets.bottom,
        paddingLeft: edges?.left === 'off' ? 0 : insets.left,
        paddingRight: edges?.right === 'off' ? 0 : insets.right,
    };
    // ---------------------------------------------------------------------------
    return (React.createElement(Animated.View, { style: [styles.wrapper, padding, style] }, childMemoized));
}
