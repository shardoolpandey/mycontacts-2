const express = require("express");
const router = express.Router();
const {
  getContact,
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require("../controllers/mycontactController");
//get all contacts
router.route("/").get(getContacts);

//get single contact by id
router.route("/:id").get(getContact);

//create a new contact
router.route("/").post(createContact);

//update a contact by id
router.route("/:id").put(updateContact);

//delete a contact by id
router.route("/:id").delete(deleteContact);

module.exports = router;
