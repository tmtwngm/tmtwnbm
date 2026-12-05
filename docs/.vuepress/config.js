module.exports = {
  base: '/tmtwnbm/',  
  theme: require.resolve('./theme'),
    title: 'tmtwnbm',
    description: 'Screenwriting blog',
 head: [
    [
      'meta',
      {
        name: 'author',
        content: 'BierdeStone',
      },
    ],
  ],
  themeConfig: {
    logo: '/images/logoBAK.png',
    nav: [
      {
        text: 'Topics',
        link: '/topics/',
      },
      {
        text: 'Posts',
        items: [
          { text: 'All Posts', link: '/posts/' },
          {
            text: 'By Topic',
            items: [
              { text: 'LeetCode', link: '/topics/LeetCode/' },
              { text: 'Node.js', link: '/topics/Node.js/' },
              { text: 'VuePress', link: '/topics/VuePress/' },
            ],
          },
        ],
      },
      {
        text: 'Resources',
        link: '/resources/',
      },
      {
        text: 'Donate',
        link: '/donate/',
      },
    ],
  },
  plugins: [
    '@goy/svg-icons',
    [
      '@vuepress/blog',
      {
        directories: [
          {
            id: 'posts',
            dirname: '_posts',
            path: '/posts/',
            layout: 'IndexPost',
            itemLayout: 'Post',
            itemPermalink: '/:year/:month/:day/:slug',
            pagination: {
                lengthPerPage: 3,
                layout: 'IndexPost',
                prevText: 'Prev',
                nextText: 'Next',
            },
          },
        ]
      },
    ],
  ],
}