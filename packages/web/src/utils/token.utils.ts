export const TokenUtils = {
  set(tokens: string) {
    localStorage.setItem("tokens", tokens)
  },

  get() {
    return localStorage.getItem("tokens")
  },
}
