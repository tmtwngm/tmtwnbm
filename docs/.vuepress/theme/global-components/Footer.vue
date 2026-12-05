<template>
 <footer class="footer">
    <div class="icons">
      <a
        href="https://bsky.app/profile/eh-aguirrejr.bsky.social"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="bluesky"></vp-icon>
      </a>
      <a
        href="https://www.youtube.com/@inmyfullview"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="youtube"></vp-icon>
      </a>
      <a
        href="https://aprildeuce.wordpress.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="wordpress"></vp-icon>
      </a>
      <a
        href="https://t.me/bier_de_stone"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="telegram"></vp-icon>
      </a>
      <a
        href="https://slavezombie.blogspot.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="blogger"></vp-icon>
      </a>
      <a
        href="https://discord.gg/rdkgqQCk6"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="discord"></vp-icon>
      </a>
      <a
        href="https://slavezombie.livejournal.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <vp-icon name="livejournal"></vp-icon>
      </a>
    </div>
    <p class="made-by">#tmtwnbm is an hashtag for the movie that will never be made | Copyright © 2026–present E. Aguirre, Jr.</p>
  </footer>
</template>

<script>
    export default {
        name: 'Footer',
    }
</script>

<style lang="stylus" scoped>
.footer
  display: flex
  flex-direction: column
  align-items: center
  padding: 2.5rem 2.5rem 2rem
  .icons
    display: flex
    margin-bottom: 1.75rem
    font-size: 2rem
    svg
      fill: $textColor
    svg:hover
      fill: $accentColor
  .icons > a:not(:last-child)
    margin-right: 4.6875rem
  .made-by
    margin: 0
</style>