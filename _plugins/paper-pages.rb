# Generates one page per entry in _bibliography/papers.bib at /publications/<key>/.
# Each page carries Google Scholar (Highwire Press) citation_* meta tags, rendered
# by _includes/metadata.liquid when page.paper is set, and uses _layouts/paper.liquid.
require "bibtex"

module PaperPages
  # Fields that only drive the site's own rendering; left out of the shown BibTeX.
  SITE_ONLY_FIELDS = %i[abbr preview selected award award_name website code blog links html bibtex_show abstract].freeze

  class Generator < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      scholar = site.config["scholar"] || {}
      bib_path = File.join(site.source, (scholar["source"] || "_bibliography").sub(%r{^/}, ""), scholar["bibliography"] || "papers.bib")
      return unless File.exist?(bib_path)

      bib = BibTeX.open(bib_path, filter: :latex)
      bib.each do |entry|
        next unless entry.respond_to?(:key) && entry.respond_to?(:title)

        site.pages << build_page(site, entry)
      end
    end

    private

    def clean(value)
      value.to_s.gsub(/[{}]/, "").gsub(/\s+/, " ").strip
    end

    def build_page(site, entry)
      authors = entry.author ? entry.author.map { |n| { "first" => clean(n.first), "last" => clean(n.last) } } : []
      # "and others" in BibTeX means et al.: not a real author for Scholar.
      et_al = authors.reject! { |a| a["last"].casecmp?("others") && a["first"].empty? } ? true : false
      venue = clean(entry[:booktitle] || entry[:journal])
      year = clean(entry.year)
      arxiv = clean(entry[:arxiv])

      paper = {
        "key" => entry.key.to_s,
        "type" => entry.type.to_s,
        "title" => clean(entry.title),
        "authors" => authors,
        "et_al" => et_al,
        "self_author" => self_author?(site, authors),
        "year" => year,
        "venue" => venue,
        "is_conference" => entry.type.to_s == "inproceedings",
        "abbr" => clean(entry[:abbr]),
        "abstract" => clean(entry[:abstract]).gsub('\\%', "%"),
        "arxiv" => arxiv,
        "pdf_url" => arxiv.empty? ? nil : "https://arxiv.org/pdf/#{arxiv}",
        "preview" => clean(entry[:preview]),
        "award_name" => clean(entry[:award_name]),
        "award" => clean(entry[:award]),
        "code" => clean(entry[:code]),
        "website" => clean(entry[:website]),
        "blog" => clean(entry[:blog]),
        "html" => clean(entry[:html]),
        "bibtex" => bibtex_for(entry),
      }

      page = Jekyll::PageWithoutAFile.new(site, site.source, File.join("publications", entry.key.to_s), "index.html")
      page.content = ""
      page.data.merge!(
        "layout" => "paper",
        "title" => paper["title"],
        "description" => [venue, year].reject(&:empty?).join(", "),
        "paper" => paper,
        "sitemap" => true
      )
      page
    end

    def bibtex_for(entry)
      fields = entry.fields.reject { |name, _| SITE_ONLY_FIELDS.include?(name) }
      lines = fields.map { |name, value| "  #{name} = {#{value.to_s.gsub(/\s+/, " ")}}" }
      "@#{entry.type}{#{entry.key},\n#{lines.join(",\n")}\n}"
    end

    def self_author?(site, authors)
      scholar = site.config["scholar"] || {}
      last_names = Array(scholar["last_name"])
      first_names = Array(scholar["first_name"])
      authors.any? { |a| last_names.include?(a["last"]) && first_names.include?(a["first"]) }
    end
  end
end
