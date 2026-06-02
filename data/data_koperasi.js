//data sementara
//pengganti database
let koperasi = [
    {
        id: 1,
        nama: "Koperasi Merah Putih",
        alamat: "Jl. Merdeka No. 123",
        telepon: "081234567890"
    },
    {
        id: 2,
        nama: "Koperasi Prabowo",
        alamat: "Jl. Sudirman No. 456",
        telepon: "081234567891"
    }
]

//untuk auto increment id baru
let nextId = 3

module.exports = {koperasi, getnextId: () => nextId++}
