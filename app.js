
import express from 'express';
import {
  loadContact,
  findContact,
  addContact,
  cekFile,
  deleteContact,
  updateContact
} from './utils/contact.js';

const PORT = 3000;
const app = express();

// Ensure data file exists before starting the server
(async () => {
  await cekFile();
})();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.render('index', {
    header: 'Selamat Datang di halaman Home Page',
    subheader: 'Selamat datang di website sederhana dengan Node.js + Express.js + EJS',
    judul: 'Halaman Utama',
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    header: 'Ini adalah Halaman About',
    subheader: 'Selamat datang di website sederhana dengan Node.js + Express.js + EJS',
    judul: 'Halaman About',
  });
});

app.get('/contact', async (req, res) => {
  const contacts = await loadContact();
  const { msg } = req.query;
  res.render('contact', {
    judul: 'Halaman Contact',
    contacts,
    msg,
  });
});

app.get('/contact/add-contact', (req, res) => {
  res.render('add-contact', { judul: 'Tambah Kontak' });
});

app.post('/contact', async (req, res) => {
  await addContact(req.body);
  res.redirect('/contact?msg=add-success');
});

app.post('/contact/delete/:id', async (req, res) => {
    const { id } = req.params;
    const success = await deleteContact(id);
    if (success) {
        res.redirect('/contact?msg=delete-success');
    } else {
        res.redirect('/contact?msg=delete-failed');
    }
});

app.get('/contact/edit/:id', async (req, res) => {
    const { id } = req.params;
    const contact = await findContact(id);
    res.render('edit-contact', { 
        judul: 'Ubah Kontak', 
        contact 
    });
});

app.post('/contact/update', async (req, res) => {
    await updateContact(req.body);
    res.redirect('/contact?msg=update-success');
});

app.get('/contact/detail/:id', async (req, res) => {
  const { id } = req.params;
  const targetContact = await findContact(id);
  res.render('detail', { 
    judul: 'Halaman Detail', 
    targetContact 
  });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
