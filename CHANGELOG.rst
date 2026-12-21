=========
Changelog
=========

Unreleased
==========

* fix: Discover frontend-editable models on first use instead of in
  ``AppConfig.ready()``. Discovery builds admin forms, which can query the
  database (django CMS grouper admins look up the current site), so every
  management command printed Django's "Accessing the database during app
  initialization" ``RuntimeWarning``.
  See https://github.com/django-cms/djangocms-text/pull/205 for the same
  problem in the Filer image contrib app.

1.1.1 (2026-12-11)
==================

* fix: Keep the inline toolbar visible and return focus to the editor when
  closing a toolbar dropdown with its toggle button.
  See https://github.com/django-cms/djangocms-text/pull/227.
* fix: Align modal toolbar icons, remove the modal editing area's focus ring,
  and reveal a hidden inline toolbar before focusing it with ``Alt+F10``.
  See https://github.com/django-cms/djangocms-text/pull/228.
* fix: Honor CKEditor 4 ``removePlugins``, ``disallowedContent``, and
  ``extraAllowedContent`` in ``TEXT_EDITOR_SETTINGS`` by extending the built-in
  settings while preserving their restrictions. Support string and object
  content rules. Reject rules that strip internal CMS plugin markers or their
  built-in attributes to prevent child plugins from being deleted on save.
  See https://github.com/django-cms/djangocms-text/issues/230.
* translations: Complete the missing accessibility and Filer image labels in
  31 locales, bringing all 33 catalogs to full translation coverage.
* ci: Update pre-commit hooks.
  See https://github.com/django-cms/djangocms-text/pull/229.

1.1.0 (2026-11-18)
==================

* feat: Add keyboard navigation to TipTap toolbars, dropdowns, link suggestions,
  and dialogs, including ``Alt+F10`` to focus the toolbar and Escape to leave
  inline editing. Improve accessibility labels and focus handling.
  See https://github.com/django-cms/djangocms-text/pull/221.
* fix: Add fallback brightness for CKEditor 4 icons in dark mode.
  See https://github.com/django-cms/djangocms-text/pull/222.
* fix: Give temporary models in migration 0003 an explicit app label to avoid
  conflicts with registered models, by @teddygood.
  See https://github.com/django-cms/djangocms-text/pull/224.
* fix: Resolve editor, child-plugin, and HTML sanitization settings on each use
  so changes made with ``override_settings`` take effect without restarting.
  See https://github.com/django-cms/djangocms-text/pull/225.
* deprecation: Mark the ``djangocms_text_ckeditor`` compatibility package,
  ``TEXT_ADDITIONAL_TAGS``, non-dictionary ``TEXT_ADDITIONAL_ATTRIBUTES``, and
  the ``clean_html(full=...)`` argument for removal in 2.0.
  See https://github.com/django-cms/djangocms-text/pull/225.
* chore: Include translation source files and license files in packages, and
  remove obsolete Aldryn scaffolding and legacy build/test configuration.
  See https://github.com/django-cms/djangocms-text/pull/225.
* ci: Update pre-commit hooks.
  See https://github.com/django-cms/djangocms-text/pull/223.

**New Contributors**

* @teddygood made their first contribution in https://github.com/django-cms/djangocms-text/pull/224.

1.0.2 (2026-10-15)
==================

* fix: Empty plugin menu shown by @fsbraun in https://github.com/django-cms/djangocms-text/pull/213
* fix language for obj in get_available_urls by @stahlnow in https://github.com/django-cms/djangocms-text/pull/216
* fix: CKEditor 4 removed images by @fsbraun in https://github.com/django-cms/djangocms-text/pull/219
* ci: add Python 3.15 to CI by @vinitkumar in https://github.com/django-cms/djangocms-text/pull/217

**New Contributors**

* @stahlnow made their first contribution in https://github.com/django-cms/djangocms-text/pull/216
* @vinitkumar made their first contribution in https://github.com/django-cms/djangocms-text/pull/217


1.0.1 (2026-09-08)
==================

* fix: Failed with static file storage

