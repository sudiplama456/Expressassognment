const userItems = [
{
user_id: 3609,
name: "John Doe",
username: "johndoe",
email: "john@metropolia.fi",
role: "user",
password: "password",
},
{
user_id: 3610,
name: "Jane Smith",
username: "janesmith",
email: "jane@metropolia.fi",
role: "admin",
password: "adminpass",
},
];


export const listAllUsers = () => userItems;


export const findUserById = (id) => userItems.find((item) => item.user_id === id);


export const addUser = (user) => {
const newId = userItems[0].user_id + 1;
const newUser = { user_id: newId, ...user };
userItems.unshift(newUser);
return { user_id: newId };
};