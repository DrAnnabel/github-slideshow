require 'html-proofer'

baseurl = ENV.fetch('JEKYLL_BASEURL', '/github-slideshow')
options = { disable_external: true, ignore_missing_alt: true }
options[:swap_urls] = { /^#{Regexp.escape(baseurl)}(?=\/|$)/ => '' } unless baseurl.empty?
HTMLProofer.check_directory('_site', options).run
