// Adds the tags of a blog post to its end, linked to the list of all tags
// (src/blog/tags.adoc). They're those in `:page-tags:`, or `tags` in Markdown.
(async () => {
  // The other pages don't have to load the list of chapters.
  if (!location.pathname.includes('/blog/posts/')) {
    return;
  }
  const response = await fetch(path_to_root + 'content-collections.json');
  const { entries } = await response.json();
  const post = entries.find(entry => entry.collection === 'blog'
    && new URL(path_to_root + entry.url, document.baseURI).pathname === location.pathname);
  if (!post?.tags.length) {
    return;
  }
  const line = document.createElement('p');
  line.id = 'page-tags';
  post.tags.forEach((tag, index) => {
    const link = document.createElement('a');
    link.href = path_to_root + 'blog/tags.html#' + encodeURIComponent(tag.toLowerCase());
    link.textContent = tag;
    line.append(index ? ', ' : 'Tags: ', link);
  });
  document.querySelector('main').append(document.createElement('hr'), line);
})();
