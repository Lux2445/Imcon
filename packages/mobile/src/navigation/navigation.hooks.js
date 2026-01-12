import { useRoute, createNavigationContainerRef, } from '@react-navigation/native';
export const NavigationRef = createNavigationContainerRef();
export function goBackToScreen(targetRoute) {
    let found = false;
    /**
     * Recursively traverses the navigation state to check for the target route.
     * If found, it stops the traversal and performs navigation actions to get there.
     */
    const traverseAndGoBack = (nav) => {
        const state = nav.getState();
        const { routes, index } = state;
        // Get the current route
        const currentRoute = routes[index];
        // If the current route has nested state, traverse into it
        if (currentRoute.state) {
            const nestedNav = {
                ...nav,
                getState: () => currentRoute.state,
            };
            if (traverseAndGoBack(nestedNav)) {
                return true;
            }
        }
        // Go back one level if possible
        if (nav.canGoBack()) {
            nav.goBack();
        }
        // Check if the current route matches the target
        if (currentRoute.name === targetRoute) {
            found = true;
            return true;
        }
        return false;
    };
    // Start traversal from the root navigation
    traverseAndGoBack(NavigationRef);
}
export function navigationSubRoute(name, params) {
    return {
        screen: name,
        params: params,
    };
}
export function useNavigationRouteParams(name) {
    const route = useRoute();
    return route.params;
}
