/**
 * GAME BOX - 游戏配置文件
 * 所有游戏数据统一管理，后续添加新游戏只需修改此文件
 */
const GAMES = [
  {
    id: "2048",
    title: "2048",
    titleCn: "2048",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDD4mFMxVsjsmXb49e0ni6wMknmqyXX4AOocX73wo1DtXOARIjf4EjVgwxcP_d97VwKcLZ95BO2QQvUalmVToEtESsWzppWCtj6ldDpqJbMe8WqMcy0hGg7eyf_LR8BHgA5RCO_VCahK1wymYi2p_VQYsE_4WOHE-9I22bMFFJaCnQrDXxVNlawq415_VLvMsaWaM0sb9o_0RSXyycefKlWu8IGumBPiIzicT4brtH_4K3JI7yhJ7TGu2VIcfK64Sy35Hy33u-1hLc",
    preview: "",
    description: "传奇数字益智游戏。合并数字，挑战2048！",
    descriptionShort: "传奇数字益智游戏",
    category: "puzzle",
    categoryCn: "益智",
    featured: true,
    players: "120万",
    rating: 4.8,
    controls: ["W", "A", "S", "D"],
    gamePath: "./games/2048/index.html",
    aspectRatio: "1/1"
  },
  {
    id: "tetris",
    title: "Tetris",
    titleCn: "俄罗斯方块",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQX70lGmmaNbksHjY6PMe2hhOUwMJuP26HFnlj8GOtHjRfL2gO9J7Bf2di-vvtG2nLFOCaUx8ZHnKSH0cwOdn38-YNo6s35GucU_qCaytQ50kIXv9hwCAHrtdAl_R5ozxUYUqNGOQXMltd12PuYQnfPC47PxoQ-qKFWpq9mi_nDXswdf7MfZ20m0A_keeDfoNxL0pkKJloQd9Z4LwotSjy4PCXFxe8jTbUcYxDehchJpozC_Fv0W1wnEx1aJwg4OPQgF_DwW7OjCM",
    preview: "",
    description: "经典方块堆叠游戏",
    descriptionShort: "经典方块堆叠游戏",
    category: "arcade",
    categoryCn: "街机",
    featured: false,
    players: "95万",
    rating: 4.7,
    controls: ["←", "→", "↓", "↑"],
    gamePath: "./games/tetris/index.html",
    aspectRatio: "3/4"
  },
  {
    id: "snake",
    title: "Snake",
    titleCn: "贪吃蛇",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuCSDwttKIHU30OrQperWhovlkW-J2VoGi7sLdwkRObtdbd5BA-dgz_w4XNdPhkvRaEcL_PwqDqXC5NDknXDK-Gi8tOyUlzl1IIADCwgzX-sr_G4Jpr3C699JxVFOffX5DT-Zm_kYWTdZ0NVw9ZybvTIy8ffbfg7KSvP-uVgGKu5S4-rs2_vQ1VdSbBc0DtF4pBjUk2CsfzmhM2v8acpQYwKFNwvjJUCfRqE6DutE8YDN3a-Xy-wB1xM9qpAqMD-WpRemXaUmIG2ToE",
    preview: "",
    description: "经典街机动作",
    descriptionShort: "经典街机动作",
    category: "arcade",
    categoryCn: "街机",
    featured: false,
    players: "88万",
    rating: 4.6,
    controls: ["W", "A", "S", "D"],
    gamePath: "./games/snake/index.html",
    aspectRatio: "1/1"
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    titleCn: "扫雷",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfrhMERvu9yjaGB9n2hjLc6kueC-yA03YWaT6Fb798ZfWZZdRP1-M9b1mT_nPbmZIZA83ncHRvha5fjR5yJXuSfYNTCpvDGPnu_A74Sp6-dnvTw-tubKGKuPFaeJa8kmONzN4VDKKit8EPvGpHDMZRJ0ShdfgRcnMNcrATBna7O51aKjb-2hfynSdrrANtU68sJ6uZSwZYjQJPpiV39qoz1a8MYOcy4XLM4Tx2hHzd2bM9KRC-uuIFadJc1MG93brUkkV9l2ffNd4",
    preview: "",
    description: "策略性益智游戏",
    descriptionShort: "策略性益智游戏",
    category: "puzzle",
    categoryCn: "益智",
    featured: false,
    players: "72万",
    rating: 4.5,
    controls: ["鼠标左键", "鼠标右键"],
    gamePath: "./games/minesweeper/index.html",
    aspectRatio: "1/1"
  },
  {
    id: "thunderstrike",
    title: "Thunder Strike",
    titleCn: "雷霆战机",
    thumbnail: "https://img.freepik.com/free-vector/arcade-game-poster-with-space-rocket-shooting-stars_23-2148479542.jpg?w=400",
    preview: "",
    description: "经典竖版射击游戏。驾驶战机抵御外星入侵，击败BOSS获得高分！",
    descriptionShort: "经典竖版射击游戏",
    category: "arcade",
    categoryCn: "街机",
    featured: false,
    players: "65万",
    rating: 4.7,
    controls: ["←", "→", "↑", "↓"],
    gamePath: "./games/thunder-strike/index.html",
    aspectRatio: "9/16"
  }
];

/**
 * 根据游戏ID获取游戏数据
 * @param {string} gameId - 游戏ID
 * @returns {object|null} 游戏数据对象
 */
function getGameById(gameId) {
  return GAMES.find(game => game.id === gameId) || null;
}

/**
 * 获取精选游戏列表
 * @returns {array} 精选游戏数组
 */
function getFeaturedGames() {
  return GAMES.filter(game => game.featured);
}

/**
 * 根据分类获取游戏列表
 * @param {string} category - 分类名称
 * @returns {array} 该分类下的游戏数组
 */
function getGamesByCategory(category) {
  return GAMES.filter(game => game.category === category);
}

/**
 * 获取所有分类
 * @returns {array} 分类数组
 */
function getAllCategories() {
  const categories = [...new Set(GAMES.map(game => game.category))];
  return categories;
}
