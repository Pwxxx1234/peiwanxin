# AI 新闻列表 - 数据库设计文档

## Supabase 连接配置

请在 Supabase Dashboard 获取以下信息并填入 `frontend/js/config.js`：

```
SUPABASE_URL: https://YOUR-PROJECT-REF.supabase.co
SUPABASE_ANON_KEY: YOUR-ANON-KEY
```

## 数据表结构

### 表名: `ai_news`

| 字段名 | 类型 | 约束 | 说明 |
|--------|------|------|------|
| id | bigint | PRIMARY KEY, GENERATED ALWAYS AS IDENTITY | 主键，自增 |
| title | varchar(200) | NOT NULL | 新闻标题 |
| summary | text | NOT NULL | 新闻摘要 |
| content | text | NOT NULL | 新闻正文内容 |
| category | varchar(50) | NOT NULL | 分类（如：大模型、AI应用、AI研究、行业动态） |
| author | varchar(100) | NOT NULL | 作者/来源 |
| image_url | varchar(500) | | 封面图片URL |
| tags | varchar(500) | | 标签，逗号分隔 |
| view_count | integer | DEFAULT 0 | 浏览次数 |
| is_published | boolean | DEFAULT true | 是否发布 |
| created_at | timestamptz | DEFAULT now() | 创建时间 |
| updated_at | timestamptz | DEFAULT now() | 更新时间 |

## 建表 SQL

在 Supabase SQL Editor 中执行以下 SQL：

```sql
CREATE TABLE ai_news (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    author VARCHAR(100) NOT NULL,
    image_url VARCHAR(500),
    tags VARCHAR(500),
    view_count INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_ai_news_category ON ai_news(category);
CREATE INDEX idx_ai_news_created_at ON ai_news(created_at DESC);
CREATE INDEX idx_ai_news_is_published ON ai_news(is_published);
```

## 插入 20 条模拟数据 SQL

在 Supabase SQL Editor 中执行以下 SQL：

