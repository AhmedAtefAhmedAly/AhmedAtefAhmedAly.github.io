---
layout: page
permalink: /repositories/
title: repositories
description: My Github profile and highlighted repositories from my projects
nav: true
nav_order: 4
---

{% if site.data.repositories.github_users %}

## GitHub users

<div class="repositories repo-grid">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

---

## GitHub Repositories

<div class="repositories repo-grid">
  {% for repo in site.data.repositories.github_repos %}
    {% if repo.repo %}
      {% include repository/repo.liquid repository=repo.repo description=repo.description language=repo.language %}
    {% else %}
      {% include repository/repo.liquid repository=repo %}
    {% endif %}
  {% endfor %}
</div>
{% endif %}
