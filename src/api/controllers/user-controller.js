import { listAllUsers, findUserById, addUser } from "../models/user-model.js";


export const getUsers = (req, res) => {
res.json(listAllUsers());
};


export const getUserById = (req, res) => {
const id = Number(req.params.id);
const user = findUserById(id);
user ? res.json(user) : res.sendStatus(404);
};


export const postUser = (req, res) => {
const result = addUser(req.body);
result.user_id
? res.status(201).json({ message: "New user added.", result })
: res.sendStatus(400);
};


export const putUser = (req, res) => {
res.json({ message: "User item updated." });
};


export const deleteUser = (req, res) => {
res.json({ message: "User item deleted." });
};