export const fakeAuthAPI = {
    signup: async (userData) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (userData.email === "taken@example.com") {
            reject({ message: "Email already registered" });
          } else {
            const generatedUserId = `${userData.firstName?.toLowerCase() || "user"}@123`;
            resolve({ success: true, userId: generatedUserId });
          }
        }, 1000);
      });
    }
  };
  