1.0.0 (2026-09-07)
===================

* feat: django CMS 5.1 API update, drop django CMS 3.11, 4.1 support
* security: Enforce permissions for copied child plugins, link resolution,
  filer URLs, and message retrieval.
* security: Validate and limit embedded images before storage.
* security: Upgrade TipTap, replace Showdown with sanitized Markdown parsing,
  remove unused Quill, and harden the legacy CKEditor 4 integration.
* security: Stop creating temporary Text plugin records from GET requests.

0.9.11 (2026-08-17)
===================

* fix: Prevent stored XSS in HTMLField by @fsbraun in https://github.com/django-cms/djangocms-text/pull/196
* fix: Publishing ignored inline editing changes by @fsbraun in https://github.com/django-cms/djangocms-text/pull/204
* fix: Avoid db access during startup for contrib.filer_image by @fsbraun in https://github.com/django-cms/djangocms-text/pull/205

0.9.10 (2026-07-03)
===================

* feat: Render icon for empty text-enabled plugins when editing by @fsbraun in https://github.com/django-cms/djangocms-text/pull/168
* fix: In RTL languages the modal was mispositioned by @fsbraun in https://github.com/django-cms/djangocms-text/pull/193

0.9.9 (2026-06-13)
==================

* fix: Cleaning orphaned child plugins left the plugin tree corrupted by @fsbraun in https://github.com/django-cms/djangocms-text/pull/185
* fix: Block toolbar item clicks sometimes were lost by @fsbraun in https://github.com/django-cms/djangocms-text/pull/186
* fix: p, and h1...h6 were nested by block toolbar by @fsbraun in https://github.com/django-cms/djangocms-text/pull/189
* fix: Link form did not get fully populated by @fsbraun in https://github.com/django-cms/djangocms-text/pull/188


0.9.8 (2026-05-29)
==================

* fix: support ordered list display in plugin via normalize.css by @metaforx in https://github.com/django-cms/djangocms-text/pull/176
* fix: Link dialog did not show in modal by @fsbraun in https://github.com/django-cms/djangocms-text/pull/179
* fix: Neighboring CSS contexts could cover block toolbar by @fsbraun in https://github.com/django-cms/djangocms-text/pull/180
* fix: Double-click handler triggered when inline editing non-rich text by @fsbraun in https://github.com/django-cms/djangocms-text/pull/181

**New Contributors**

* @metaforx made their first contribution in https://github.com/django-cms/djangocms-text/pull/176

0.9.7 (2026-05-07)
==================

* feat: Allow dynamic extensions of tiptap editor by @fsbraun in https://github.com/django-cms/djangocms-text/pull/167
* fix: Create dblClick guard to capture dblClick + drag by @fsbraun in https://github.com/django-cms/djangocms-text/pull/164
* fix: Clamp toolbar to the viewport by @fsbraun in https://github.com/django-cms/djangocms-text/pull/165
* fix: Doubleclick handler swallowed dbl clicks on child plugins by @fsbraun in https://github.com/django-cms/djangocms-text/pull/169
* fix: Resize dialog on Safari by @fsbraun in https://github.com/django-cms/djangocms-text/pull/171
* fix: Remove unused JavaScript file from ckeditor4 config by @fsbraun in https://github.com/django-cms/djangocms-text/pull/174

0.9.6 (2026-04-09)
==================

* fix: Memory leak when updating inline editors

0.9.5 (2026-04-08)
==================

* feat: Allow inline editing with wrappers (custom `text.html` template)
* feat: Improve performance
* feat: Improve markdown detection on paste
* fix: Tiptap added an empty paragraph after heading-only content
* fix: Avoid initial scrolling in change views
* fix: Make inline toolbar positioned absolutely and sticky using javascript
* fix: Show cursor in empty HTMLFields
* fix: Revert on cancel was called for non-editor modals

0.9.4 (2026-03-15)
==================

