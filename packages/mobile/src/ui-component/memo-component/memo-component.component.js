import { memo, } from 'react';
export function memoComponent(name, Component, propsAreEqual) {
    const memoComponent = memo(Component, propsAreEqual);
    memoComponent.displayName = name;
    return memoComponent;
}
