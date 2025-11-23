const catItems = [
{
cat_id: 9592,
cat_name: "Frank",
weight: 11,
owner: 3609,
filename: "file123",
birthdate: "2021-10-12",
},
{
cat_id: 9590,
cat_name: "Mittens",
weight: 8,
owner: 3602,
filename: "file456",
birthdate: "2021-10-12",
},
];


export const listAllCats = () => catItems;


export const findCatById = (id) => catItems.find((item) => item.cat_id === id);


export const addCat = (cat) => {
const newId = catItems[0].cat_id + 1;
const newCat = { cat_id: newId, ...cat };
catItems.unshift(newCat);
return { cat_id: newId };
};