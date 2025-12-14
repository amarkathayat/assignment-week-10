const catItems = [
  {
    cat_id: 1,
    name: "Misu",
    age: 3,
    filename: null,
  },
  {
    cat_id: 2,
    name: "Kisu",
    age: 5,
    filename: null,
  },
];

const addCat = (cat) => {
  const newCat = {
    cat_id: Date.now(),
    name: cat.name,
    age: cat.age,
    filename: cat.filename ?? null,
  };

  catItems.push(newCat);
  return newCat;
};

export { catItems, addCat };
