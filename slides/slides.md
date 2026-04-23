---
# try also 'default' to start simple
theme: seriph
# random image from a curated Unsplash collection by Anthony
# like them? see https://unsplash.com/collections/94734566/slidev
background: https://cover.sli.dev
# some information about your slides (markdown enabled)
title: Medislate
info: |
    ## Slidev Starter Template
    Presentation slides for developers.

    Learn more at [Sli.dev](https://sli.dev)
# apply UnoCSS classes to the current slide
class: text-center
# https://sli.dev/features/drawing
drawings:
    persist: false
# slide transition: https://sli.dev/guide/animations.html#slide-transitions
transition: slide-left
# enable Comark Syntax: https://comark.dev/syntax/markdown
comark: true
# duration of the presentation
duration: 35min
---

# Medislate

Your medicine, translated.

<div @click="$slidev.nav.next" class="mt-12 py-1" hover:bg="white op-10">
  Press Space for next page <carbon:arrow-right />
</div>

<div class="abs-br m-6 text-xl">
  <button @click="$slidev.nav.openInEditor()" title="Open in Editor" class="slidev-icon-btn">
    <carbon:edit />
  </button>
  <a href="https://github.com/slidevjs/slidev" target="_blank" class="slidev-icon-btn">
    <carbon:logo-github />
  </a>
</div>

<!--
The last comment block of each slide will be treated as slide notes. It will be visible and editable in Presenter Mode along with the slide. [Read more in the docs](https://sli.dev/guide/syntax.html#notes)
-->

---

# Agenda

<Toc />

---
# layout: center
---

# Tech Stack

<div class="flex flex-wrap justify-center items-center gap-8 h-full w-full top-0 left-0 absolute">
    <img src="./assets/postgresql.png" class="h-18" />
    <img src="./assets/nuxt-logo-green-black.svg" class="h-12" />
    <img src="./assets/meilisearch-logo-light.svg" class="h-12" />
</div>

<div class="absolute w-full bottom-10">
    <i>*We are not endorsed by any of the parties above</i>
</div>

---

# Architecture

```mermaid
flowchart TD
    A[Client] --> B[Nuxt server]
    A --> C["Search Engine (meilisearch)"]
    B --> D["Database (PostgreSQL)"]
    B -->|Updates search index| C
```

---

# Code

<div class="absolute w-full bottom-10 text-gray-400">
    Generative AI was not used in the process of making this.
</div>
