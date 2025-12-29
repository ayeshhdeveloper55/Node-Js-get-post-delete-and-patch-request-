const express = require("express");
const Joi = require("joi");

const app = express();
app.use(express.json()); 

const PORT = 3000;

let profiles = [
  {
    id: 1,
    name: "Ayesha",
    email: "ayesha@example.com",
    age: 22,
    bio: "Frontend Developer"
  }
];


const profileSchema = Joi.object({
  name: Joi.string().min(3),
  email: Joi.string().email(),
  age: Joi.number().integer().min(1),
  bio: Joi.string().allow("")
});



// **********get all profiles**********
app.get("/profiles", (req, res) => {
  res.json(profiles);
});

// *******get  profile by id***********
app.get("/profiles/:id", (req, res) => {
  const profile = profiles.find(p => p.id === Number(req.params.id));
  if (!profile) return res.status(404).json({ message: "Profile not found" });

  res.json(profile);
});

// ***************** CREATE profile**********
app.post("/profiles", (req, res) => {
  const { error } = profileSchema.requiredKeys(
    "name",
    "email",
    "age"
  ).validate(req.body);

  if (error)
    return res.status(400).json({ error: error.details[0].message });

  const newProfile = {
    id: profiles.length + 1,
    ...req.body
  };

  profiles.push(newProfile);
  res.status(201).json(newProfile);
});

//************ */ UPDATE profile (PATCH)***************
app.patch("/profiles/:id", (req, res) => {
  const profile = profiles.find(p => p.id === Number(req.params.id));
  if (!profile) return res.status(404).json({ message: "Profile not found" });

  const { error } = profileSchema.validate(req.body);
  if (error)
    return res.status(400).json({ error: error.details[0].message });

  Object.assign(profile, req.body);
  res.json(profile);
});
// *************************** DELETE profile********************
app.delete("/profiles/:id", (req, res) => {
  const index = profiles.findIndex(p => p.id === Number(req.params.id));
  if (index === -1)
    return res.status(404).json({ message: "Profile not found" });

  const deletedProfile = profiles.splice(index, 1);
  res.json(deletedProfile[0]);
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
