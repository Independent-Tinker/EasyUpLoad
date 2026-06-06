const movieBtn = document.getElementById('movieBtn');
const seriesBtn = document.getElementById('seriesBtn');
const fileInput = document.getElementById('fileInput');
const uploadTypeInput = document.getElementById('uploadType');
const message = document.getElementById('message');
const uploadForm = document.getElementById('uploadForm');

const showMessage = (text, isError = false) => {
  message.textContent = text;
  message.className = isError ? 'message error' : 'message success';
};

const startUpload = (type) => {
  uploadTypeInput.value = type;
  fileInput.click();
};

movieBtn.addEventListener('click', () => startUpload('movie'));
seriesBtn.addEventListener('click', () => startUpload('series'));

fileInput.addEventListener('change', async () => {
  if (!fileInput.files.length) {
    return;
  }

  const formData = new FormData();
  formData.append('uploadType', uploadTypeInput.value);
  for (const file of fileInput.files) {
    formData.append('files', file);
  }

  showMessage('Uploading files...');

  try {
    const response = await fetch('/upload', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      throw new Error(data.message || 'Upload failed');
    }

    showMessage(data.message);
  } catch (error) {
    showMessage(error.message || 'Upload error', true);
  } finally {
    fileInput.value = '';
  }
});
