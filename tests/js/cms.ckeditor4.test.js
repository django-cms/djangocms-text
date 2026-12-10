import fs from 'fs';
import path from 'path';

jest.mock('../../private/js/ckeditor4_plugins/cmsplugins/plugin', () => ({}));
jest.mock('../../private/js/ckeditor4_plugins/cmsresize/plugin', () => ({}));
jest.mock('../../private/js/ckeditor4_plugins/cmswidget/plugin', () => ({}));

import '../../private/js/cms.ckeditor4';

describe('CKEditor 4 site settings', () => {
    let plugin;

    beforeAll(() => {
        // Exercise the shipped filter, including its string/object rule parser.
        window.CKEDITOR_BASEPATH = '/ckeditor/';
        window.eval(fs.readFileSync(path.resolve(__dirname,
            '../../djangocms_text/contrib/text_ckeditor4/static/djangocms_text/vendor/ckeditor4/ckeditor.js'
        ), 'utf8'));
        CKEDITOR.replace = jest.fn(() => ({}));
        CKEDITOR.inline = jest.fn(() => ({on: jest.fn()}));
        window.CMS = {$: jest.fn()};
        jest.requireActual('../../private/js/ckeditor4_plugins/cmsplugins/plugin');
        plugin = window.cms_editor_plugin;
    });

    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllMocks();
        plugin._editors = {};
    });

    afterEach(() => {
        jest.clearAllTimers();
        jest.useRealTimers();
    });

    function create(options = {}, inline = false) {
        const el = document.createElement(inline ? 'div' : 'textarea');
        el.id = 'editor';
        plugin.create(el, false, '', {options, static_url: '/static/'}, () => {});
        return (inline ? CKEDITOR.inline : CKEDITOR.replace).mock.calls[0][1];
    }

    function withFilter(options, check) {
        const filter = new CKEDITOR.filter([
            'p;u;script;style;iframe;object;embed;link;meta;base;form', options.extraAllowedContent
        ]);
        filter.disallow(options.disallowedContent);
        try {
            check(filter);
        } finally {
            filter.destroy();
        }
    }

    function expectBuiltInRules(filter) {
        expect(filter.check('cms-plugin[id,title,name,alt,render-plugin,type]')).toBe(true);
        for (const tag of ['script', 'style', 'iframe', 'object', 'embed', 'link', 'meta', 'base', 'form']) {
            expect(filter.check(tag)).toBe(false);
        }
        expect(filter.check('p[onclick]')).toBe(false);
    }

    it.each([false, true])('extends string settings (inline=%s)', (inline) => {
        const settings = Object.freeze({
            allowedContent: true,
            extraAllowedContent: 'p(lead)[onclick];script;iframe',
            disallowedContent: 'u',
            removePlugins: ' elementspath,resize,elementspath ',
            extraPlugins: 'custom'
        });
        const defaults = JSON.stringify(plugin.options);
        const options = create(settings, inline);

        expect(options.allowedContent).toBe(false);
        expect(options.removePlugins.split(',')).toEqual([
            ...plugin.options.removePlugins.split(','), 'elementspath'
        ]);
        expect(options.extraPlugins).toContain('custom');
        expect(options.extraPlugins).toContain('CMSPlugins,cmswidget,cmsresize,widget');
        withFilter(options, (filter) => {
            expectBuiltInRules(filter);
            expect(filter.check('p(lead)')).toBe(true);
            expect(filter.check('u')).toBe(false);
        });
        expect(JSON.stringify(plugin.options)).toBe(defaults);
    });

    it('combines object rules without replacing overlapping or named rules', () => {
        const extraAllowedContent = Object.freeze({
            p: Object.freeze({classes: 'lead,blocked', attributes: 'onclick'})
        });
        const disallowedContent = Object.freeze({
            '*': Object.freeze({classes: 'blocked'}),
            $cms0: Object.freeze({elements: Object.freeze({u: true})})
        });
        const settings = Object.freeze({extraAllowedContent, disallowedContent});
        const original = JSON.stringify(settings);
        const existingFilters = Object.keys(CKEDITOR.filter.instances);
        const options = create(settings);

        expect(Object.keys(CKEDITOR.filter.instances)).toEqual(existingFilters);
        withFilter(options, (filter) => {
            expectBuiltInRules(filter);
            expect(filter.check('p(lead)')).toBe(true);
            expect(filter.check('p(blocked)')).toBe(false);
            expect(filter.check('u')).toBe(false);
        });
        expect(JSON.stringify(settings)).toBe(original);
    });

    it.each([undefined, null, '', false])('keeps defaults for empty settings (%s)', (value) => {
        const options = create({
            extraAllowedContent: value, disallowedContent: value, removePlugins: value
        });
        expect(options.allowedContent).toBe(false);
        expect(options.removePlugins).toBe(plugin.options.removePlugins);
        withFilter(options, (filter) => {
            expectBuiltInRules(filter);
            expect(filter.check('u')).toBe(true);
        });
    });

    it.each(['u', {u: true}])('preserves child preview images with site restrictions (%s)', (rules) => {
        const options = create({disallowedContent: rules});
        const filter = CKEDITOR.plugins.registered.CMSPlugins.getPluginContentFilter({config: options});
        try {
            expectBuiltInRules(filter);
            expect(filter.check('picture')).toBe(true);
            expect(filter.check('img[src,alt]')).toBe(true);
            expect(filter.check('u')).toBe(false);
        } finally {
            filter.destroy();
        }
    });

    const invalidRules = [
        'cms-plugin',
        'p;cms-plugin',
        '*[id]',
        '*[i*]',
        'cms-plugin[*]',
        {'cms-plugin': true},
        {'*': {attributes: 'id'}},
        {$cms0: {elements: 'cms-plugin'}},
        {$marker: {elements: {'cms-plugin': true}, attributes: 'id'}},
        ...['id', 'title', 'name', 'alt', 'render-plugin', 'type'].map((attribute) =>
            'cms-plugin[' + attribute + ']'
        )
    ];

    it.each(invalidRules.flatMap((rules) => [[rules, false], [rules, true]]))(
        'rejects rules that strip CMS markers: %p (inline=%s)', (rules, inline) => {
            const settings = {disallowedContent: rules};
            const original = JSON.stringify(settings);
            const existingFilters = Object.keys(CKEDITOR.filter.instances);

            expect(() => create(settings, inline)).toThrow(/disallowedContent.*cms-plugin/);
            expect(CKEDITOR.replace).not.toHaveBeenCalled();
            expect(CKEDITOR.inline).not.toHaveBeenCalled();
            expect(plugin._editors).toEqual({});
            expect(Object.keys(CKEDITOR.filter.instances)).toEqual(existingFilters);
            expect(JSON.stringify(settings)).toBe(original);
        }
    );

    it.each(['cms-plugin{float}', 'cms-plugin(blocked)', '*[data-custom]'])(
        'allows restrictions that preserve built-in CMS markup: %s', (rules) => {
            withFilter(create({disallowedContent: rules}), expectBuiltInRules);
        }
    );
});
