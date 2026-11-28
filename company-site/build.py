"""Assemble the corporate website from shared sections and page templates."""

from html import escape
from pathlib import Path
import re
from shutil import copytree, rmtree
from tempfile import TemporaryDirectory
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "src"
OUTPUT = ROOT / "dist"
PAGES = {
    "index": ("Software, Websites & Digital Marketing", "DynamicFix builds business websites, custom software and digital marketing solutions from Guntur."),
    "company": ("Company", "Meet DynamicFix Tech Innovation Private Limited and learn how we work with your team."),
    "services": ("Services", "Explore DynamicFix custom software, website, e-commerce and digital marketing services."),
    "solutions": ("Solutions", "Explore DynamicFix solutions for HR, recruitment, site operations and sales."),
    "industries": ("Industries", "Explore business workflows for construction, retail and recruitment."),
    "project-brief": ("Project Brief", "Prepare a project brief, download a copy or share it with DynamicFix on WhatsApp."),
    "checklist": ("Project Readiness Checklist", "Prepare the information DynamicFix needs to scope and review your project."),
    "compare": ("Compare Project Options", "Compare DynamicFix website, custom software and digital marketing projects."),
    "search": ("Search", "Find DynamicFix services, business solutions and project tools."),
    "support": ("Support", "Contact DynamicFix for support with an existing website, application or campaign."),
    "contact": ("Contact", "Discuss a project with DynamicFix in Guntur and start a WhatsApp enquiry."),
}
ENQUIRY_LINK = re.compile(
    r'href="#contact" data-service="([^"]+)"(?: data-solution="([^"]+)")?'
)


def render_section(match):
    section = SOURCE / "sections" / (match[1] + ".html")
    return section.read_text(encoding="utf-8").rstrip()


def enquiry_link(match):
    from html import unescape

    params = {"service": unescape(match[1])}
    if match[2]:
        params["solution"] = unescape(match[2])
    return 'href="contact.html?' + escape(urlencode(params)) + '"'


def render_page(template, slug, title, description):
    content = (SOURCE / "pages" / (slug + ".html")).read_text(encoding="utf-8")
    page = template.replace("{{page-title}}", escape(title + " | DynamicFix"))
    page = page.replace("{{page-description}}", escape(description))
    page = page.replace("{{page-content}}", content.rstrip())
    page = re.sub(r"\{\{([a-z-]+)\}\}", render_section, page)
    active = f'href="{slug}.html"'
    page = page.replace(active, active + ' aria-current="page"')
    if slug != "index":
        page = ENQUIRY_LINK.sub(enquiry_link, page)
    return page


def build():
    template = (SOURCE / "index.template.html").read_text(encoding="utf-8")
    with TemporaryDirectory(dir=ROOT) as temporary:
        staged = Path(temporary) / "site"
        staged.mkdir()
        for slug, (title, description) in PAGES.items():
            page = render_page(template, slug, title, description)
            (staged / (slug + ".html")).write_text(page, encoding="utf-8")
        for folder in ("styles", "scripts", "assets"):
            copytree(SOURCE / folder, staged / folder)
        if OUTPUT.exists():
            rmtree(OUTPUT)
        staged.rename(OUTPUT)


if __name__ == "__main__":
    build()
