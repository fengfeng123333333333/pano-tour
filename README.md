# 720° 全景漫游

基于 Vue3 + Vite 搭建，Photo Sphere Viewer v5 驱动。支持多场景切换、热点标注、自动旋转、瓦片渐进加载。

## 新场景入库

### 1. 切瓦片

```bash
node scripts/tile.cjs 图片路径 场景名
```

例：`node scripts/tile.cjs D:\图片\大门全景.jpg 大门`

输出 `public/tiles/大门/`，含 L0~L3 四级 + 缩略图。

### 2. 注册场景

编辑 `src/components/panoramaViewer/scenes.js`：

```js
{ id: 'damen', name: '大门', thumb: '/tiles/大门/thumb.jpg', tiles: sceneTiles('大门'), markers: [] }
```

### 3. 部署

```bash
npm run build
```

上传 `dist/` + `public/tiles/`。

## 全景图要求

| 项目 | 要求 |
|------|------|
| 格式 | JPEG / PNG / WebP / AVIF / TIFF |
| 宽高比 | 2:1（等距矩形投影） |
| 分辨率 | 建议 ≥ 4096px |

## 技术栈

Vue 3 + Vite + vue-router + Photo Sphere Viewer v5 + sharp
