/**
 * @license Copyright (c) 2003-2022, CKSource Holding sp. z o.o. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

/* eslint-env es6 */
/* jshint esversion: 6 */
/* global document, window, console */


import './ckeditor4_plugins/cmsplugins/plugin';
import './ckeditor4_plugins/cmsresize/plugin';
import './ckeditor4_plugins/cmswidget/plugin';

// Disallowed rules accept strings or objects, but unlike allowed rules they
// cannot be combined in an array. Normalize object rules through CKEditor so
// overlapping element names and named rules cannot overwrite the defaults.
function mergeDisallowedContent(defaultRules, siteRules, requiredContent) {
    if (!siteRules) {
        return defaultRules;
    }
    const filter = new CKEDITOR.filter(requiredContent);
    try {
        filter.disallow(defaultRules);
        filter.disallow(siteRules);
        // Missing CMS markers or attributes can make clean_plugins() delete
        // child plugins on save. Reject these settings before editing begins.
        if (!filter.check(requiredContent)) {
            throw new Error('CKEditor 4 disallowedContent must preserve the cms-plugin element ' +
                'and its built-in attributes (id, title, name, alt, render-plugin, type).');
        }
        if (typeof siteRules === 'string') {
            return defaultRules + ';' + siteRules;
        }
        const rules = {};
        filter.disallowedContent.forEach((rule, index) => {
            rules['$cms' + index] = rule;
        });
        return rules;
    } finally {
        filter.destroy();
    }
}

// Configure cmsplugin


window.cms_editor_plugin = {

    _editors: {},
    _CSS: [],

    options: {
        // ckeditor default settings, will be overwritten by CKEDITOR_SETTINGS
        language: 'en',
        readOnly: false,
        skin: 'moono-lisa',
        toolbar_CMS: [
            ['Undo', 'Redo'],
            ['CMSPlugins', 'cmswidget', '-', 'ShowBlocks'],
            ['Format', 'Styles'],
            ['TextColor', 'BGColor', '-', 'PasteText', 'PasteFromWord'],
            ['Scayt'],
            ['Maximize', ''],
            '/',
            ['Bold', 'Italic', 'Underline', 'Strike', '-', 'Subscript', 'Superscript', '-', 'RemoveFormat'],
            ['JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock'],
            ['HorizontalRule'],
            ['NumberedList', 'BulletedList'],
            ['Outdent', 'Indent', '-', 'Blockquote', '-', 'Link', 'Unlink', '-', 'Table']
        ],
        toolbar_HTMLField: [
            ['Undo', 'Redo'],
            ['ShowBlocks'],
            ['Format', 'Styles'],
            ['TextColor', 'BGColor', '-', 'PasteText', 'PasteFromWord'],
            ['Scayt'],
            ['Maximize', ''],
            '/',
            ['Bold', 'Italic', 'Underline', 'Strike', '-', 'Subscript', 'Superscript', '-', 'RemoveFormat'],
            ['JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock'],
            ['HorizontalRule'],
            ['NumberedList', 'BulletedList'],
            ['Outdent', 'Indent', '-', 'Blockquote', '-', 'Link', 'Unlink', '-', 'Table']
        ],
        allowedContent: false,
        extraAllowedContent: 'cms-plugin[id,title,name,alt,render-plugin,type]',
        disallowedContent: 'script;style;iframe;object;embed;link;meta;base;form;*[on*]',
        toolbarCanCollapse: false,
        removePlugins: 'resize,flash,exportpdf,preview,print,iframe,forms,sourcearea,sourcedialog',
        extraPlugins: ''
    },

    // initializes the editor on the target element, with the given html code
    create: function(el, inModal, content, settings, save_callback) {
        const all_options = Object.assign({}, this.options, settings.options);

        // Keep the built-in restrictions while allowing sites to add rules.
        // Server-side sanitization happens only after submit and cannot protect
        // the administrator while CKEditor parses.
        all_options.allowedContent = false;
        all_options.extraAllowedContent = [
            this.options.extraAllowedContent, settings.options.extraAllowedContent
        ].filter(Boolean);
        all_options.disallowedContent = mergeDisallowedContent(
            this.options.disallowedContent, settings.options.disallowedContent, this.options.extraAllowedContent
        );
        all_options.removePlugins = Array.from(new Set(
            [this.options.removePlugins, settings.options.removePlugins]
                .filter(Boolean).join(',').split(',').map((name) => name.trim()).filter(Boolean)
        )).join(',');
        if (CKEDITOR.dtd.$cdata) {
            delete CKEDITOR.dtd.$cdata.script;
            delete CKEDITOR.dtd.$cdata.style;
        }

        // add extra plugins that we absolutely must have
        all_options.extraPlugins = all_options.extraPlugins +=
            ',CMSPlugins,cmswidget,cmsresize,widget';

        if (typeof all_options.toolbar === 'string' && ('toolbar_' + all_options.toolbar) in all_options) {
            all_options.toolbar = all_options['toolbar_' + all_options.toolbar];
        }

        if (CKEDITOR.dtd['cms-plugin'] === undefined) {
            document.createElement('cms-plugin');
            CKEDITOR.dtd['cms-plugin'] = CKEDITOR.dtd.div;
            CKEDITOR.dtd.$inline['cms-plugin'] = 1;
            // has to be here, otherwise extra <p> tags appear
            CKEDITOR.dtd.$nonEditable['cms-plugin'] = 1;
            CKEDITOR.dtd.$transparent['cms-plugin'] = 1;
            CKEDITOR.dtd.body['cms-plugin'] = 1;

            // add additional plugins (autoloads plugins.js)
            CKEDITOR.skin.addIcon('CMSPlugins', settings.static_url +
                '/icons/cmsplugins.svg');
            CKEDITOR.disableAutoInline = true
        };
        if (!(el.id in this._editors)) {
            if (el.tagName === 'TEXTAREA') {
                const editor = CKEDITOR.replace(el, all_options);
                this._editors[el.id] = editor;

                // Maximize editor if alone in modal
                if (inModal) {

                    setTimeout(() => editor.execCommand('maximize'), 300);
                }
            } else {
                const editor = CKEDITOR.inline(el, all_options);
                this._editors[el.id] = editor;
                el.addEventListener('blur', save_callback);
                editor.on('change', () => el.dataset.changed='true');
                // Let ckeditor first add its styles
                setTimeout(this._manageStyles, 200);
            }
        }
    },

    _manageStyles: function () {
        const styles = document.querySelectorAll('link[rel="stylesheet"][type="text/css"][href*="ckeditor4"]');
        if (styles.length > 0) {
            // Styles are installed in the document head, but we need to clone them
            // for later recovery
            styles.forEach((style) => {
                    if (cms_editor_plugin._CSS.indexOf(style) === -1) {
                        cms_editor_plugin._CSS.push(style.cloneNode(true));
                    }
                }
            );
        } else {
            cms_editor_plugin._CSS.forEach((style) => document.head.appendChild(style));
        }
    },

    // returns the edited html code
    getHTML: function(el) {
        return this._editors[el.id].getData();
    },

    // returns the edited content as json
    getJSON: function(el) {
        return undefined;
    },

    // destroy the editor
    destroyEditor: function(el) {
        this._editors[el.id].destroy();
        delete this._editors[el.id];
    }
};
