# 雷霆战机 - Thunder Strike

## 1. 概念与愿景

一款复古风格的垂直卷轴射击游戏，玩家驾驶战斗机抵御外星入侵。游戏融合了经典街机射击的紧张感和现代视觉效果，配合震撼的粒子特效和节奏分明的音效，打造沉浸式的空战体验。

**核心感受：** 紧张刺激、节奏明快、成就感强

## 2. 设计语言

### 视觉风格
- **主题：** 赛博朋克 + 复古街机
- **氛围：** 深邃太空背景 + 霓虹灯光效果

### 色彩方案
- **主色：** #00ffc2 (青色/玩家)
- **辅助色：** #ff4757 (红色/敌人), #ffd700 (金色/奖励)
- **背景：** #0a0a0f (深空黑)
- **UI文字：** #ffffff
- **敌人子弹：** #ff6b6b / #00bfff
- **玩家子弹：** #00ffc2

### 字体
- **标题：** Orbitron (科幻感)
- **正文：** Arial / system-ui

### 动效设计
- **爆炸粒子：** 橙红色渐变，8-12个粒子向外扩散，0.5s生命周期
- **子弹轨迹：** 发光尾迹效果
- **敌机入场：** 从上方滑入，带微光效果
- **道具获取：** 金色光晕 + 向上飘动提示
- **连击显示：** 金色数字 + 计时条
- **Boss警告：** 红色闪烁 + 倒计时

## 3. 游戏功能

### 核心玩法
- **玩家控制：** 四方向移动 + 自动射击
- **移动范围：** 全屏范围
- **射击方式：** 根据火力等级，单发/双发/三发

### 敌人类型
1. **小型机 (Scout)**
   - 直线下落
   - HP: 1 | 分数: 100

2. **中型机 (Fighter)**
   - 正弦波轨迹 + **向玩家射击**
   - HP: 3 | 分数: 300

3. **Bomb飞机 (Bomber)**
   - 低速下落，携带道具
   - HP: 5 | 分数: 500

4. **BOSS (每5关出现)**
   - 大型飞行器，可移动 + **发射弹幕**
   - HP: 30+Lv*5 | 分数: 2000+Lv*500
   - **狂暴状态：** 血量低于30%时发射扇形弹幕

### 道具系统
1. **Power Up (⚡)** - 5秒内双管火力加强
2. **Shield (🛡️)** - 5秒无敌护盾
3. **Bomb (💣)** - 清除屏幕上所有敌人
4. **Life (+1❤️)** - 增加一条命（最多5条）

### 连击系统
- 2秒内连续击杀敌人增加连击数
- 连击数影响分数倍率（每5连击+0.5倍，最高5倍）
- 受伤后连击重置

### BOSS 战系统
- 每5关出现一次 BOSS
- 3秒警告倒计时
- BOSS 血量条显示
- 击败必掉炸弹和生命道具

### 难度递进
- 每2000分提升1级
- 敌机生成间隔逐渐缩短（1500ms → 最低300ms）
- 高级敌人出现概率随等级增加

## 4. 操控方案

### 键盘控制
- **← / A：** 向左移动
- **→ / D：** 向右移动
- **↑ / W：** 向上移动
- **↓ / S：** 向下移动
- **空格：** 暂停/继续

### 触摸控制（移动端）
- 方向按钮控制移动

## 5. 技术实现

### 文件结构
```
games/thunder-strike/
└── index.html  ← 完整游戏（HTML + CSS + JS）
```

### 核心类设计
```javascript
class ThunderStrikeGame {
  // 游戏状态
  - player: { x, y, lives, powerLevel }
  - enemies: [] | boss: {}
  - playerBullets: [] | enemyBullets: []
  - particles: [] | powerups: []
  - stars: [] // 背景
  - combo: number | comboTimer: number
  - score, level, highScore
  - shieldTime, powerTime, invincibleTime
  
  // 核心方法
  - init() / startGame() / gameLoop()
  - update() / draw()
  - spawnEnemy() / spawnBoss()
  - enemyShoot() / bossShoot()
  - checkCollisions() / checkBossDamage()
  - checkLevelUp() / checkBossSpawn()
}
```

## 6. 音效设计

使用 Web Audio API 合成音效：
- **射击：** 短促高频脉冲
- **爆炸：** 白噪声衰减
- **命中：** 方波下降
- **获取道具：** 正弦波上升
- **失去生命：** 锯齿波下降
- **游戏结束：** 长音调下降

## 7. 存档系统

使用 LocalStorage:
- `thunderStrikeHighScore`: 最高分
- `thunderStrikeTotalKills`: 累计击杀
- `thunderStrikeAchievements`: 成就进度

## 8. 成就系统 (10个)

| ID | 名称 | 描述 |
|----|------|------|
| firstBlood | 首战告捷 | 击落第一架敌机 |
| shooter | 神枪手 | 累计击落50架敌机 |
| veteran | 沙场老将 | 累计击落200架敌机 |
| survivor | 生存专家 | 单局存活60秒 |
| powerful | 火力全开 | 使用Power Up击杀10架 |
| master | 雷霆大师 | 获得5000分 |
| legend | 传奇飞行员 | 获得10000分 |
| combo | 连击达人 | 达成20连击 |
| bossSlayer | BOSS克星 | 击败第一个BOSS |
| perfectionist | 完美主义 | 单局0伤通关 |

## 9. 适配性

- **桌面端：** 键盘控制，全屏画布
- **移动端：** 触摸方向按钮控制
- **画布自适应：** 根据容器尺寸自动缩放