* feat: Upgrade to Tiptap 3 by @fsbraun in https://github.com/django-cms/djangocms-text/pull/149
* feat: Unregister unused extensions (keeps html clean) by @fsbraun in https://github.com/django-cms/djangocms-text/pull/154
* fix: Inline editing crashed with CKEditor4 by @fsbraun in https://github.com/django-cms/djangocms-text/pull/148
* fix: Stacked inline did not initialize RTE when adding an item by @fsbraun in https://github.com/django-cms/djangocms-text/pull/150
* fix: Defining `TEXT_EDITOR_SETTINGS` in settings.py removed all default settings by @fsbraun in https://github.com/django-cms/djangocms-text/pull/152
* fix: Add test for pasting markdown and admin editor initialization by @fsbraun in https://github.com/django-cms/djangocms-text/pull/153
* fix: Remove unused CKEditor 4 sample files by @fsbraun in https://github.com/django-cms/djangocms-text/pull/155
* chore: Add `THIRD_PARTY_LICENSES.txt` to published package by @fsbraun in https://github.com/django-cms/djangocms-text/pull/151
* chore: Update locales
* docs: fix broken link about placeholder config by @dnlzrgz in https://github.com/django-cms/djangocms-text/pull/145

**New Contributors**

* @dnlzrgz made their first contribution in https://github.com/django-cms/djangocms-text/pull/145

0.9.3 (22-08-2025)
==================

* fix: Fixed issues for non-CMS installations and added test coverage for non-CMS installations by @Grosskopf in https://github.com/django-cms/djangocms-text/pull/119
* fix: Respect plugin language for link field by @fsbraun in https://github.com/django-cms/djangocms-text/pull/113

@Grosskopf made their first contribution in https://github.com/django-cms/djangocms-text/pull/119

0.9.2 (10-08-2025)
==================

* fix: Broken linkfield selector by @fsbraun in https://github.com/django-cms/djangocms-text/pull/105
* fix: Trim values in linkfield by @fsbraun in https://github.com/django-cms/djangocms-text/pull/107
* fix: Remove `static` command around JS assets of the toolbar by @fsbraun in https://github.com/django-cms/djangocms-text/pull/106
* chore: Introduce dynamic badges by @mrbazzan in https://github.com/django-cms/djangocms-text/pull/108

@mrbazzan made their first contribution in https://github.com/django-cms/djangocms-text/pull/108

0.9.1 (12-06-2025)
==================

