const axios = require('axios');

// Handler 1: Status sistem & demonstrasi dotenv
const getStatus = (req, res) => {
  res.status(200).json({
    status: 'success',
    aplikasi: process.env.APP_NAME || 'Sistem Akademik Modular - USINDO',
    arsitektur: 'Modular Routing-Controller dengan Inversion of Control (Express)',
    timestamp: new Date().toISOString()
  });
};

// Handler 2: Kode pengembang secara aktif memanggil library Axios
const getExternalUsers = async (req, res) => {
  try {
    const apiUrl = process.env.EXTERNAL_API_URL || 'https://jsonplaceholder.typicode.com/users';
    const response = await axios.get(apiUrl);
    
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