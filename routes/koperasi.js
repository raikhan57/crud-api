const express = require('express');
const router = express.Router();
const {koperasi, getnextId} = require('../data/data_koperasi');

//GET all koperasi
router.get('/', (req, res) => {
    res.json({
        success: true,
        total: koperasi.length,
        data: koperasi
    });
})

//GET satu koperasi by id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const kpr = koperasi.find(k => k.id === id)

    if(!kpr) {
        return res.status(404).json({
            success: false,
            message: 'Koperasi tidak ditemukan'
        })
    }
    res.json({
        success: true,
        data: kpr
    })
})

//POST tambah koperasi baru
router.post('/', (req, res) => {
    const {nama, alamat, telepon} = req.body

    //validasi sederhana
    if(!nama || !alamat || !telepon) {
        return res.status(400).json({
            success: false,
            message: 'Nama, alamat, dan telepon wajib diisi'
        })
    }
    const kprBaru = {
        id: getnextId(),
        nama,
        alamat,
        telepon 
    }

    koperasi.push(kprBaru)
    res.status(201).json({
        success: true,
        message: 'Koperasi berhasil ditambahkan',
        data: kprBaru
    })
})

//PUT update koperasi by id
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const kprIndex = koperasi.findIndex(k => k.id === id)

    if(kprIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Koperasi tidak ditemukan'
        })
    }

    const {nama, alamat, telepon} = req.body

    //partiaal update
    if(nama) koperasi[kprIndex].nama = nama
    if(alamat) koperasi[kprIndex].alamat = alamat
    if(telepon) koperasi[kprIndex].telepon = telepon

    res.json({
        success: true,
        message: 'Koperasi berhasil diupdate',
        data: koperasi[kprIndex]
    })
})

//DELETE koperasi by id
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const kprIndex = koperasi.findIndex(k => k.id === id)

    if(kprIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Koperasi tidak ditemukan'
        })
    }

    const deletedKpr = koperasi.splice(kprIndex, 1)

    res.json({
        success: true,
        message: 'Koperasi berhasil dihapus',
        data: deletedKpr[0]
    })
})

module.exports = router;