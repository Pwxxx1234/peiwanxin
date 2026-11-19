-- 裴婉欣的数据库记录
-- 时间：2026-11-19

CREATE DATABASE IF NOT EXISTS peiwanxin_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 科技新闻表（创建时间：2026-11-19）
CREATE TABLE IF NOT EXISTS peiwanxin_news (
  peiwanxin_id INT AUTO_INCREMENT PRIMARY KEY,
  peiwanxin_title VARCHAR(200) NOT NULL,
  peiwanxin_summary VARCHAR(500) NOT NULL,
  peiwanxin_source VARCHAR(100) NOT NULL,
  peiwanxin_publish_time DATETIME NOT NULL,
  peiwanxin_image_url VARCHAR(500) DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 测试数据 8 条
INSERT INTO peiwanxin_news (peiwanxin_title, peiwanxin_summary, peiwanxin_source, peiwanxin_publish_time, peiwanxin_image_url) VALUES
('英伟达发布新一代 RTX 5090 显卡 性能提升超 60%', '英伟达于今日正式发布了基于 Blackwell 架构的新一代消费级旗舰显卡 RTX 5090，相较上一代 RTX 4090 在光线追踪渲染性能上提升超过 60%，售价从 1999 美元起。', '极客公园', '2026-11-18 09:30:00', ''),
('OpenAI 推出 Sora 2 模型 视频生成质量再突破', 'OpenAI 发布了 Sora 视频生成模型的升级版 Sora 2，支持最长 60 秒 4K 分辨率视频生成，画面真实度大幅提升，并新增了语音同步和镜头运动控制功能。', '36氪', '2026-11-17 14:20:00', ''),
('苹果 iPhone 17 Pro 首发搭载自研 A19 芯片', '苹果秋季发布会正式推出 iPhone 17 Pro 系列，首次搭载 3nm 工艺制造的 A19 Bionic 芯片，AI 算力达到 38 TOPS，是 A18 的 2.5 倍。', '虎嗅网', '2026-11-16 20:05:00', ''),
('华为鸿蒙 6.0 正式推送 全场景互联体验升级', '华为今日开始向全球 120 款设备推送鸿蒙 HarmonyOS 6.0 正式版，新增分布式 AI 助手、跨设备无缝流转、隐私计算 2.0 等 100 余项新特性。', 'IT之家', '2026-11-15 10:15:00', ''),
('Google DeepMind 发布 Gemini 4 多模态大模型', 'Google DeepMind 发布了全新一代多模态大模型 Gemini 4，在 100 多项国际基准测试中全面超越 GPT-5，特别是在科学推理和数学证明领域实现突破。', '量子位', '2026-11-14 16:40:00', ''),
('台积电 N1P 工艺量产 3nm 良率提升至 95%', '台积电宣布基于第二代 3nm 工艺 N1P 已实现量产，良率提升至 95%，同时功耗降低 12%，预计 2027 年 N2 全环绕栅极工艺将投入试产。', '半导体行业观察', '2026-11-13 11:00:00', ''),
('SpaceX 星舰第 15 次试飞成功回收助推器', 'SpaceX 星舰完成第 15 次综合飞行测试，一级助推器在墨西哥湾海面成功完成定点回收，二级飞船也按计划返回并溅落，全流程零事故。', '澎湃新闻', '2026-11-12 22:30:00', ''),
('特斯拉 Robotaxi 将于下月在上海开放试运行', '特斯拉宣布其完全无人驾驶出租车 Robotaxi 将于 2026 年 12 月在上海浦东率先开放商业试运行，初期投放 100 辆，用户可通过 APP 呼叫。', '界面新闻', '2026-11-11 08:00:00', '');

---

-- 2026-11-19 图文列表模块建表与测试数据

CREATE TABLE IF NOT EXISTS peiwanxin_images (
  peiwanxin_id INT AUTO_INCREMENT PRIMARY KEY,
  peiwanxin_title VARCHAR(200) NOT NULL,
  peiwanxin_image_url VARCHAR(500) NOT NULL,
  peiwanxin_desc VARCHAR(500) NOT NULL,
  peiwanxin_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO peiwanxin_images (peiwanxin_title, peiwanxin_image_url, peiwanxin_desc) VALUES
('富士山下的樱花绽放', 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800', '日本静冈县富士山脚下，春天樱花盛开的绝美景象，粉白色的樱花瓣随风飘落。'),
('城市夜景霓虹闪烁', 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800', '繁华都市的夜晚，高楼大厦被霓虹灯点亮，车流如织，展现现代城市的活力。'),
('深海珊瑚礁生态', 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800', '色彩斑斓的海底世界，珊瑚礁与热带鱼群构成美丽的生态景观。'),
('星空下的沙漠露营', 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=800', '撒哈拉沙漠夜晚，银河铺满天际，帐篷前的篝火映照着无尽的沙丘。'),
('冬日雪山日出', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', '清晨第一缕阳光洒在雪山之巅，金色的光芒与白雪形成强烈对比。'),
('秋天的金色银杏林', 'https://images.unsplash.com/photo-1507371341162-763b5e419408?w=800', '北京钓鱼台的银杏大道，秋天一到整片金黄，落叶铺满地面如金色地毯。'),
('热带雨林秘境', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', '亚马逊雨林深处，茂密的树冠遮天蔽日，阳光从缝隙中穿透而下，生机勃勃。'),
('极光闪耀北极天空', 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800', '挪威特罗姆瑟的夜晚，绿色和紫色的极光在北极圈的天空中舞动，奇幻壮丽。');
