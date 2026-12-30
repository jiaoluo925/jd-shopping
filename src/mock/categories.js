// mock/categories.js
// 分类数据源：一级分类 + 二级分类（image 先留空字符串，后续换成真实图片路径）

// 热门推荐下的 12 个二级项
const hotChildren = [
  { id: 101, name: '手机', image: '' },
  { id: 102, name: '平板电脑', image: '' },
  { id: 103, name: '热水器', image: '' },
  { id: 104, name: '冰箱', image: '' },
  { id: 105, name: '电风扇', image: '' },
  { id: 106, name: '奶粉', image: '' },
  { id: 107, name: '白酒', image: '' },
  { id: 108, name: '电火锅', image: '' },
  { id: 109, name: '牛奶', image: '' },
  { id: 110, name: '纸尿裤', image: '' },
  { id: 111, name: '抽纸', image: '' },
  { id: 112, name: '护肤套装', image: '' }
]

export const categories = [
  { id: 1, name: '热门推荐', children: hotChildren },
  {
    id: 2,
    name: '手机',
    children: [
      { id: 201, name: '5G手机', image: '' },
      { id: 202, name: '折叠屏手机', image: '' },
      { id: 203, name: '游戏手机', image: '' },
      { id: 204, name: '老人机', image: '' },
      { id: 205, name: '手机配件', image: '' }
    ]
  },
  {
    id: 3,
    name: '空调',
    children: [
      { id: 301, name: '壁挂式空调', image: '' },
      { id: 302, name: '立柜式空调', image: '' },
      { id: 303, name: '中央空调', image: '' },
      { id: 304, name: '移动空调', image: '' }
    ]
  },
  {
    id: 4,
    name: '冰箱',
    children: [
      { id: 401, name: '双门冰箱', image: '' },
      { id: 402, name: '三门冰箱', image: '' },
      { id: 403, name: '对开门冰箱', image: '' },
      { id: 404, name: '冰吧', image: '' }
    ]
  },
  {
    id: 5,
    name: '洗衣机',
    children: [
      { id: 501, name: '滚筒洗衣机', image: '' },
      { id: 502, name: '波轮洗衣机', image: '' },
      { id: 503, name: '洗烘一体机', image: '' },
      { id: 504, name: '迷你洗衣机', image: '' }
    ]
  },
  {
    id: 6,
    name: '电视',
    children: [
      { id: 601, name: '4K电视', image: '' },
      { id: 602, name: 'OLED电视', image: '' },
      { id: 603, name: '激光电视', image: '' },
      { id: 604, name: '游戏电视', image: '' }
    ]
  },
  {
    id: 7,
    name: '生活家电',
    children: [
      { id: 701, name: '扫地机器人', image: '' },
      { id: 702, name: '空气净化器', image: '' },
      { id: 703, name: '加湿器', image: '' },
      { id: 704, name: '电饭煲', image: '' },
      { id: 705, name: '吹风机', image: '' }
    ]
  },
  {
    id: 8,
    name: '电脑办公',
    children: [
      { id: 801, name: '笔记本', image: '' },
      { id: 802, name: '台式机', image: '' },
      { id: 803, name: '显示器', image: '' },
      { id: 804, name: '键鼠套装', image: '' },
      { id: 805, name: '打印机', image: '' }
    ]
  },
  {
    id: 9,
    name: '厨卫大电',
    children: [
      { id: 901, name: '油烟机', image: '' },
      { id: 902, name: '燃气灶', image: '' },
      { id: 903, name: '洗碗机', image: '' },
      { id: 904, name: '消毒柜', image: '' }
    ]
  },
  {
    id: 10,
    name: '智能数码',
    children: [
      { id: 1001, name: '智能手表', image: '' },
      { id: 1002, name: '蓝牙耳机', image: '' },
      { id: 1003, name: '平板电脑', image: '' },
      { id: 1004, name: '智能音箱', image: '' }
    ]
  },
  {
    id: 11,
    name: '食品酒饮',
    children: [
      { id: 1101, name: '休闲零食', image: '' },
      { id: 1102, name: '白酒', image: '' },
      { id: 1103, name: '牛奶乳品', image: '' },
      { id: 1104, name: '茶叶', image: '' },
      { id: 1105, name: '粮油调味', image: '' }
    ]
  },
  {
    id: 12,
    name: '家装建材',
    children: [
      { id: 1201, name: '灯饰照明', image: '' },
      { id: 1202, name: '五金工具', image: '' },
      { id: 1203, name: '卫浴用品', image: '' },
      { id: 1204, name: '墙纸墙布', image: '' }
    ]
  }
]
