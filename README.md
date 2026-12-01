# Your GitHub Learning Lab Repository for Introducing GitHub

Welcome to **your** repository for your GitHub Learning Lab course. This repository will be used during the different activities that I will be guiding you through. See a word you don't understand? We've included an emoji 📖 next to some key terms. Click on it to see its definition.

Oh! I haven't introduced myself...

I'm the GitHub Learning Lab bot and I'm here to help guide you in your journey to learn and master the various topics covered in this course. I will be using Issue and Pull Request comments to communicate with you. In fact, I already added an issue for you to check out.

![issue tab](https://lab.github.com/public/images/issue_tab.png)

I'll meet you over there, can't wait to get started!

This course is using the :sparkles: open source project [reveal.js](https://github.com/hakimel/reveal.js/). In some cases we’ve made changes to the history so it would behave during class, so head to the original project repo to learn more about the cool people behind this project.

## Building the slideshow

Use Ruby 3.3.13 (see `.ruby-version`), Bundler 4.0.23, and Node.js 24.
Run `script/setup`, then `script/cibuild` to build and check internal links.
For a local preview, run `script/server --baseurl /github-slideshow`.

The only slide lives in `_posts/0000-01-01-intro.md`. Add Markdown posts to
extend the deck. The Moon theme, Markdown, highlighting, and speaker notes
use reveal.js 6.0.2. After an npm update, run `node script/vendor-reveal.mjs`
and commit the refreshed `assets/reveal` files together with the lockfile.
Only browser runtime assets are published; upstream demos and servers are excluded.

### GitHub Pages

The Pages workflow builds and validates pull requests with the locked dependencies.
After merging the security update, select **Settings → Pages → Build and
deployment → Source → GitHub Actions**, then run **Build and deploy slideshow**.
This replaces the legacy GitHub Pages build, whose fixed dependency bundle cannot
use all the security patches. The deployment job runs only for `master` and has
separate Pages permissions; pull request builds have read-only access.

See `SECURITY-REVIEW.md` for the security review and validation limits.
