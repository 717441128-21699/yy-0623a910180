export default defineAppConfig({
  pages: [
    'pages/workspace/index',
    'pages/review/index',
    'pages/messages/index',
    'pages/profile/index',
    'pages/create/index',
    'pages/work-detail/index',
    'pages/submit/index',
    'pages/page-review/index',
    'pages/repair/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTitleText: '嵌字验收',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#6B5CE0',
    backgroundColor: '#FFFFFF',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/workspace/index',
        text: '工作台'
      },
      {
        pagePath: 'pages/review/index',
        text: '验收'
      },
      {
        pagePath: 'pages/messages/index',
        text: '消息'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的'
      }
    ]
  }
})
