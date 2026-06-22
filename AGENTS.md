# 项目规则

1. 每次用户提出的技术问题和解决方案，必须追加到 `总结.md` 的"四、遇到的问题及解决方案"章节。
2. 文件名使用小驼峰命名（camelCase），如 `panoramaViewer.vue`。
3. 组件样式使用 `scoped`，避免全局污染。
4. 新增页面放在 `src/views/`，组件放在 `src/components/`。

---

# 新场景入库操作手册

## 第一步：切瓦片

```bash
node scripts/tile.cjs 图片路径 场景名
```

例：
```bash
node scripts/tile.cjs D:\图片\大门全景.jpg 大门
```

输出到 `public/tiles/大门/`，自动生成 L0~L3 四级瓦片 + thumb.jpg。

## 第二步：注册场景

编辑 `src/components/panoramaViewer/scenes.js`，在 SCENES 数组加一行：

```js
{ id: 'damen', name: '大门', thumb: '/tiles/大门/thumb.jpg', tiles: sceneTiles('大门'), markers: [] },
```

- `id`：拼音唯一标识
- `name`：显示名称
- `thumb`：缩略图路径（跟场景名一致）
- `markers`：后续配标记点

## 第三步：部署

```bash
npm run build
```

上传 `dist/` + `public/tiles/` 到服务器。

## 全景图要求

| 项目 | 要求 |
|------|------|
| 格式 | JPEG / PNG / WebP / AVIF / TIFF 均支持 |
| 宽高比 | **2:1**（等距矩形投影） |
| 分辨率 | 建议 ≥ 4096px 宽 |
