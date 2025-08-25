
import fs from 'fs/promises';
import chalk from 'chalk';

const CONTACTS_PATH = './data/contacts.json';

// Create data directory and contacts.json if they don't exist
export const cekFile = async () => {
  try {
    await fs.access(CONTACTS_PATH);
  } catch (err) {
    await fs.mkdir('./data', { recursive: true });
    await fs.writeFile(CONTACTS_PATH, '[]', 'utf-8');
  }
};

// Load all contacts from contacts.json
export const loadContact = async () => {
  const contactsJson = await fs.readFile(CONTACTS_PATH, 'utf-8');
  return JSON.parse(contactsJson);
};

// Find a single contact by its ID
export const findContact = async (id) => {
  const contacts = await loadContact();
  return contacts.find(contact => contact.id === parseInt(id));
};

// Save all contacts to contacts.json
const saveContacts = async (contacts) => {
  await fs.writeFile(CONTACTS_PATH, JSON.stringify(contacts, null, 2));
}

// Add a new contact
export const addContact = async (newContactData) => {
  const contacts = await loadContact();
  
  // More robust ID generation
  const newId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1;
  newContactData.id = newId;

  contacts.push(newContactData);
  await saveContacts(contacts);
  console.log(chalk.green('New contact added successfully!'));
};

// Update an existing contact
export const updateContact = async (updatedContactData) => {
    const contacts = await loadContact();
    const index = contacts.findIndex(contact => contact.id === parseInt(updatedContactData.id));

    if (index !== -1) {
        // Preserve original id
        contacts[index] = { ...updatedContactData, id: parseInt(updatedContactData.id) };
        await saveContacts(contacts);
        console.log(chalk.green(`Contact with ID ${updatedContactData.id} updated successfully!`));
    } else {
        console.log(chalk.red(`Contact with ID ${updatedContactData.id} not found.`));
    }
};


// Delete a contact by its ID
export const deleteContact = async (id) => {
  let contacts = await loadContact();
  const initialLength = contacts.length;
  contacts = contacts.filter(contact => contact.id !== parseInt(id));

  if (contacts.length < initialLength) {
    await saveContacts(contacts);
    console.log(chalk.green(`Contact with ID ${id} deleted successfully!`));
    return true; // Deletion successful
  } else {
    console.log(chalk.red(`Contact with ID ${id} not found for deletion.`));
    return false; // Deletion failed
  }
};
