/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

const express = require('express');
const peiwanxin_router = express.Router();
const peiwanxin_imageController = require('../controllers/imageController');

peiwanxin_router.get('/', peiwanxin_imageController.peiwanxin_listImages);
peiwanxin_router.get('/:id', peiwanxin_imageController.peiwanxin_getImage);
peiwanxin_router.post('/', peiwanxin_imageController.peiwanxin_createImage);
peiwanxin_router.put('/:id', peiwanxin_imageController.peiwanxin_updateImage);
peiwanxin_router.delete('/:id', peiwanxin_imageController.peiwanxin_deleteImage);

module.exports = peiwanxin_router;
