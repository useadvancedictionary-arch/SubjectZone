/**
 * SubjectZone — Help & About content.
 *
 * All copy shown in the in-app Help / About / Legal overlay lives here so the
 * facts (version, counts, support address, dates) have a single source.
 */

export const APP_META = {
  name: 'SubjectZone',
  version: '1.0.0',
  developer: 'Badruddin Siddiqui',
  email: 'useadvancedictionary@gmail.com',
  repo: 'https://github.com/useadvancedictionary-arch/SubjectZone',
  lastUpdated: '31 October 2026',
  copyrightYear: '2026',
};

// Used only if the catalog has not finished loading when the overlay opens.
export const FALLBACK_STATS = { subjects: 35, solved: 13874, classes: 4 };

const fmt = (value) => Number(value || 0).toLocaleString('en-US');

export function mistakeMailto(meta = APP_META) {
  const subject = encodeURIComponent('SubjectZone — solution report');
  const body = encodeURIComponent(
    'Class (IX, X, XI or XII):\nSubject:\nUnit / chapter:\nQuestion number:\n\n' +
    'What is wrong:\n\nSuggested correction:\n'
  );
  return `mailto:${meta.email}?subject=${subject}&body=${body}`;
}

export function feedbackMailto(meta = APP_META) {
  const subject = encodeURIComponent('SubjectZone — feedback');
  return `mailto:${meta.email}?subject=${subject}`;
}

