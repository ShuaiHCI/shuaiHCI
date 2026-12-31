Hi, this is shuai's personal webpage repo.
If you like this webpage template, feel free to star and fork it.

### Site pages

`index.html` is Home. Group, Publications, News, and Activities have separate static pages that share `personal_webpage_files/academic-pages.css`. Home lists current projects. The Group page introduces the Human-Aware AI (HAAI) Research Group within the ISCAS HCI Lab and lists its members, openings and funding.

### Maintaining research areas

The homepage presents human–AI collaboration and hybrid intelligence through research contributions, rather than application domains. Each `.paper` in `publications.html` has a pipe-separated `data-areas` attribute.

| Category key | Scope |
| --- | --- |
| `User Modeling` | Understanding or modeling human goals, beliefs, intentions, capabilities, preferences, and behavior. Includes empirical user understanding, not only computational modeling. |
| `Trust Calibration` | Human confidence, appropriate reliance, calibration, and trust in human–AI teams. |
| `Explainable AI` | Explanations, transparency, interpretability, and understanding model or agent behavior. |
| `Human-AI Collaboration` | Collaborative roles, interaction mechanisms, deliberation, and complementary contributions. |
| `AI4Science / Social Science` | AI-assisted scientific work and agent-mediated social inquiry. An empirical user study alone is not enough for this label. |

List the primary research area first in `data-areas`. It sets the paper’s dot color on the timeline. The topic filters match every area listed. Include the four-digit publication year in each `.venue` so `personal_webpage_files/publications.js` can place the paper on the timeline.

Add `data-selected` to representative papers. Keep the research areas in the summary in sync with the tags and include the teaser image’s intrinsic width and height when a figure is available.

### Temporary selected-only view

Remove `data-selected-only` from the Publications section in `publications.html` to restore the Selected and All tabs, full timeline, and filters. The original paper entries and files are still in place. To restore the two related News items, remove `hidden` from the entries for “Living Inside the Black Box” and “adaptive prompt elicitation” in `news.html`.
