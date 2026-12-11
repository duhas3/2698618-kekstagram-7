import { getData } from './api.js';
import { renderGallery } from './gallery.js';
import { initUploadForm } from './form.js';
import { showAlert } from './message.js';

initUploadForm();

getData()
  .then((pictures) => {
    renderGallery(pictures);
  })
  .catch((err) => {
    showAlert(err.message);
  });
