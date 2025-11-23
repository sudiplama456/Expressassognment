import { listAllCats, findCatById, addCat } from "../models/cat-model.js";

export const getCats = (req, res) => {
  res.json(listAllCats());
};

export const getCatById = (req, res) => {
  const id = Number(req.params.id);
  const cat = findCatById(id);
  cat ? res.json(cat) : res.sendStatus(404);
};

export const postCat = (req, res) => {
  const result = addCat(req.body);
  if (result.cat_id) {
    // Get the newly added cat by its ID
    const newCat = findCatById(result.cat_id);
    res.status(201).json({ 
      message: "New cat added.", 
      cat: newCat
    });
  } else {
    res.sendStatus(400);
  }
};

export const putCat = (req, res) => {
  res.json({ message: "Cat item updated." });
};

export const deleteCat = (req, res) => {
  res.json({ message: "Cat item deleted." });
};
