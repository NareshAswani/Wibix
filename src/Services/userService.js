
const updateUser = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: {
            ...data,
            updatedAt: new Date().toISOString(),
          },
        });
      }, 1000);
    });
  };
  export default updateUser;
  