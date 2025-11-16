// src/api/base44Client.js
export const base44 = {
  auth: {
    async me() {
      // Pretend the user is logged in (local dev)
      return new Promise((resolve) =>
        setTimeout(() => resolve({ id: "u_123", name: "Lennox" }), 300)
      );
    },
    redirectToLogin() {
      // In local dev we don't redirect — just log it
      console.warn("Mock redirectToLogin('/') called");
    },
  },
};