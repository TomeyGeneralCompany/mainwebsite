export const client = {
  auth: {
    login() {
      window.location.href = import.meta.env.BASE_URL || '/';
    },
  },
};
