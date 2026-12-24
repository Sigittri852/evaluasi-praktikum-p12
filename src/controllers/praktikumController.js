const axios = require('axios');

const getStatus = (req, res) => {
  res.status(200).json({
    status: 'success',
    aplikasi: process.env.APP_NAME,
    arsitektur: 'Modular Routing-Controller dengan Inversion of Control (Express)',
    timestamp: new Date().toISOString()
  });
};

const getExternalUsers = async (req, res) => {
  try {
    const response = await axios.get(process.env.EXTERNAL_API_URL);
    const dataRingkas = response.data.slice(0, 5).map((user) => ({
      id: user.id,
      nama: user.name,
      email: user.email,
      instansi: user.company.name
    }));

    res.status(200).json({
      status: 'success',
      sumber: 'External REST API via Axios Library',
      jumlah: dataRingkas.length,
      data: dataRingkas
    });
  } catch (error) {
    res.status(502).json({
      status: 'error',
      message: 'Gagal mengambil data dari layanan eksternal',
      detail: error.message
    });
  }
};

module.exports = {
  getStatus,
  getExternalUsers
};