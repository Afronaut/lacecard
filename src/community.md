---
title: Community
---
<div class="module module-blogroll">
        <h2>Blogroll</h2>
        <ul class="plain-list">
          {% for blog in blogroll %}
            <li>
              <a href="{{ blog.url }}">{{ blog.name }}</a>
               <span class="module-note">: {{ blog.note }}</span>
            </li>
          {% endfor %}
        </ul>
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
                <script src="https://d3ssie.nekoweb.org/sapphic-sites/webring.js"></script>
<ring-564 site="https://lacecard.siddfinch.dev/community/index.html"></ring-564>
</div>