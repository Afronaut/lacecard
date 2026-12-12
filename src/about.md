---
title: About
---

{% include "partials/h-card.njk" %}

Replace this paragraph with a bio. This page renders the [h-card](https://indieweb.org/h-card)
partial above, the same block used in the site footer. Edit
`src/_data/site.js` once and both places update.

## More Information (slash pages)

- [/Colophon](/colophon/): About this site's design and technology
- [/Comments](/comments/): About comments implementation and webmentions
- [/Style](/style/): Markdown typograhpy samples

<div class="module module-stats">
        <h2>Stats</h2>
        <ul class="icon-list">
          <li>
            <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
            {{ collections.posts.length }} post{{ 's' if collections.posts.length != 1 }} published</li>
          <li>
            <i class="fa-solid fa-pen-nib" aria-hidden="true"></i>
            {{ collections.posts | totalWords }} words written</li>
          <li>
            <i class="fa-solid fa-layer-group" aria-hidden="true"></i>
            {{ collections.all.length }} page{{ 's' if collections.all.length != 1 }} in total</li>
          {% set allTags = [] %}
          {% for post in collections.posts %}
           
              {% for tag in post.data.tags %}
               
                  {% set _ = allTags.push(tag) %}
           
              {% endfor %}
      
          {% endfor %}
 <li>
            <i class="fa-solid fa-tags" aria-hidden="true"></i>
            {{ allTags.length }} tag{{ 's' if allTags.length != 1 }}</li>
</ul>
      </div>
      <div class="module module-recent">
        <h2>Recent posts</h2>
        <ul class="plain-list">
          {% for post in collections.posts | head(5) %}
            <li>
              <a href="{{ post.url }}">{{ post.data.title }}</a>
            </li>
          {% endfor %}
        </ul>
      </div>


<div class="module module-elsewhere">
        <h2>Elsewhere</h2>
        <ul class="icon-list">
          {% for url in site.author.relMe %}
            <li>
              <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              <a href="{{ url }}" rel="me">{{ url | replace("https://", "") | replace("http://", "") }}</a>
            </li>
          {% endfor %}
        </ul>
      </div>

<div class="module module-blogroll">
        <h2>Blogroll</h2>
        <ul class="plain-list">
          {% for blog in blogroll %}
            <li>
              <a href="{{ blog.url }}">{{ blog.name }}</a>
            </li>
          {% endfor %}
        </ul>
        <p class="module-note">A personal list. See
          <code>src/_data/blogroll.js</code>
          to make it yours.</p>
      </div>

  
 <div class="module module-webrings">
        <h2>Webrings</h2>
        <ul class="plain-list">
          {% for ring in webrings %}
            <li>
              <a href="{{ ring.url }}">{{ ring.name }}</a>
     
 <span class="module-note">: {{ ring.note }}</span>
  
</li>
          {% endfor %}
 </ul>
</div>



