# Lists the game builds still hosted under _site/releases/ for the Older versions page (/releases/), as
# site.data['releases']: newest first, each with its release date from the changelog, or from _data/release_dates.yml
# for a release the changelog has no heading for. Builds older than profile_release in _config.yml are marked legacy:
# they predate the player profile, so on www.konkr.io they start without the player's progress and settings.
require 'date'

module Releases
  class Generator < Jekyll::Generator
    def generate(site)
      profile_release = Gem::Version.new(site.config.fetch('profile_release'))
      changelog = File.read(File.join(site.source, 'pages', '_changelog.md'))
      dates = (site.data['release_dates'] || {}).to_h { |version, date| [version.to_s, date.to_s] }
      dates.merge!(changelog.scan(%r{^v(\d+\.\d+\.\d+) <small>released (\d{4}-\d{2}-\d{2})</small>}).to_h)
      versions = Dir.children(File.join(site.source, '_site', 'releases'))
        .grep(/\A\d+\.\d+\.\d+\z/)
        .map { |name| Gem::Version.new(name) }
        .sort.reverse
      site.data['releases'] = versions.map do |version|
        date = dates[version.to_s]&.then { |text| Date.parse(text) }
        {
          'version' => version.to_s,
          'date' => date&.iso8601,
          'year' => date&.year,
          'month' => date&.strftime('%b'),
          'day' => date&.day,
          'legacy' => version < profile_release
        }
      end
    end
  end
end
