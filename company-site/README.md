# DynamicFix company website

Open `dist/index.html` after extracting the ZIP to use the ready-built website.
You can also deploy the contents of `dist/` to any static web host.

## Edit the source

- `src/index.template.html` contains the shared page shell.
- `src/pages/` contains the Home, Company, Services, Solutions, Industries, Project Brief, Support, Compare, Checklist, Search and Contact page templates.
- `build.py` defines page titles and descriptions.
- `src/sections/` contains separate HTML files for the header, hero, services, solutions, process, about, FAQs, contact and footer.
- `src/styles/` contains base, layout, section and responsive CSS.
- `src/scripts/` contains the solution selector and WhatsApp enquiry logic.
- `src/assets/` contains the hero image.

After editing, run `python3 build.py` from the project folder. The build uses Python 3's standard library. It regenerates `dist/` from `src/`.

The enquiry form opens WhatsApp with a prepared message for the visitor to review and send. WhatsApp requires internet access. The HR, recruitment, register and catalogue entries in Solutions describe services customers can enquire about.