```sql
INSERT INTO ai_news (title, summary, content, category, author, image_url, tags, view_count, is_published, created_at) VALUES
('GPT-5 正式发布：多模态能力再升级', 'OpenAI 今日正式发布 GPT-5，在推理能力、多模态理解和代码生成方面均有显著提升。', '经过长达两年的研发，OpenAI 终于在今日发布了 GPT-5 模型。新模型在多项基准测试中取得了突破性进展，特别是在复杂数学推理、逻辑分析和多模态内容理解方面。GPT-5 支持文本、图像、音频和视频的统一处理，能够理解并生成多种模态的内容。据 OpenAI 官方介绍，GPT-5 的参数规模达到了万亿级别，训练数据覆盖了截至 2025 年中期的互联网公开信息。', '大模型', '科技前沿', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 'GPT-5,OpenAI,大模型', 15420, true, '2026-11-20 09:00:00+00'),
('谷歌 DeepMind 发布 Gemini 3', '谷歌 DeepMind 团队发布 Gemini 3 系列模型，在科学计算领域取得重大突破。', '谷歌 DeepMind 正式推出了 Gemini 3 系列模型，包含 Ultra、Pro 和 Nano 三个版本。该系列模型在蛋白质结构预测、气候模拟和量子化学计算等科学领域展现出卓越能力。特别是在 CASP 蛋白质结构预测竞赛中，Gemini 3 Ultra 的表现超越了所有对手，达到了原子级精度。', '大模型', 'Google 官方博客', 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800', 'Gemini,DeepMind,谷歌,科学AI', 12890, true, '2026-11-18 14:30:00+00'),
('AI 辅助药物研发：首次完成临床验证', '一款由 AI 辅助研发的抗癌药物正式进入三期临床试验，AI 在医药领域的应用取得里程碑式进展。', '一家生物医药公司宣布，其与 AI 制药平台合作研发的靶向抗癌药物已通过二期临床试验，正式进入三期。这款药物的分子设计、靶点筛选和优化过程全部由 AI 完成，研发周期比传统方法缩短了 60%。这标志着 AI 在药物研发领域从实验室走向真正的临床应用。', 'AI应用', '健康科技周刊', 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800', 'AI制药,医疗,临床试验', 23150, true, '2026-11-22 10:15:00+00'),
('斯坦福发布 AI 指数 2026 报告', '斯坦福大学人工智能研究所发布《AI 指数 2026》年度报告，全面解读 AI 领域最新进展。', '斯坦福 AI 指数 2026 报告今日正式发布。报告显示，全球 AI 投资在 2025 年达到了创纪录的 5200 亿美元，生成式 AI 的市场规模突破了 3000 亿美元。报告还指出，AI 模型的训练效率在过去一年提升了 10 倍，推理成本降低了 80%。', '行业动态', '斯坦福 AI Lab', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'AI指数,斯坦福,年度报告', 18760, true, '2026-11-24 08:00:00+00'),
('自动驾驶 L4 级别首次实现量产', '小鹏汽车宣布其最新车型实现 L4 级别自动驾驶量产，成为全球首家。', '小鹏汽车今日宣布，其全新旗舰车型将搭载最新一代自动驾驶系统，实现 L4 级别的自动驾驶能力。该系统基于自研的 AI 大模型，能够处理复杂的城市场景，包括无保护左转、行人避让和动态障碍物预测。据介绍，该车型预计于 2027 年第一季度正式上市。', 'AI应用', '汽车观察家', 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800', '自动驾驶,L4,小鹏,智驾', 31200, true, '2026-11-23 16:45:00+00'),
('开源大模型 Llama 4 发布', 'Meta 发布 Llama 4 系列开源大模型，提供从 7B 到 405B 的完整选择。', 'Meta 公司正式发布了 Llama 4 系列开源大模型。该系列包含四个不同规格的模型：Llama 4 7B、13B、70B 和 405B。所有模型均采用 Apache 2.0 许可，可免费用于商业用途。Llama 4 在代码生成、数学推理和多语言理解方面相比上一代有 30% 以上的提升。', '大模型', 'Meta AI', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', 'Llama,开源,Meta', 27450, true, '2026-11-19 11:20:00+00'),
('AI 实时翻译准确率突破 98%', '欧盟神经机器翻译系统实现 98.2% 的翻译准确率，AI 翻译质量已接近人工水平。', '欧盟委员会发布的最新测试报告显示，其基于 Transformer 架构的 AI 翻译系统在欧盟 24 种官方语言的互译中，平均准确率达到 98.2%，在主流语言对上甚至超过了专业翻译人员的平均水平。该系统已在欧盟所有官方文件处理中全面部署。', 'AI研究', '欧盟 AI 实验室', 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800', 'AI翻译,Transformer,NLP', 9870, true, '2026-11-21 13:00:00+00'),
('字节跳动推出豆包大模型 Pro', '字节跳动发布豆包大模型 Pro 版本，在中文理解和生成方面达到业界领先水平。', '字节跳动旗下的 AI 实验室今日推出豆包大模型 Pro 版本。新版本在中文自然语言理解、长文本处理和知识问答方面进行了针对性优化，在多个中文 AI 基准测试中名列第一。豆包 Pro 支持 128K 上下文窗口，能够处理超长文档。', '大模型', '字节跳动官方', 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800', '豆包,字节,中文大模型', 16340, true, '2026-11-25 09:30:00+00'),
('AI 安全联盟发布最新框架', '包括 OpenAI、谷歌、微软在内的 AI 安全联盟发布全球 AI 安全标准框架 2.0。', 'AI 安全联盟今日发布了《全球 AI 安全标准框架 2.0》。新框架在版本 1.0 的基础上增加了对自主 AI 系统的监管要求、AI 供应链安全、以及 AI 产生的深度伪造内容检测标准等内容。目前已有 50 多家全球主要 AI 企业签署承诺遵守该框架。', '行业动态', 'AI 安全联盟', 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800', 'AI安全,监管,标准', 8920, true, '2026-11-17 15:00:00+00'),
('AI 生成图像首次进入艺术展', '纽约现代艺术博物馆举办首届 AI 生成艺术特展，引发艺术界广泛讨论。', '纽约现代艺术博物馆(MoMA)今日开幕了一场名为《机器之眼》的特别展览，展出了 50 件由 AI 生成的艺术作品。这是世界顶级艺术机构首次大规模展示 AI 艺术。其中一幅由 Sora 生成的视频作品《永恒的潮汐》成为焦点，展前预售价格达到了 280 万美元。', 'AI应用', '艺术新闻', 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800', 'AI艺术,生成式AI,Sora', 42180, true, '2026-11-16 10:00:00+00'),
('量子 AI 取得重大突破', 'IBM 研究团队宣布量子 AI 在优化问题上超越经典 AI 1000 倍。', 'IBM 研究院今日公布了一项量子 AI 的重大突破。研究团队将量子计算与经典 AI 结合，在复杂物流优化问题上取得了比纯经典 AI 快 1000 倍的效果。实验使用了 IBM 的 1000 量子比特处理器，解决了一个包含 10 万个变量的供应链优化问题。', 'AI研究', 'IBM Research', 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800', '量子计算,量子AI,IBM', 14560, true, '2026-11-15 08:30:00+00'),
('AI 教育：全国百万教师完成 AI 培训', '教育部宣布已有超过 100 万名教师完成 AI 应用培训，AI 教育全面铺开。', '教育部今日公布数据显示，全国已有超过 100 万名中小学和高校教师完成了 AI 应用能力培训。培训内容包括 AI 辅助教学工具的使用、AI 个性化学习设计、以及 AI 伦理教育等。预计到 2027 年底，全国所有在编教师将完成轮训。', '行业动态', '教育新闻网', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800', 'AI教育,教师培训,教育部', 11230, true, '2026-11-23 11:00:00+00'),
('Anthropic Claude 4 发布：更长上下文', 'Anthropic 发布 Claude 4，支持 200 万 token 超长上下文处理。', 'Anthropic 公司正式发布了 Claude 4 系列模型。新版本最令人瞩目的特性是支持高达 200 万 token 的上下文窗口，这意味着它可以一次性处理约 150 万字的文本。Claude 4 在法律分析、代码审查和长文档总结等任务中表现出色。', '大模型', 'Anthropic 官方', 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800', 'Claude,Anthropic,长上下文', 19870, true, '2026-11-22 07:45:00+00'),
('AI 医疗影像诊断准确率达 99.1%', '最新研究表明 AI 在胸部 CT 影像诊断方面超越了 95% 的专业放射科医生。', '一项发表在《自然·医学》杂志上的最新研究显示，一款名为 MedVision 的 AI 系统在胸部 CT 影像诊断任务中，准确率达到了 99.1%，超越了参与测试的 95% 以上的专业放射科医生。该系统能够检测包括早期肺癌、肺结核在内的 28 种胸部疾病。', 'AI应用', 'Nature Medicine', 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800', 'AI医疗,影像诊断,CT', 28340, true, '2026-11-20 14:00:00+00'),
('中国 AI 大模型市场份额：百度居首', '最新市场报告显示百度文心大模型在中国市场占有率达 32%，稳居第一。', 'IDC 发布的 2026 年 Q3 中国 AI 大模型市场报告显示，百度文心大模型以 32% 的市场占有率位列第一。阿里通义、腾讯混元和字节豆包分别占据 21%、15% 和 12% 的市场份额。报告同时指出，中国市场的大模型应用正在从通用场景向垂直行业快速渗透。', '行业动态', 'IDC 报告', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', '百度,文心,市场份额,IDC', 13200, true, '2026-11-24 16:00:00+00'),
('AI 编程助手 Copilot 发布企业版', 'GitHub Copilot Enterprise 正式上线，提供代码库级别的 AI 辅助开发。', 'GitHub 正式发布了 Copilot Enterprise 版本。企业版能够理解整个代码库的上下文，提供更精准的代码建议、跨文件重构建议和自动生成单元测试功能。同时，Copilot Enterprise 还增加了代码安全审计、合规检查和私有化部署支持等企业级功能。', 'AI应用', 'GitHub Blog', 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800', 'Copilot,GitHub,AI编程', 22150, true, '2026-11-19 13:30:00+00'),
('MIT 研究出节能 90% 的 AI 芯片', 'MIT 媒体实验室发布新型 AI 加速芯片，能效提升 10 倍。', 'MIT 媒体实验室宣布研发出一款名为 NeuFlow 的新型 AI 加速芯片。与传统 GPU 相比，这款芯片在运行深度学习任务时能效提升了 10 倍，能耗降低了 90%。芯片采用了类脑计算架构，专为边缘设备 AI 推理优化。', 'AI研究', 'MIT Technology Review', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800', 'AI芯片,NeuFlow,MIT,边缘AI', 17890, true, '2026-11-18 09:15:00+00'),
('AI 视频生成工具 Sora 开放 API', 'OpenAI 宣布 Sora 视频生成 API 正式开放，支持最高 4K 分辨率输出。', 'OpenAI 今日宣布其 Sora AI 视频生成工具的 API 正式对外开放。API 支持从文本描述生成最高 4K 分辨率、最长 60 秒的视频内容。新的 Sora API 还增加了视频风格控制、镜头语言指定和连续场景生成等高级功能。', '大模型', 'OpenAI 更新日志', 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800', 'Sora,视频生成,API,OpenAI', 35670, true, '2026-11-21 17:00:00+00'),
('农业 AI：全球首个无人农场投产', '荷兰宣布全球第一个完全无人化运营的商业农场正式投产。', '荷兰农业科技公司 Plantix 宣布，全球首个完全无人化运营的商业农场正式投入生产。这座占地 500 公顷的农场全部由 AI 系统控制，包含 AI 病虫害识别、无人拖拉机、自动灌溉和智能温室。预计年产量将达到传统农场的 3 倍，水资源消耗减少 70%。', 'AI应用', '农业科技', 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800', '智慧农业,无人农场,AI农业', 10450, true, '2026-11-17 09:00:00+00'),
('欧盟 AI Act 正式实施：分级监管', '欧盟 AI Act 正式生效，对 AI 系统实施基于风险的分级监管。', '欧盟 AI Act 今日正式开始实施。该法案将 AI 系统分为不可接受风险、高风险、中风险和低风险四个等级，对不同等级的 AI 系统实施不同程度的监管。高风险 AI 系统必须通过严格的安全评估，公开透明地运作，并保留可追溯性记录。', '行业动态', '欧盟官方公报', 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800', 'AI监管,欧盟,AI Act,法规', 25780, true, '2026-11-16 11:30:00+00');
```

## RLS 策略（可选，用于公开读取）

```sql
ALTER TABLE ai_news ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published news"
ON ai_news
FOR SELECT
USING (is_published = true);
```

## 前端连接配置

在 `frontend/js/config.js` 中配置以下内容：

```javascript
const SUPABASE_CONFIG = {
    url: 'https://YOUR-PROJECT-REF.supabase.co',
    anonKey: 'YOUR-ANON-KEY'
};
```