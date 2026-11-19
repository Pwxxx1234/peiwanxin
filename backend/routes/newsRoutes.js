/*
 * 姓名：裴婉欣 | 学号：240010101030 | 时间：2026-11-19 | 大模型：Trae AI
 */

const express = require('express');
const peiwanxin_router = express.Router();
const peiwanxin_newsController = require('../controllers/newsController');

peiwanxin_router.get('/', peiwanxin_newsController.peiwanxin_listNews);
peiwanxin_router.get('/:id', peiwanxin_newsController.peiwanxin_getNews);
peiwanxin_router.post('/', peiwanxin_newsController.peiwanxin_createNews);
peiwanxin_router.put('/:id', peiwanxin_newsController.peiwanxin_updateNews);
peiwanxin_router.delete('/:id', peiwanxin_newsController.peiwanxin_deleteNews);

module.exports = peiwanxin_router;
