const userItems = [
  {
    user_id: 3609,
    name: "Amar Kathayat",
    username: "amark",
    email: "amar.kathayat@metropolia.fi",
    role: "admin",
    password: "password",
  },
  {
    user_id: 3610,
    name: "Test User",
    username: "testuser",
    email: "test@metropolia.fi",
    role: "user",
    password: "test123",
  },
];

const getAllUsers = () => userItems;

const getUserById = (id) =>
  userItems.find((user) => user.user_id === id);

const addUser = (user) => {
  const newUser = {
    user_id: Date.now(),
    ...user,
  };
  userItems.push(newUser);
  return newUser;
};

export { userItems, getAllUsers, getUserById, addUser };
