
If present, **remove the opening and closing backticks surrounding the entire README.**

Your file should start directly with:

```markdown
# Abhishek Kumar | Professional Portfolio

![Portfolio](https://img.shields.io/badge/Portfolio-Live-00C853?style=for-the-badge)
```

## Step 3: Click Preview

Before committing the changes, click the **Preview** tab in the GitHub editor.

It should render something like this:

---

# Abhishek Kumar | Professional Portfolio

<row wrap="wrap" gap={1}>
  {#each [["PORTFOLIO","LIVE","#00a65a"],["EXPERIENCE","5+ YEARS","#007ec6"],["DATA","ENGINEERING","#e67e22"],["ARTIFICIAL","INTELLIGENCE","#8957e5"]] as item}
    <row gap={0} radius="sm" clip={true}>
      <box background="#555555" padding={1}><text color="#ffffff" weight="medium" size="xs">{item[0]}</text></box>
      <box background={item[2]} padding={1}><text color="#ffffff" weight="medium" size="xs">{item[1]}</text></box>
    </row>
  {/each}
</row>

## 👋 About Me

I am a Senior Data Engineer with 5+ years of professional experience in Data Engineering, Cloud Computing, Big Data Processing, and Analytics, with a growing focus on Artificial Intelligence and Generative AI.

My professional journey includes working with organizations such as **IQVIA, Deloitte, and Capgemini**.

## 🛠️ Services We Offer

| Technical Services | Non-Technical Services |
|---|---|
| Data Engineering | Copywriting |
| AI Data Engineering | Career Guidance |
| Databricks Data Engineering | Resume Review |
| Azure Data Engineering | Consulting |
| Full Stack Development | Interview Preparation |

---

## Step 4: Commit changes

Once the Preview looks correct, click **Commit changes**.

**You don't need to rewrite the entire README.** The Markdown content I provided earlier is compatible with GitHub. Most likely, you only need to remove the outer code-block backticks. Keep the internal code block used for the repository folder structure.
