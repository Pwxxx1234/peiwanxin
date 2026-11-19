# 裴婉欣的接口文档

| 接口路径 | HTTP 方法 | 请求参数 | 响应格式 | 修改时间 |
|---------|----------|---------|---------|---------|
| /api/health | GET | 无 | {"code":0,"msg":"服务运行正常","data":{"time":"..."}} | 2026-11-19 |
| /api/db-test | POST | {"user":"root","password":"root","host":"localhost","database":"peiwanxin_db"} | 成功：{"code":0,"msg":"数据库连接成功","data":{"user":"root","host":"localhost","database":"peiwanxin_db","version":"9.1.0","test":1}}；失败：{"code":1,"msg":"数据库连接失败：...","data":null} | 2026-11-19 |
| /api/news | GET | 无 | {"code":0,"msg":"获取新闻列表成功","data":[{"peiwanxin_id":1,"peiwanxin_title":"...","peiwanxin_summary":"...","peiwanxin_source":"极客公园","peiwanxin_publish_time":"2026-11-18 09:30:00","peiwanxin_image_url":""},...]} | 2026-11-19 |
| /api/news/:id | GET | id（URL 参数） | {"code":0,"msg":"获取新闻详情成功","data":{单条新闻对象}} | 2026-11-19 |
| /api/news | POST | {"peiwanxin_title":"...","peiwanxin_summary":"...","peiwanxin_source":"...","peiwanxin_publish_time":"...","peiwanxin_image_url":""} | {"code":0,"msg":"新增新闻成功","data":{"peiwanxin_id":新ID}} | 2026-11-19 |
| /api/news/:id | PUT | 同 POST | {"code":0,"msg":"更新新闻成功","data":null} | 2026-11-19 |
| /api/news/:id | DELETE | id（URL 参数） | {"code":0,"msg":"删除新闻成功","data":null} | 2026-11-19 |

---

## 图文列表接口（/api/images）

| 接口路径 | HTTP 方法 | 功能 |
|---------|----------|------|
| /api/images | GET | 获取图文列表 |
| /api/images/:id | GET | 获取单条图文详情 |
| /api/images | POST | 新增图文 |
| /api/images/:id | PUT | 更新图文 |
| /api/images/:id | DELETE | 删除图文 |

### GET /api/images
- **请求参数**：无
- **响应格式**：
`json
{
  "code": 0,
  "msg": "获取图文列表成功",
  "data": [
    {
      "peiwanxin_id": 1,
      "peiwanxin_title": "富士山下的樱花绽放",
      "peiwanxin_image_url": "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800",
      "peiwanxin_desc": "日本静冈县富士山脚下，春天樱花盛开的绝美景象...",
      "peiwanxin_created_at": "2026-11-19T12:00:00.000Z"
    }
  ]
}
`

### POST /api/images
- **请求参数**：
`json
{
  "peiwanxin_title": "标题",
  "peiwanxin_image_url": "图片URL",
  "peiwanxin_desc": "简介"
}
`
- **响应格式**：{ "code": 0, "msg": "新增图文成功", "data": { "peiwanxin_id": 9 } }

修改时间：2026-11-19
