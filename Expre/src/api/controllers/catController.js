import { catItems, addCat } from "../models/catModel.js";

const catListGet = (req, res) => {
  res.json(catItems);
};

const catGet = (req, res) => {
  const id = Number(req.params.id);
  const cat = catItems.find((item) => item.cat_id === id);
  res.json(cat);
};

const catPost = (req, res) => {
  console.log(req.body);
  console.log(req.file);

  const newCat = {
    cat_id: Date.now(),
    name: req.body.name,
    age: req.body.age,
    filename: req.file ? req.file.filename : null,
  };

  addCat(newCat);
  res.status(201).json(newCat);
};

const catPut = (req, res) => {
  res.json({ message: "Cat item updated." });
};

const catDelete = (req, res) => {
  res.json({ message: "Cat item deleted." });
};

export {
  catListGet,
  catGet,
  catPost,
  catPut,
  catDelete,
};
