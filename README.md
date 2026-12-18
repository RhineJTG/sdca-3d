# 山东艺术学院长清校区 · 三维校园

[打开三维校园](https://rhinejtg.github.io/sdca-3d/)　·　[从梅园步行](https://rhinejtg.github.io/sdca-3d/?view=plum&mode=walk)　·　[看看东看台](https://rhinejtg.github.io/sdca-3d/?view=stand)　·　[环廊漫步](https://rhinejtg.github.io/sdca-3d/?view=stroll&motion=on)

校友制作的非官方校园模型。建筑和地形依据不同时期的参考资料重建，部分门位、尺度与景观为估算。行人和车辆使用模拟路线。

- **看校园**　用鼠标拖动旋转、滚轮缩放，或在触屏上单指旋转、双指缩放。通过“地点”搜索建筑。
- **步行**　按 B 或点击“步行”进入地面视角，使用 WASD 或屏幕摇杆移动，拖动画面转向。
- **反馈**　在网页右上角点击“反馈”，可保存截图或打开带当前视角链接的邮件草稿。

## 部署

本仓库保存 Three.js 网页的静态发布文件。GitHub Pages 从 `main` 分支根目录发布。更新时保持 `index.html` 和 `assets/` 来自同一次构建，保留 `.nojekyll`。

本地预览可在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后打开 [本地预览](http://127.0.0.1:8000/)。