* fix: Dynamic link dropdoen did not show by @fsbraun in https://github.com/django-cms/djangocms-text/pull/103
* feat: Added markdown short cut for links - ``[link] (https://example.com)`` by @fsbraun in https://github.com/django-cms/djangocms-text/pull/103

0.9.0 (10-06-2025)
==================
* feat: Add support for pasting Markdown by @fsbraun in https://github.com/django-cms/djangocms-text/pull/100
* feat: extend tiptap table to have a (configurable) class attribute by fsbraun in https://github.com/django-cms/djangocms-text/pull/76

0.8.8 (05-06-2025)
==================
* fix: Text-enabled plugins could not be added in django CMS 3.x by fsbraun in https://github.com/django-cms/djangocms-text/pull/99

0.8.7 (30-05-2025)
==================
* fix: table icons of inline ckeditor respect dark mode by @PeterW-LWL in https://github.com/django-cms/djangocms-text/pull/92
* feat: Add `CKEDITOR_BASEPATH` configuration for CKEditor 4 by @fsbraun in https://github.com/django-cms/djangocms-text/pull/94

**New Contributor**

@PeterW-LWL made their first contribution in https://github.com/django-cms/djangocms-text/pull/92

0.8.6 (23-05-2025)
==================

* fix: Adding text-enabled plugins failed after adding first plugin by @fsbraun in https://github.com/django-cms/djangocms-text/pull/91
* fix: Crashed if `STATIC_URL` was not set by @fsbraun

0.8.5 (15-05-2025)
==================

* fix: Quit atomic block for mysql migration by @fsbraun in https://github.com/django-cms/djangocms-text/pull/85
* fix: Support django CMS 5 data bridge for text-enabled plugins by @fsbraun in https://github.com/django-cms/djangocms-text/pull/87


0.8.4 (09-05-2025)
==================

* fix: Make toolbar sticky in modal by @fsbraun in https://github.com/django-cms/djangocms-text/pull/71
* fix(nh3): By default allow for data- and aria- attributes in HTML by @fsbraun in https://github.com/django-cms/djangocms-text/pull/84
* fix(nh3): Dictionary unpacking issue by @DmytroLitvinov in https://github.com/django-cms/djangocms-text/pull/77
* fix: Add patched moona-lisa theme supporting dark-mdoe by @fsbraun in https://github.com/django-cms/djangocms-text/pull/80
* fix: Typo in warning by @wfehr in https://github.com/django-cms/djangocms-text/pull/81
* fix: Add styling for bare django admin by @fsbraun in https://github.com/django-cms/djangocms-text/pull/75


0.8.3 (27-03-2025)
==================

* fix: Redraw errors with django CMS 5
* fix: z-index of top toolbar to hover above rest of UI

0.8.2 (26-03-2025)
==================

* fix: Add warning due to changed CKEditor 4 setting by @fsbraun in https://github.com/django-cms/djangocms-text/pull/68
* fix: Checks at startup crashed


0.8.0 (12-03-2025)
==================

* fix(settings): Remove duplication of Link and Unlink from HTMLField default settings by @DmytroLitvinov in https://github.com/django-cms/djangocms-text/pull/67
* fix: add migration to remove old ckeditor table by @earthcomfy in https://github.com/django-cms/djangocms-text/pull/61
* fix: InlineAdmin signals were missed by @fsbraun
* fix: Leaner event management by @fsbraun

**New Contributors**

* @DmytroLitvinov made their first contribution in https://github.com/django-cms/djangocms-text/pull/67
* @earthcomfy made their first contribution in https://github.com/django-cms/djangocms-text/pull/61

0.7.1 (04-03-2025)
==================

* fix: Fix issue failing intiialization of HTMLFields in the admin by @fsbraun

0.7.0 (02-03-2025)
==================

* fix: Avoid downcasting of text-enabled child plugins if plugins are already downcasted by @fsbraun in https://github.com/django-cms/djangocms-text/pull/58
* fix: ModuleNotFoundError when CMS is not installed by @fsbraun in https://github.com/django-cms/djangocms-text/pull/56
* fix: Chrome focus issue, django CMS 5 support by @fsbraun in https://github.com/django-cms/djangocms-text/pull/64

0.6.0 (06-02-2025)
==================

* fix: Remove cms imports where not necessary by @fsbraun in  https://github.com/django-cms/djangocms-text/pull/56
* fix: Avoid downcasting of text-enabled child plugins if plugins are already downcasted by @fsbraun in https://github.com/django-cms/djangocms-text/pull/58

0.5.3 (18-01-2025)
==================
* fix: Markup error disabled the block toolbar in inline editing
* fix: Handle partial page updates

0.5.2 (16-01-2025)
==================

* feat: Add text color from list of options by @fsbraun in https://github.com/django-cms/djangocms-text/pull/48
* feat: allows an ``admin_css: tuple`` in ``RTEConfig`` for a list of CSS files only to be loaded into the admin for the editor by @fsbraun in https://github.com/django-cms/djangocms-text/pull/49
* feat: Add configurable block and inline styles for Tiptap by @fsbraun in https://github.com/django-cms/djangocms-text/pull/51
* fix: Update CKEditor4 vendor files to work with CMS plugins
* fix: Update icon paths for CKEditor4

0.5.1 (30-12-2024)
==================

* fix: Proper registration of third-party RTE (CKEditor4 or 5, or other) by @fsbraun in https://github.com/django-cms/djangocms-text/pull/47

0.5.0 (28-12-2024)
==================

* feat: Add table support for TipTap editor by @fsbraun in https://github.com/django-cms/djangocms-text/pull/42
* feat: Improved dynamic link ui for tiptap editor by @fsbraun in https://github.com/django-cms/djangocms-text/pull/41
* feat: Improve tiptap-integration of toolbars for better UX by @fsbraun in https://github.com/django-cms/djangocms-text/pull/43
* fix: Clean up ckeditor4 vendor files by @fsbraun in https://github.com/django-cms/djangocms-text/pull/39
* fix: remove cke5 code by @fsbraun in https://github.com/django-cms/djangocms-text/pull/40

0.4.0 (11-12-2024)
==================

* feat: Remove explicit django CMS dependency by @fsbraun in https://github.com/django-cms/djangocms-text/pull/36
* feat: Integrate Jest for JavaScript testing with CI setup by @sourcery-ai in https://github.com/django-cms/djangocms-text/pull/28
* fix: Add row needs to initialize new editor instances for inline admins by @fsbraun in https://github.com/django-cms/djangocms-text/pull/37
* tests: Add missing tests by @fsbraun in https://github.com/django-cms/djangocms-text/pull/29
* ci: pre-commit autoupdate by @pre-commit-ci in https://github.com/django-cms/djangocms-text/pull/33
* tests: Add CKEditor integration tests and update dependencies by @sourcery-ai in https://github.com/django-cms/djangocms-text/pull/32
* build(deps): bump codecov/codecov-action from 4 to 5 by @dependabot in https://github.com/django-cms/djangocms-text/pull/26

0.3.3 (05-11-2024)
==================

* feat: Add initial djangocms-link support by @fsbraun in https://github.com/django-cms/djangocms-text/pull/22
* feat: Added support for djangocms-link url endpoint by @fsbraun in https://github.com/django-cms/djangocms-text/pull/23
* fix: Add missing styles for add/edit plugin dialog by @fsbraun in https://github.com/django-cms/djangocms-text/pull/24
* fix: Events prevented selection from link dropdown by @fsbraun in https://github.com/django-cms/djangocms-text/pull/25


0.3.2 (07-10-2024)
==================

* fix: Improve inline editing experience for django CMS v3


0.3.1 (02-10-2024)
==================

* feat: Moved CKEditor 5 code to https://github.com/django-cms/djangocms-text-ckeditor5
  due to licensing issues


0.3.0 (26-09-2024)
==================

* feat: Inline editor for CharField (no-frills editor)
* feat: Auto-detection of inline-editable fields (HTMLFormField and CharField)
  in both models and plugins
* feat: Enable inline-editing for models that support
  ``{% render_model instance "field_name" "field_name" %}`` command (renders the
  named field of the instance and opens an editor with only this field in the
  frontend) available since django CMS 3.0 - requires their admin to have the
  ``FrontendEditableAdmin`` mixin
* fix: HTML editor size in modals of text plugin independent of the row attribute
* fix: Made URL target selection available in HTMLFields
* fix: Balloon toolbar (for block commands, typically positioned left of the
  current editing line) now allows for scrolling


0.2.3 (03-09-2024)
==================

* feat: Make HTMLField resizable
* fix: Reset some style for HTMLFields


0.2.2 / 0.2.1 (20-08-2024)
==========================

* fix: Let the migration only convert djangocms-text-ckeditor plugins if a corresponding table exists in the database
* fix: Let webpack import js map files from node libraries to remove references to non-existing map files in the js bundles
* fix: Unnecessary call to ``static`` in widget Media class made djangocms-text fail with manifest file storages

0.2.0 (24-07-2024)
==================

* feat: Add migration for djangocms-text-ckeditor fields by @fsbraun in https://github.com/django-cms/djangocms-text/pull/13


0.1.3 (16-06-2024)
==================

* docs: Call webpack with npx, so that the local installation is found by @MacLake in https://github.com/django-cms/djangocms-text/pull/11
* Fix: Allow empty `installed_plugins`
* fix: Prepare css for drag / swipe in rtl mode by @fsbraun in https://github.com/django-cms/djangocms-text/pull/9
* fix: Add bundles to build

**New Contributor**

@MacLake made their first contribution in https://github.com/django-cms/djangocms-text/pull/11

0.1.0 (First alpha)
===================

* Initial release for testing
* Basic functionality for TipTap editor
