const isProduction = process.env.NODE_ENV === 'production'
module.exports = {
  base: isProduction ? '/tmtwnbm/' : '/',  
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
              { text: 'Storyboard', link: '/topics/StoryBoard/' },
              { text: 'Pinhole', link: '/topics/PinHole/' },
              { text: 'Filmscript', link: '/topics/FilmScript/' },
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