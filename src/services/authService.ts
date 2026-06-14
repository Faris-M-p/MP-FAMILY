export interface LoginPayload {
  email: string;
  password: string;
}

export const login = async (payload: LoginPayload) => {
  // FUTURE API CALL
  /*
  return api.post("/auth/login", payload);
  */
  return {
    token: "mock-token",
    user: {
      id: "u1",
      name: "Family Admin",
      email: payload.email,
    },
  };
};

export const logout = async () => {
  // FUTURE API CALL
  /*
  return api.post("/auth/logout");
  */
  return true;
};
