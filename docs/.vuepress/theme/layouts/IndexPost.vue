<template>
  <div class="theme-default-content">
    <h1>The Royal Quiet de Luxe files</h1>
    <div v-for="post in $pagination.pages" :key="post.key">
        <div>
          <div>
            <h2>
              {{ post.title }}
            </h2>
          </div>
          <p>
            {{ post.frontmatter.preview }}
          </p>
        </div>
        <div>
          <img
            :src="$withBase(`/images/${post.frontmatter.img}`)"
            :alt="post.frontmatter.alt || 'Post Picture'"
          />
        </div>
      </div>
      <div class="pagination">
      <div>
        <router-link v-if="$pagination.hasPrev" :to="$pagination.prevLink">
          <vp-icon class="left-arrow" name="leftArrow"></vp-icon>Prev
        </router-link>
      </div>
      <div>
        <router-link v-if="$pagination.hasNext" :to="$pagination.nextLink">
          Next<vp-icon class="right-arrow" name="rightArrow"></vp-icon>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
   name: 'IndexPost',
}
</script>

<style lang="stylus" scoped>
.left-arrow
  display: inline-block
  transform: rotate(-45deg)

.right-arrow
  display: inline-block
  transform: rotate(90deg)

.pagination
  display: flex
  justify-content: space-between
  padding-top: 2rem
</style>