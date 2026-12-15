import { render } from 'preact';
import { FAQ_ITEMS, DataFormatConverterIntro, DataFormatConverterArticle } from './content';
import { SITE_BASE_URL } from '../common/siteBaseUrl';

describe('data-format-converter content', () => {
    it('keeps every FAQ answer self-contained and in parity with its structured-data answer', () => {
        expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(5);

        const securityAnswer = FAQ_ITEMS.find((item) => item.question === 'How secure is the online converter?');
        expect(securityAnswer?.answer).toBe(
            'The input you paste or drop is processed in this browser and is not uploaded by the converter. This site uses Google Analytics and Google AdSense, which use cookies and send usage data.'
        );

        FAQ_ITEMS.forEach((item) => {
            expect(typeof item.question).toBe('string');
            expect(item.question.trim().length).toBeGreaterThan(0);
            expect(typeof item.answer).toBe('string');
            expect(typeof item.answer === 'string' ? item.answer.trim().length : 0).toBeGreaterThan(0);
            expect(item.answer).toBe(item.structuredDataAnswer);
        });
    });

    it('has no duplicate questions in FAQ_ITEMS', () => {
        const questions = FAQ_ITEMS.map((item) => item.question.trim().toLowerCase());
        expect(new Set(questions).size).toBe(questions.length);
    });

    it('renders the intro section with lead description', () => {
        document.body.innerHTML = '<div id="test-intro"></div>';
        const root = document.getElementById('test-intro');

        render(<DataFormatConverterIntro />, root!);

        const heading = root!.querySelector('#data-format-converter-intro-heading');
        expect(heading).not.toBeNull();
        expect(heading!.textContent).toBe('About This Tool');

        const lead = root!.querySelector('.c-tool-article__lead');
        expect(lead).not.toBeNull();
        expect(lead!.textContent).toContain('Online Data Format Converter Tool');
        expect(lead!.textContent).toContain('JSON, XML, Properties and YAML');
    });

    it('renders the article with structured guide sections, links, and FAQs', () => {
        document.body.innerHTML = '<div id="test-article"></div>';
        const root = document.getElementById('test-article');

        render(<DataFormatConverterArticle />, root!);

        expect(root!.querySelector('#data-format-converter-features')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-usage')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-technology')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-limitations')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-future')).not.toBeNull();
        const privacy = root!.querySelector('#data-format-converter-privacy');
        expect(privacy).not.toBeNull();
        expect(privacy!.closest('section')!.textContent).toContain(
            'Your input is processed in this browser and is not uploaded by the tool. This site uses Google Analytics and Google AdSense cookies to measure usage and show ads.'
        );
        expect(root!.querySelector('#data-format-converter-troubleshooting')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-feedback')).not.toBeNull();
        expect(root!.querySelector('#data-format-converter-faqs')).not.toBeNull();

        const brandLinks = root!.querySelectorAll(`a[href="${SITE_BASE_URL}"]`);
        expect(brandLinks.length).toBeGreaterThan(0);

        const renderedFaqQuestions = root!.querySelectorAll('.c-tool-faq__item');
        expect(renderedFaqQuestions.length).toBe(FAQ_ITEMS.length);

        const features = root!.querySelector('#data-format-converter-features')!.closest('section');
        expect(features).not.toBeNull();
        expect(features!.textContent).toContain('Convert between JSON, XML, YAML, and Java .properties');
        expect(features!.textContent).toContain('Bidirectional conversion between all four formats');
        expect(features!.textContent).toContain('db.host');
        expect(features!.textContent).not.toContain('... and so on');
        expect(features!.textContent).not.toContain('JSON XML conversion');

        const limitations = root!.querySelector('#data-format-converter-limitations')!.closest('section');
        expect(limitations!.textContent).toContain('items.0');
        expect(limitations!.textContent).toContain('does not turn those keys back into nested objects');
        expect(limitations!.textContent).not.toContain('can\'t be converted to properties properly');

        const articleText = root!.textContent || '';
        expect(articleText).not.toContain('invalid XML fix');
        expect(articleText).not.toContain('XML converter');
        expect(articleText).toContain('Invalid properties format');
        expect(articleText).toContain('Java .properties');
    });
});
