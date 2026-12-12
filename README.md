# mcpride.github.io

The source of my personal website, <https://mcpride.github.io/>, in German and
English. It's a book made with [adocBook](https://github.com/mcpride/adocbook) and
its [Editorial theme](https://github.com/mcpride/adocbook-editorial-theme).

## Preview

Install [adocBook](https://github.com/mcpride/adocbook/releases/latest) 0.5.0 or
later, then run:

```sh
adocbook serve --open
```

## Write a blog post

Add an AsciiDoc or Markdown file to `src/blog/posts`, and its English translation
with the extension `.en.adoc` or `.en.md`. It doesn't have to be in `SUMMARY.md`. The
header of an AsciiDoc post looks like this:

```asciidoc
= Title
:author: mcpride
:revdate: 2026-12-12
:description: the text in the list of posts.
:page-collection: blog
:page-tags: adocbook, rust
```

With `:page-draft:`, the post is only visible in `adocbook serve`. Its source is
public nevertheless as soon as you push it.

## Publish

Every push to `master` publishes the site, see
[publish.yml](.github/workflows/publish.yml). To use another version of adocBook,
change `ADOCBOOK_VERSION` there.

The former website, made with Jekyll, is in the branch
[archive/jekyll](https://github.com/mcpride/mcpride.github.io/tree/archive/jekyll).
