---
title: Community
---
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