export const INFO_SECTIONS = [
  {
    id: 'about',
    group: 'Get started',
    nav: 'About SubjectZone',
    eyebrow: 'Overview',
    title: 'About SubjectZone',
    lead: 'Fully solved textbook exercises for Classes IX–XII, built for students and teachers working from the Sindh Textbook Board syllabus.',
    body: ({ meta, stats }) => `
      <div class="info-stats">
        <div class="info-stat">
          <span class="info-stat-value">${fmt(stats.subjects)}</span>
          <span class="info-stat-label">Subjects solved</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-value">${fmt(stats.solved)}</span>
          <span class="info-stat-label">Answers written</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-value">${fmt(stats.classes)}</span>
          <span class="info-stat-label">Classes, IX–XII</span>
        </div>
        <div class="info-stat">
          <span class="info-stat-value">0</span>
          <span class="info-stat-label">Ads and sign-ins</span>
        </div>
      </div>

      <h2>What SubjectZone is</h2>
      <p>
        SubjectZone is a study companion for SSC and HSC students in Sindh. It brings the
        exercises from your textbooks together with complete written answers, organised unit by
        unit and exercise section by exercise section, so you can find a question quickly and
        check your work without hunting through a guide.
      </p>
      <p>
        The library covers ${fmt(stats.subjects)} subjects across Classes IX, X, XI and XII. Textbooks
        are published one subject at a time, and a subject only appears as available once every
        exercise in it has been solved and reviewed. Subjects still in progress are labelled
        “Solutions in preparation” and cannot be opened.
      </p>

      <h2>Why solutions only</h2>
      <p>
        There are no page scans or scanned textbook photos to zoom through. Every screen is built
        around the exercise itself: the question, its options where relevant, and a full answer you
        can reveal when you are ready. Answers can be read on screen or listened to with the
        device's own voices.
      </p>
      <p>
        The app works without an account, advertising or tracking, and the desktop and Android
        builds keep the whole library on the device so it can be used without an internet
        connection.
      </p>

      <h2>How the answers are prepared</h2>
      <p>
        Each exercise is transcribed from the official textbook, solved, and checked for missing
        questions before a subject is published. Answers keep the terminology and notation of the
        book, and longer tasks — essays, letters, diagrams, numericals — are written out rather than
        shortened to a hint. Errors that are found later are corrected in the next release; you can
        report one from the <button type="button" class="info-inline-link" data-info-link="support">Support</button>
        page.
      </p>

      <div class="info-callout">
        <strong>An independent study aid.</strong> SubjectZone is not published, endorsed or
        affiliated with the Sindh Textbook Board or any examination board. Always check an answer
        against your textbook and your teacher's guidance.
      </div>

      <h2>App information</h2>
      <dl class="info-meta-list">
        <div><dt>Version</dt><dd>${meta.version}</dd></div>
        <div><dt>Developer</dt><dd>${meta.developer}</dd></div>
        <div><dt>Library</dt><dd>${fmt(stats.subjects)} subjects · ${fmt(stats.solved)} solved answers</dd></div>
        <div><dt>Platforms</dt><dd>Windows, Android and web</dd></div>
        <div><dt>Content updated</dt><dd>${meta.lastUpdated}</dd></div>
      </dl>
    `,
  },

  {
    id: 'features',
    group: 'Get started',
    nav: 'Features',
    eyebrow: 'What is inside',
    title: 'Features',
    lead: 'Everything in SubjectZone is organised around one job: finding an exercise and understanding its answer.',
    body: ({ stats }) => `
      <div class="info-cards">
        <div class="info-card">
          <h3>Every exercise, solved</h3>
          <p>${fmt(stats.solved)} written answers across ${fmt(stats.subjects)} subjects, grouped by unit and by exercise section exactly as they appear in the book.</p>
        </div>
        <div class="info-card">
          <h3>Answers on your terms</h3>
          <p>Reveal one answer at a time, or use <strong>Show All Answers</strong> for a whole unit. Switching units resets the view so you can test yourself first.</p>
        </div>
        <div class="info-card">
          <h3>Reading comfort</h3>
          <p>The <strong>Aa</strong> button changes the typeface, text size, weight, italics, line spacing and colour of questions and answers. Your preferences are remembered on this device.</p>
        </div>
        <div class="info-card">
          <h3>Read aloud</h3>
          <p>A speaker button on every question reads the answer with a natural voice installed on your device. Playback speed is adjustable.</p>
        </div>
        <div class="info-card">
          <h3>Fast navigation</h3>
          <p>Choose a class and subject from the header, then open any unit from the sidebar. Section chips jump straight to MCQs, short questions or long answers.</p>
        </div>
        <div class="info-card">
          <h3>Voice commands</h3>
          <p>Use the microphone in the header to say “Class IX”, a subject name, “Unit 4”, “Next” or “Previous” without leaving the page.</p>
        </div>
        <div class="info-card">
          <h3>Keyboard friendly</h3>
          <p>Arrow keys and Page Up / Page Down move between units, and F1 opens this help centre at any time.</p>
        </div>
        <div class="info-card">
          <h3>Works offline</h3>
          <p>The Windows and Android builds bundle the full library, so answers are available on a bus, at home, or anywhere without a connection.</p>
        </div>
        <div class="info-card">
          <h3>No account, no ads</h3>
          <p>There is nothing to sign up for, no advertising, and no tracking. Open the app and start studying.</p>
        </div>
      </div>

      <h2>Platforms</h2>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead><tr><th>Platform</th><th>Build</th><th>Notes</th></tr></thead>
          <tbody>
            <tr><td>Windows 10 / 11</td><td>Installer, portable app, MSIX</td><td>Content is bundled and works offline.</td></tr>
            <tr><td>Android 5.1+</td><td>APK and Play-ready bundle</td><td>Uses the system WebView; content is bundled.</td></tr>
            <tr><td>Web</td><td>Static site</td><td>Needs a connection for the first load; content is then cached by the browser.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What is in each subject</h2>
      <p>
        A subject page lists every unit of the textbook with the number of solved questions. Inside
        a unit, questions are grouped by the exercise headings printed in the book — multiple
        choice, short answers, detailed answers, numericals, grammar or projects, depending on the
        subject. Where a unit has no printed exercise, it is shown as having no solved questions.
      </p>
      <p>
        Multiple-choice questions show all options with the correct one marked when the answer is
        revealed. Written answers keep their paragraphs and numbered parts, and mathematical work
        is shown step by step.
      </p>
    `,
  },

  {
    id: 'help',
    group: 'Get started',
    nav: 'Help & FAQ',
    eyebrow: 'How to use the app',
    title: 'Help & FAQ',
    lead: 'A short tour of the app, followed by answers to the questions we are asked most often.',
    body: ({ meta }) => `
      <h2>Quick start</h2>
      <ol class="info-steps">
        <li><strong>Choose your class.</strong> Select the class pill in the header to open the class and subject picker.</li>
        <li><strong>Choose a subject.</strong> Subjects marked with a solved count are ready; others are still being prepared.</li>
        <li><strong>Open a unit.</strong> Pick a unit in the left sidebar. Its exercise sections appear underneath.</li>
        <li><strong>Study the answers.</strong> Reveal an answer, read it aloud, then move to the next unit with the arrow keys.</li>
        <li><strong>Make it comfortable.</strong> Open <strong>Aa</strong> beside <em>Verified Solutions</em> to choose a typeface, text size, weight, spacing and colour. The change applies immediately and is saved on this device.</li>
      </ol>

      <h2>Common questions</h2>

      <details class="info-faq-item">
        <summary>How do I change the class or subject?</summary>
        <div class="info-faq-body">
          <p>Click the class pill in the header (for example “Class X (SSC-II)”) or the subject pill next to it. The picker lists all four classes and every subject for the selected class. Choosing a subject loads its units immediately.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>How do I find a particular exercise?</summary>
        <div class="info-faq-body">
          <p>Open the unit in the sidebar, then click one of the section chips underneath it — for example “Short questions” or “MCQs”. The solutions panel jumps to that section. The number on the right of each chip is the count of solved questions in it.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>How do I show or hide answers?</summary>
        <div class="info-faq-body">
          <p>Use <strong>Show Answer</strong> on a single question, or <strong>Show All Answers</strong> in the solutions header to reveal everything in the unit. The header button changes to <strong>Hide All Answers</strong>. Moving to another unit resets the answers so you can try a question before checking it.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>How do I listen to an answer?</summary>
        <div class="info-faq-body">
          <p>Click the speaker icon on any question card. The answer is read with a voice installed on your device; no audio is downloaded. The speaker icon in the header opens voice settings, where you can change the playback speed. If no sound is heard, check that a text-to-speech voice is installed and that the device is not muted.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>What can I say to the microphone?</summary>
        <div class="info-faq-body">
          <p>Click the microphone in the header, allow microphone access the first time, and speak one of the commands below. Speech recognition is provided by your browser or operating system; on some devices it needs an internet connection.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>Does SubjectZone work without internet?</summary>
        <div class="info-faq-body">
          <p>The installed Windows and Android apps work fully offline: the textbook data, solutions and interface are all stored on the device. The web version needs a connection the first time it is opened; after that the browser may keep the files cached. Read-aloud voices usually work offline, while voice commands may not on every platform.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>Why is a subject greyed out or “in preparation”?</summary>
        <div class="info-faq-body">
          <p>Subjects are published only when every exercise has been solved and checked. A greyed-out subject has not reached that point yet, so it cannot be opened. This avoids showing incomplete or guessed answers. Ready subjects show a solved count on their card.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>Can I make the text larger or change the font?</summary>
        <div class="info-faq-body">
          <p>Yes. Click <strong>Aa</strong> beside <em>Verified Solutions</em> to open reading settings. You can pick a typeface (default, Outfit, serif, mono or system), set the size from 85% to 160%, choose a weight, add italics, adjust line spacing, and set the text colour — including a custom colour. A live preview shows the result before you close the panel, and <strong>Reset to defaults</strong> restores the original look. Device or browser zoom still works as well.</p>
        </div>
      </details>

      <details class="info-faq-item">
        <summary>How do I report a wrong or missing answer?</summary>
        <div class="info-faq-body">
          <p>Send a message from the <button type="button" class="info-inline-link" data-info-link="support">Support</button> page with the class, subject, unit and question number. Include the answer as it appears and what you think it should say. Corrections are reviewed against the textbook.</p>
        </div>
      </details>

      <h2>Keyboard shortcuts</h2>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead><tr><th>Action</th><th>Shortcut</th></tr></thead>
          <tbody>
            <tr><td>Previous unit</td><td><kbd>←</kbd> or <kbd>Page Up</kbd></td></tr>
            <tr><td>Next unit</td><td><kbd>→</kbd> or <kbd>Page Down</kbd></td></tr>
            <tr><td>Open Help &amp; About</td><td><kbd>F1</kbd></td></tr>
            <tr><td>Close Help &amp; About</td><td><kbd>Esc</kbd></td></tr>
          </tbody>
        </table>
      </div>

      <h2>Voice commands</h2>
      <div class="info-table-wrap">
        <table class="info-table">
          <thead><tr><th>Say</th><th>To</th></tr></thead>
          <tbody>
            <tr><td>“Class IX”, “Class X”, “Class XI”, “Class XII”</td><td>Switch class</td></tr>
            <tr><td>A subject name, such as “Chemistry” or “English”</td><td>Switch subject in the current class</td></tr>
            <tr><td>“Unit 4” or “Chapter 4”</td><td>Open that unit</td></tr>
            <tr><td>“Next” or “Previous”</td><td>Move one unit forward or back</td></tr>
            <tr><td>“Exercise”, “Solutions” or “Answers”</td><td>Jump to the next unit with solved questions</td></tr>
          </tbody>
        </table>
      </div>
      <p class="info-note">
        Voice input is available when your browser or device supports speech recognition. If the
        microphone does not respond, type or tap through the app instead — every feature also works
        without voice.
      </p>
    `,
  },

  {
    id: 'support',
    group: 'Get started',
    nav: 'Support',
    eyebrow: 'Get in touch',
    title: 'Support',
    lead: 'Questions, corrections and feature ideas are welcome — every message is read by the developer.',
    body: ({ meta }) => `
      <div class="info-contact-grid">
        <a class="info-contact-card" href="${feedbackMailto(meta)}">
          <span class="info-contact-label">Email</span>
          <span class="info-contact-value">${meta.email}</span>
          <span class="info-contact-hint">Opens your mail app</span>
        </a>
        <a class="info-contact-card" href="${meta.repo}/issues" target="_blank" rel="noopener noreferrer">
          <span class="info-contact-label">GitHub</span>
          <span class="info-contact-value">Open an issue</span>
          <span class="info-contact-hint">useadvancedictionary-arch / SubjectZone</span>
        </a>
      </div>

      <h2>Reporting a solution problem</h2>
      <p>So that a correction can be found quickly, include:</p>
      <ul class="info-checklist">
        <li>the class and subject — for example, Class IX — Biology;</li>
        <li>the unit or chapter, and the question number as printed in the book;</li>
        <li>the answer as it currently appears in the app;</li>
        <li>what you expected instead, with the textbook page if you have it;</li>
        <li>a screenshot, if the problem is about layout rather than wording.</li>
      </ul>
      <p>
        The report button below opens your mail app with these fields already laid out. You do not
        need to attach anything, and please do not include personal details such as your home
        address or phone number.
      </p>
      <p>
        <a class="info-primary-btn" href="${mistakeMailto(meta)}">Report a wrong answer</a>
      </p>

      <h2>Feature requests and feedback</h2>
      <p>
        Ideas for new subjects, a different way of displaying an answer, or improvements to voice
        and reading features are all useful. Describe the problem you are trying to solve rather
        than only the feature you have in mind, and mention which platform you use — Windows,
        Android or the web.
      </p>

      <h2>Response times</h2>
      <p>
        Messages are handled by one developer, so replies can take time. Corrections to published
        answers are prioritised, followed by problems that stop the app from opening or reading an
        answer correctly. Requests that need a new subject or a full re-check are scheduled with the
        next content update.
      </p>

      <div class="info-callout">
        <strong>Before you write:</strong> the <button type="button" class="info-inline-link" data-info-link="help">Help &amp; FAQ</button>
        page covers class and subject switching, revealing answers and read-aloud. Many questions
        are answered there in a few seconds.
      </div>
    `,
  },

  {
    id: 'privacy',
    group: 'Legal',
    nav: 'Privacy Policy',
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    lead: 'SubjectZone is designed to work without collecting personal information.',
    body: ({ meta }) => `
      <p class="info-doc-meta">Last updated: ${meta.lastUpdated}</p>

      <div class="info-callout info-callout-strong">
        <strong>In short:</strong> SubjectZone has no accounts, no advertising, no analytics and no
        tracking. The app does not collect, sell or share your personal information.
      </div>

      <h2>Information we collect</h2>
      <p>SubjectZone does not collect personal information. In particular:</p>
      <ul class="info-checklist">
        <li>there is no registration, sign-in or user profile;</li>
        <li>the app does not ask for your name, email address, phone number, contacts, photos or location;</li>
        <li>there are no analytics, crash-reporting, advertising or tracking services in the app;</li>
        <li>SubjectZone sets no cookies and keeps no usage history on a server;</li>
        <li>your reading preferences — typeface, text size, weight, spacing and colour — are saved only in the app&rsquo;s storage on your device.</li>
      </ul>
      <p>
        The app does not need any of this information to work: the textbook data and solutions are
        stored with the app, and your place in the library is kept only in memory while the app is
        open. Reading preferences stay on the device so they are remembered the next time you open
        the app; they are never sent anywhere.
      </p>

      <h2>Voice search and read-aloud</h2>
      <p>
        Read-aloud passes the answer text to the text-to-speech engine installed on your device.
        SubjectZone does not collect or transmit that text; how the platform voice works — local or
        online — is decided by your operating system and is covered by its privacy settings.
      </p>
      <p>
        Voice search uses the speech-recognition service built into your browser or operating
        system. Depending on your device, that service may send microphone audio to its provider —
        for example Google or Microsoft — to turn it into text. That processing is governed by the
        provider's own privacy policy. SubjectZone receives only the recognised text and does not
        record, store or transmit your audio.
      </p>

      <h2>Network connections</h2>
      <ul class="info-checklist">
        <li>The Windows and installed Android builds read their content from files bundled inside the app and make no network request to display a solution.</li>
        <li>The web version downloads the same static files from its hosting provider. Like any web server, the host may record standard request information such as an IP address, browser type and the time of the request.</li>
        <li>The app loads no third-party fonts, analytics scripts, ads or content networks. Fonts and icons are included with the app.</li>
        <li>Links to email and GitHub open only when you choose them.</li>
      </ul>

      <h2>Children's privacy</h2>
      <p>
        SubjectZone is intended for secondary and higher-secondary students and their teachers.
        Because the app collects no personal information from anyone, it does not knowingly collect
        personal information from children. If a parent or guardian believes that a child has sent
        personal details by email, contact us and the message will be deleted.
      </p>

      <h2>Data retention and deletion</h2>
      <p>
        There is no account and no server-side profile, so there is no stored personal data to
        delete. Uninstalling the app removes its files from your device. Reading preferences saved
        by the app are deleted when you clear the app&rsquo;s storage or uninstall it. If you have sent
        an email, that message stays in the support mailbox only until the request has been
        handled; you may ask for it to be deleted at any time.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If the app's data practices change — for example, if an online feature is added — this
        policy will be updated before that feature is released, with a new date at the top of the
        page. Continuing to use the app after an update means you accept the revised policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to
        <a class="info-inline-link" href="${feedbackMailto(meta)}">${meta.email}</a>.
        See also the <button type="button" class="info-inline-link" data-info-link="usage">Terms of Use</button>
        and <button type="button" class="info-inline-link" data-info-link="disclaimer">Disclaimer</button>.
      </p>
    `,
  },

  {
    id: 'usage',
    group: 'Legal',
    nav: 'Terms of Use',
    eyebrow: 'Legal',
    title: 'Terms of Use',
    lead: 'The rules that apply when you use SubjectZone and its solved-exercise library.',
    body: ({ meta }) => `
      <p class="info-doc-meta">Last updated: ${meta.lastUpdated}</p>

      <h2>1. Acceptance</h2>
      <p>
        By installing or using SubjectZone you agree to these terms. If you do not agree, please do
        not use the app. These terms apply to every version: Windows, Android and web.
      </p>

      <h2>2. What you may do</h2>
      <p>
        SubjectZone grants you a personal, non-exclusive, non-transferable and revocable licence to
        use the app for study and teaching. You may read, revise from and discuss the answers, and
        teachers may display them in a classroom. You may keep a copy of the app on devices you own
        or personally use.
      </p>

      <h2>3. What you may not do</h2>
      <ul class="info-checklist">
        <li>sell, rent or redistribute the app or its solution data;</li>
        <li>upload the app or its content to another app store, website or file-sharing service;</li>
        <li>extract the library in bulk, scrape it, or use it to build another product or dataset;</li>
        <li>remove copyright, attribution or licence notices;</li>
        <li>reverse engineer or modify the app, except where the law expressly allows it;</li>
        <li>use the app for any unlawful purpose or in a way that harms other users.</li>
      </ul>

      <h2>4. Content and ownership</h2>
      <p>
        The SubjectZone name, logo, interface, source code and written solutions belong to the
        developer and are protected by copyright. The exercise questions, textbook titles and
        syllabus material belong to the Sindh Textbook Board or their respective rights holders and
        are used for educational reference. See <button type="button" class="info-inline-link" data-info-link="copyright">Copyright</button>
        for details.
      </p>

      <h2>5. Educational content</h2>
      <p>
        The library is a study aid. Answers are prepared with care but may contain mistakes, and
        some tasks — essays, letters, translations, diagrams — have more than one acceptable answer.
        You should check important answers against your textbook and your teacher's guidance. Read
        the full <button type="button" class="info-inline-link" data-info-link="disclaimer">Disclaimer</button>.
      </p>

      <h2>6. Availability and changes</h2>
      <p>
        The app is provided as it is and as it becomes available. Subjects may be added, corrected
        or withdrawn; features may change between versions. There is no guarantee that the app will
        always be available or free of interruptions, particularly after an operating-system update.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, the developer is not liable for indirect or
        consequential loss, lost marks or results, loss of data, or damage arising from the use of
        the app. Nothing in these terms excludes liability that cannot lawfully be excluded.
      </p>

      <h2>8. Governing law</h2>
      <p>
        These terms are governed by the laws of the Islamic Republic of Pakistan. Any dispute will
        be handled by the courts with jurisdiction over the developer.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions about these terms can be sent to
        <a class="info-inline-link" href="${feedbackMailto(meta)}">${meta.email}</a>.
      </p>
    `,
  },

  {
    id: 'copyright',
    group: 'Legal',
    nav: 'Copyright',
    eyebrow: 'Legal',
    title: 'Copyright',
    lead: 'Ownership of the app, its design, and the written solution library.',
    body: ({ meta }) => `
      <p class="info-doc-meta">© ${meta.copyrightYear} SubjectZone. All rights reserved.</p>

      <h2>What is protected</h2>
      <p>Copyright and other intellectual-property rights cover, among other things:</p>
      <ul class="info-checklist">
        <li>the SubjectZone name, logo and app icon;</li>
        <li>the interface, layout, icons and visual design;</li>
        <li>the application source code and its documentation;</li>
        <li>the written solutions, explanations, transcriptions and the compiled library.</li>
      </ul>
      <p>
        No part of these materials may be copied, reproduced, stored, modified, distributed or
        reverse engineered without written permission, except for the personal study and classroom
        use allowed by the <button type="button" class="info-inline-link" data-info-link="usage">Terms of Use</button>.
      </p>

      <h2>Textbook content</h2>
      <p>
        Textbook titles, exercise questions, diagrams and syllabus material belong to the Sindh
        Textbook Board or their respective rights holders. They are reproduced for educational
        reference and to identify the exercise being answered. SubjectZone is an independent
        publication and is not affiliated with, sponsored by or endorsed by the Sindh Textbook Board
        or any examination board.
      </p>

      <h2>Fonts and open-source software</h2>
      <p>
        The app uses the Outfit, Plus Jakarta Sans and JetBrains Mono typefaces under the SIL Open
        Font License 1.1; the licence texts are included with the app in the <code>fonts</code>
        folder. Open-source components such as Electron, Vite and Capacitor remain under their own
        licences, and their notices are distributed with the app's dependencies.
      </p>

      <h2>Permission requests</h2>
      <p>
        To request permission to reuse content — for a school handout, a translation, or an
        accessible edition — write to
        <a class="info-inline-link" href="${feedbackMailto(meta)}">${meta.email}</a> with the
        material you need and how it will be used. Permission is not automatic, but reasonable
        educational requests are considered.
      </p>
    `,
  },

  {
    id: 'disclaimer',
    group: 'Legal',
    nav: 'Disclaimer',
    eyebrow: 'Legal',
    title: 'Disclaimer',
    lead: 'SubjectZone is a study aid, not an official publication or an examination authority.',
    body: ({ meta, stats }) => `
      <p class="info-doc-meta">Last updated: ${meta.lastUpdated}</p>

      <h2>Educational purpose</h2>
      <p>
        SubjectZone provides solved exercises, explanations and reference answers for study and
        teaching. It is intended to support — not replace — the textbook, classroom teaching and
        independent practice. The library contains ${fmt(stats.subjects)} subjects and
        ${fmt(stats.solved)} written answers, all prepared from the printed exercises.
      </p>

      <h2>Accuracy</h2>
      <p>
        Every effort is made to transcribe and solve each exercise correctly, and subjects are
        checked before publication. Even so, the developer does not guarantee that every meaning,
        calculation, diagram or translation is free from error, or that an answer will match the
        marking scheme of a particular board. Where a task calls for a model letter, essay or
        similar open response, the answer is one valid model, not the only acceptable one.
      </p>
      <p>
        If you find an error, please report it from the
        <button type="button" class="info-inline-link" data-info-link="support">Support</button>
        page. Corrections are reviewed against the textbook and included in a later update.
      </p>

      <h2>No guarantee of results</h2>
      <p>
        Using SubjectZone does not guarantee any particular marks, grade or examination result.
        Success depends on your own study, practice and the guidance of your teachers.
      </p>

      <h2>External links</h2>
      <p>
        The app may link to external pages, such as the project's GitHub repository or your email
        application. Those services are outside the developer's control and have their own terms and
        privacy practices.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The app and its content are provided “as is” and “as available”, without warranties of any
        kind, express or implied. To the maximum extent permitted by law, the developer is not
        responsible for any loss, damage or disappointment arising from reliance on an answer,
        including lost marks, lost data, or interruptions caused by network or device problems.
      </p>

      <h2>Reporting a problem</h2>
      <p>
        Report a wrong answer or a technical problem from the
        <button type="button" class="info-inline-link" data-info-link="support">Support</button>
        page, or read the <button type="button" class="info-inline-link" data-info-link="usage">Terms of Use</button>
        for the full conditions of use.
      </p>
    `,
  },
];

export function getInfoSection(id) {
  return INFO_SECTIONS.find((section) => section.id === id) || null;
}
