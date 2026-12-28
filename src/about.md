---
title: About
---

{% include "partials/h-card.njk" %}

I wanna use this blog to write about lesbianism and politics. And sometimes responsing to others. My only social media is [sprout.spot](https://siddfinch.sprout.spot), you should absolutely join.  

Feel free to hotlink my button: <div class="button-hotlink"> <span class="button-field"><img src="https://sidd.sproutling.site/hotlink/lacecard-button.png" alt="lacecard site button"></span> <span class="button-field"> <textarea >
<a href="https://lacecard.siddfinch.dev/" target="_blank"><img src="https://sidd.sproutling.site/hotlink/lacecard-button.png" alt="lacecard blog button"></a></textarea> </span> </div>

## More Information

- [/Colophon](/colophon/): About this site's design and technology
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
         <li>  <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> <a href="https://www.imood.com/users/mustarddayart"><img src="https://moods.imood.com/display/uname-mustarddayart/imood.gif" alt="The current mood of mustarddayart at www.imood.com" border="0"></a> </li>
          {% for url in site.author.relMe %}
            <li>
              <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
              <a href="{{ url }}" rel="me">{{ url | replace("https://", "") | replace("http://", "") }}</a>
            </li>
          {% endfor %}
        </ul>
      </div>





