import AsyncStorage from "@react-native-async-storage/async-storage";
export const TokenUtils = {
    set(tokens) {
        AsyncStorage.setItem("tokens", tokens);
    },
    get() {
        return AsyncStorage.getItem("tokens");
    },
};
