//@desc GET all contacts
//@route GET /api/contacts

const getContacts = (req, res) => {
  res.status(200).json({ message: "Get all contacts" });
};

//@desc GET a single contact
//@route GET /api/contacts/:id

const getContact = (req, res) => {
  res.status(200).json({ message: `Get contact with id ${req.params.id}` });
};

//@desc CREATE a new contact
//@route POST /api/contacts

const createContact = (req, res) => {
  res.status(201).json({ message: "Create a new contact" });
};

//@desc UPDATE a contact
//@route PUT /api/contacts/:id

const updateContact = (req, res) => {
  res.status(200).json({ message: `Update contact with id ${req.params.id}` });
};

//@desc DELETE a contact
//@route DELETE /api/contacts/:id
const deleteContact = (req, res) => {
  res.status(200).json({ message: `Delete contact with id ${req.params.id}` });
};
module.exports = {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
