const nav = require("../../utils/nav");
const tab = require("../../utils/tab");

Page({
  data: nav.init(),

  onLoad() {
    this.setData(nav.sync());
  },

  goBack() {
    const openHome = () => tab.go("home");
    if (tab.showBack()) {
      wx.navigateBack({ delta: 1, fail: openHome });
    } else {
      openHome();
    }
  },
});
