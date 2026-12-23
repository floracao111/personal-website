/* ==========================================================================
   CONTENT — the only file you need to edit to update the site.

   MEDIA ITEMS
   Anywhere you see a media object, it accepts:
     src      'assets/projects/<slug>/cover.mp4'   (video: .mp4 .webm .mov)
              'assets/projects/<slug>/cover.gif'   (gif / jpg / png / webp)
              ['…/cover.webm', '…/cover.mp4']      (multiple video sources)
     poster   optional still image shown while a video loads
     alt      short description (also used as the placeholder label)
     caption  optional caption under the media (HTML allowed)
     ratio    optional, e.g. '16 / 9'. Leave out to use the file's own shape.
     position optional — which part stays in view when cropped: 'left', 'right', 'top', '30% 50%'
     audio    true → video gets controls and is NOT autoplayed/muted
   Leave src empty ('') and a labelled placeholder is shown instead.

   Videos autoplay, loop, and are muted. They pause when scrolled offscreen.
   ========================================================================== */

window.SITE = {
  name: 'Flora Cao',
  email: 'floracao.studio@gmail.com',

  // Portrait in the identity panel, drawn as colour-dot particles by js/pixel-portrait.js.
  // Swap the photo by replacing assets/portrait/photo.jpg (any size; ~1000px wide is plenty).
  // The colour-dot portrait is switched off. To bring it back: uncomment `dots` below and add
  //   <script src="https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.11.1/p5.min.js"></script>
  //   <script src="js/pixel-portrait.js"></script>
  // after js/site.js in index.html, project.html and about.html.
  portrait: {
    // dots: 'assets/portrait/photo.jpg',
    alt: 'Portrait of Flora working on an electronics project, made of colour dots',
  },

  // Shape of every cover on the homepage grid, e.g. '3 / 2', '16 / 10', '5 / 3' or '16 / 9'.
  coverRatio: '16 / 10',

  // Name drawn as an image at the top of the side panel (leave out to show the name as text).
  nameImage: 'assets/identity/name.png',

  // Short list under the name in the side panel — empty = none.
  focus: [],

  nav: [
    { id: 'about', label: 'About', href: 'about' },
  ],
};

/* --------------------------------------------------------------------------
   PROJECTS — order here = order on the homepage grid.

   archived  true → hidden everywhere (homepage, its own page, private versions); the content stays here

   blurb     the one-line description shown next to the title on the homepage
   cover     the moving image on the homepage tile (cropped to SITE.coverRatio)
   logo      optional image shown instead of the text title at the top of the project page
   logos     optional small partner/collaborator logos above the title: [{ src, alt, height }, …]
             (height in px is optional — use it to balance logos with lots of white space)
   logosOnCover  true → the logos also appear small in the top-right of the homepage cover
                 (a logo's coverHeight, in px, sets its size there)
   coverLogos    small logos for the homepage cover only (not shown on the project page): [{ src, alt, coverHeight }, …]
   hero      the large visual at the top of the project page (false = none).
             A list of media shows them side by side; add  heroRow: true  to line up mixed shapes at equal height.
             For a Vimeo/YouTube video use  hero: { embed: 'https://player.vimeo.com/video/…' }
             For PDF pages to flip through use  hero: { pages: ['…/page-01.jpg', …] }
             From a PDF:          osascript -l JavaScript scripts/pdf-pages.js file.pdf output-folder
             From page images:    zsh scripts/normalize-pages.sh image-folder output-folder
             (defaults to cover if left out)
   meta      any key/value pairs — shown as a small table. Add/remove freely.
   sections  as many or as few as the project needs. Each section can have:
               label    small italic label in the left column ('Process')
               heading  optional heading
               text     a string or an array of paragraphs (HTML allowed)
               media    array of media items
               columns  1, 2 or 3 — how the media is laid out (default 1)
                        'row' — side by side at equal height, nothing cropped
                        (give every item its true `ratio`, e.g. '1151 / 2400')
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   PRIVATE VERSIONS — e.g. floracao.work/admission/
   Same site, but every link stays inside that version, and it is hidden from search engines.
   Nothing on the public site links to it: only people given the address can find it.
     projects  slugs to show, in this order (leave out to show every project)
     intro     paragraphs shown under the name in the side panel (HTML allowed; [] = none)
   After adding or changing one, run:  zsh scripts/project-pages.sh
   -------------------------------------------------------------------------- */

window.EDITIONS = {
  admission: {
    intro: [],
  },
};

window.PROJECTS = [
  {
    slug: 'cueddata',
    title: 'CuedData',
    logo: [
      { src: 'assets/projects/cueddata/web/cued.svg' },
      { src: 'assets/projects/cueddata/web/data.svg', scale: 52 / 53 }, // the two files are 53 and 52 px tall
    ],
    blurb: 'Robotic gestures synced with speech, generating AI training data',
    tags: ['Robotics', 'Automation', 'AI Database', 'Assistive Technology'],
    summary: 'An automated robotic system for generating standardized Cued Speech video data.',
    meta: {
      Timeline: 'Mar – July 2026',
      Role: 'Designer & Developer',
      Sponsor: 'Voibook',
      Patent: { text: 'This project led to a broader Cued Speech robotic system, for which we have a patent pending', labelColor: '#fd6e63' }, // Voibook's logo orange
    },
    status: 'Patent pending', // bubble on the homepage cover
    logosOnCover: true, // also show the logos, small, on the homepage cover
    logos: [
      { src: 'assets/projects/cueddata/web/voibook.png', alt: 'Voibook', height: 30, coverHeight: 20 },
      { src: 'assets/projects/cueddata/web/hkustgz.png', alt: 'HKUST (Guangzhou)', height: 50, coverHeight: 20 },
    ],
    cover: { src: 'assets/projects/cueddata/web/cover3.jpg' }, // pre-shrunk to 1200px so the tile stays sharp
    intro: {
      label: 'Background',
      text: [
        '<a href="https://www.voibook.com/" target="_blank" rel="noopener">Voibook</a> is a prominent hearing accessibility technology company in China. This year, one of its goals is to promote Cued Speech in China, to support literacy and speech rehabilitation for deaf people. <span class="aside">(Cued Speech has already demonstrated educational value internationally, but Mandarin Cued Speech is still in the early stages of adoption.)</span>',
        'After a chat with the founder, we started imagining how robotics could help address this challenge.',
        'I developed CuedData, a system that automates the generation of standardized Mandarin Cued Speech recordings for AI recognition training and future speech education.',
      ],
      noteLabel: 'With thanks',
      note: '<a href="https://www.wicinternet.org/2024-01/22/c_976313.htm" target="_blank" rel="noopener">Shi Chengchuan</a> has been a true inspiration to me and many others. I’m grateful for the conversations that sparked this project and the opportunity to support Voibook’s mission.',
    },
    // The portfolio pages, rebuilt for reading down the page. Pictures are cut from the Figma frames (web/story/).
    column: true, // one reading width; only sections marked wide use the whole page
    tone: '#e8604f', // Voibook's orange, a step deeper so it reads on white
    toneSoft: '#fff3f0',
    hero: { src: 'assets/projects/cueddata/web/story/hero.jpg', ratio: '3 / 2', alt: 'The CuedData setup: robotic hand and arm, mannequin head, a phone recording, and the web interface on a laptop' },
    sections: [
      {
        heading: 'First, what is Cued Speech?',
        text: [
          'Cued Speech is a method that makes spoken language visible through visual cues.',
          'Unlike sign languages, Cued Speech follows the structure of spoken language by representing consonants with 8 hand shapes and vowels with 5 hand positions.',
        ],
        mediaWidth: '760px',
        media: [{ src: 'assets/projects/cueddata/web/story/cs-chart.jpg', ratio: '1887 / 323', alt: 'Eight hand shapes representing consonants, and five hand positions representing vowels' }],
      },
      {
        cardCols: 3,
        cardLook: 'stat',
        cards: [
          { tag: '27.8M', heading: 'people with hearing disabilities in China', text: 'China Disabled Persons’ Federation' },
          { tag: '↑44%', heading: 'speech perception with Cued Speech cues', text: 'Journal of Speech, Language, and Hearing Research' },
          { tag: '90%+', heading: 'information perceived without sound', text: 'Leybaert & LaSasso' },
        ],
      },
      {
        heading: 'Why CuedData?',
        text: 'While Cued Speech has demonstrated educational value internationally, Mandarin Cued Speech remains underrepresented in AI research due to the lack of large-scale, standardized datasets.',
        chatAfter: true, // the founder's question closes the section
        chat: { who: 'Shi Chengchuan · Founder, Voibook', avatar: 'assets/projects/cueddata/web/story/avatar-shi.png', text: '“Hey Flora, why don’t you build a robot that can do Cued Speech? Then we could collect videos and use them to train AI.”' },
        thought: { said: true, text: '“Good idea! Let me try.”', avatar: 'assets/projects/cueddata/web/story/avatar-me.png' }, // what I said back, out loud
      },
      {
        heading: 'Design question',
        quote: 'How can I build a system to rapidly generate large-scale Cued Speech data for educational AI?',
      },
      {
        heading: 'Framework of this project',
        text: 'The project was developed through three stages: designing and building the hardware system, creating the software system to control and synchronize outputs, and testing and refining the complete pipeline to achieve automated Cued Speech data generation.',
        flow: ['Hardware Development', 'Test', 'Software Development', 'Test', 'Test', 'Outcome'],
        textAfter: '<span class="aside">Each test looped back to iterate on the stages before it.</span>',
      },

      {
        title: 'Stage 1',
        heading: 'Challenge 1.1: Building a robot arm for Cued Speech',
        text: [
          'How does a hand do Cued Speech? Each syllable is represented by one or two hand shapes (consonants) and a hand position (vowels).',
          'To reproduce these cues, I first needed to build a robotic hand that could represent different hand shapes and positions.',
        ],
      },
      {
        columns: 'row', // the three photos, then the arm diagram on the right
        media: [
          { src: 'assets/projects/cueddata/web/story/hand-prebuilt.jpg', ratio: '3 / 4', caption: 'I started with a pre-built robotic hand with 5 servo-driven fingers' },
          { src: 'assets/projects/cueddata/web/story/arm-built.jpg', ratio: '3 / 4', caption: 'Then I built an arm to reach the 5 cue positions around the face' },
          { src: 'assets/projects/cueddata/web/story/mannequin.jpg', ratio: '3 / 4', caption: 'And bought this mannequin head as the face reference' },
          { src: 'assets/projects/cueddata/web/story/arm-sketch.jpg', ratio: '526 / 584', fit: 'contain', alt: 'Sketch of the arm: servos, Arduino Uno, PWM driver, laptop and power source' },
        ],
      },
      {
        columns: 2, // the first tests of the arm, closing challenge 1.1
        media: [
          { src: 'assets/projects/cueddata/web/hand-position-testing.mp4', poster: 'assets/projects/cueddata/web/hand-position-testing-poster.jpg', ratio: '16 / 9', caption: 'Hand position testing' },
          { src: 'assets/projects/cueddata/web/handshape-handposition-testing.mp4', poster: 'assets/projects/cueddata/web/handshape-handposition-testing-poster.jpg', ratio: '16 / 9', caption: 'Handshape + hand position testing' },
        ],
      },
      {
        heading: 'Challenge 1.2: Teaching the robot to perform Cued Speech',
        split: true,
        text: 'Every pinyin input is first parsed into consonants, glides, and vowels, then mapped into synchronized robotic hand shapes and arm positions.',
        media: [{ src: 'assets/projects/cueddata/web/story/pinyin-flow.jpg', ratio: '2012 / 2821', alt: 'Flowchart: 线 becomes xian, then x - i - an, then x - y - an, then hand 6, hand 8 and position 1, and the robot performs it' }],
      },
      {
        // each column: its heading, its paragraph, then its photo underneath
        cardLook: 'plain',
        cards: [
          {
            heading: 'Wait, there’s a problem',
            text: 'The robotic hand could only curl and extend each finger. Though able to do the first 7 shapes, it could not move fingers sideways to achieve a peace sign, which is the 8th hand shape.',
            media: { src: 'assets/projects/cueddata/web/story/problem-peace.jpg', ratio: '813 / 616' },
          },
          {
            heading: 'Solution',
            text: 'Instead of breaking the hand and adding another motor, which might interfere with the quality of the current movements, I created a substitute hand shape, which will later be flagged during AI training.',
            media: { src: 'assets/projects/cueddata/web/story/solution-hand.jpg', ratio: '826 / 624' },
          },
        ],
      },
      {
        heading: 'Prototype V1: Robot performing hand gestures',
        columns: 1, // the two gesture strips one above the other
        media: [
          { src: 'assets/projects/cueddata/web/story/v1-cued.jpg', ratio: '1667 / 436', caption: 'Gesture sequence for “Cued Speech”' },
          { src: 'assets/projects/cueddata/web/story/v1-robot.jpg', ratio: '1667 / 436', caption: 'Gesture sequence for “Robot”' },
        ],
      },
      {
        chat: { who: 'Power user', avatar: 'assets/projects/cueddata/web/story/avatar-power.png', text: '“The robot hand seems fine, but hand gestures alone are not Cued Speech! They are there to cue lip reading.”' },
        thought: { text: 'After this feedback, I realized that hand gestures alone could not fully represent Cued Speech. I needed to incorporate synchronized mouth movements to complete the visual cues.', avatar: 'assets/projects/cueddata/web/story/avatar-me.png' },
      },

      {
        title: 'Stage 2',
        heading: 'Challenge 2.1: Synchronizing mouth shapes',
        split: true,
        text: [
          'The feedback re-framed the project: Cued Speech is multi-modal by definition. This next iteration had to synchronize mouth shapes with hand cues.',
          'The mouth shape animation needs to visualize only the initial and final sounds of each word.',
          'I made a list of all the mouth shapes needed and took the photos.',
          'For the next prototype, I extracted the mouth area from each photo.',
        ],
        media: [{ src: 'assets/projects/cueddata/web/story/mouth-grid.jpg', ratio: '1168 / 1235', caption: 'Mouth shape visuals labeled by phoneme' }],
      },
      {
        heading: 'Prototype V2: Robot and mouth animation',
        split: true,
        text: 'A web-based mouth animation was added, along with a text input interface and a sentence display.',
        media: [{ src: 'assets/projects/cueddata/web/story/v2-photo.jpg', ratio: '1104 / 614' }],
      },
      {
        chat: { who: 'Me', avatar: 'assets/projects/cueddata/web/story/avatar-me.png', text: 'But now the robot performs in the physical world, while the mouth lives on the screen. How can I unify them?' },
        thought: { text: 'To unify the system, I decided to display the robot inside the web interface, alongside the mouth animation.', avatar: 'assets/projects/cueddata/web/story/avatar-me.png' },
      },
      {
        heading: 'Challenge 2.2: Building a unified system',
        split: true,
        text: [
          'Using a live camera feed, I integrated the physical robot and mouth animation into a single web interface. The system could now operate as one workflow:',
          'Users entered Chinese text,<br>the system translated it into synchronized robotic gestures and mouth shapes,<br>and the live camera feed displayed the physical robot alongside the mouth animation.',
        ],
        media: [{ src: 'assets/projects/cueddata/web/story/unified-photo.jpg', ratio: '1455 / 930' }],
      },
      {
        heading: 'Challenge 2.3: Automation',
        split: true,
        text: [
          'Automation is necessary in order to scale.',
          'Currently, generating datasets required manually creating sentences, starting record, organizing files, and labeling data for each sample.',
          'I automated these steps by connecting LLM-based sentence generation, automatic recording, and metadata generation into one workflow.',
        ],
        media: [{ src: 'assets/projects/cueddata/web/story/automation-ui.jpg', ratio: '1689 / 1042', alt: 'The Mandarin Chinese Cued Speech Translation interface' }],
      },
      {
        cardLook: 'workflow', // the two workflows side by side, an arrow from the old to the new
        cards: [
          { heading: 'Old workflow', steps: ['Human invents sentence', 'Human turns on record', 'Human sends', 'Hand and mouth executing', 'Check and save recording', 'Rename recording', 'Organize recordings'] },
          { heading: 'Automated workflow', steps: [{ text: 'AI generates sentence' }, 'Human checks and sends', { text: 'Auto record on' }, 'Hand and mouth executing', { text: 'Auto save' }, { text: 'Auto naming' }, { text: 'Auto generate metadata' }] },
        ],
      },
      {
        heading: 'Prototype V3: Automated system',
        split: true,
        text: [
          'With a single “Send” click, the generated sentence was sent to the system, automatically triggering the robot performance and recording process.',
          'Each recording was automatically saved with corresponding metadata.',
        ],
        media: [{ src: 'assets/projects/cueddata/web/story/v3-laptop.jpg', ratio: '1698 / 1001', alt: 'Prototype V3 interface on a laptop' }],
      },
      {
        columns: 'row',
        mediaWidth: '820px',
        media: [
          { src: 'assets/projects/cueddata/web/story/v3-setup.jpg', ratio: '1033 / 687' },
          { src: 'assets/projects/cueddata/web/story/v3-metadata.jpg', ratio: '1231 / 427', fit: 'contain', alt: 'Recordings 000001.webm and 000002.webm with id, sentence, pinyin, translation and timestamp' },
        ],
      },
      {
        chat: { who: 'Expert · Professor Liu Li', avatar: 'assets/projects/cueddata/web/story/avatar-liu.png', text: '“I see the system works… but why are the robot and mouth still separate?”' },
        thought: { text: 'This feedback made me finally face the problem: the robot and mouth needed to become one experience.', avatar: 'assets/projects/cueddata/web/story/avatar-me.png' },
      },

      {
        title: 'Stage 3',
        heading: 'Challenge 3: Creating a unified visual system',
        split: true,
        media: [{ src: 'assets/projects/cueddata/web/story/c3-photo.jpg', ratio: '1981 / 1190', alt: 'The robotic hand cueing beside a tablet showing a life-size digital face' }],
        text: 'In this final iteration, to unify the robot and the mouth, I replaced the mannequin with a life-size digital face on a tablet, so hand cues and lip movements share one focal plane.',
      },
      {
        split: true,
        text: 'To further streamline the workflow, I integrated dataset review into the web interface. Instead of checking recordings in local folders, each generated sample could be reviewed, managed, and deleted directly from the interface.',
        media: [{ src: 'assets/projects/cueddata/web/story/dataset-ui.jpg', ratio: '2022 / 1087', alt: 'The Dataset page: a list of samples and the selected recording with its metadata' }],
      },

      {
        title: 'Final system',
        heading: 'Production window and setup',
        columns: 1, // one above the other, each the full column width
        media: [
          { src: 'assets/projects/cueddata/web/story/prod-window.jpg', ratio: '2039 / 1450', alt: 'The production window, labelled: live camera, organized dataset, current phoneme display, generate next sentence, user send' },
        ],
      },
      {
        columns: 2, // the setup, wide and close up, under the window
        media: [
          { src: 'assets/projects/cueddata/web/img_3084.jpg', ratio: '3 / 2', alt: 'The production setup: phone camera, robotic hand, digital face on a tablet, and the interface on a laptop' },
          { src: 'assets/projects/cueddata/web/img_3078.jpg', ratio: '3 / 2', alt: 'Close up: the robotic hand cueing in front of the digital face, the laptop showing the recording' },
        ],
      },
      {
        heading: 'Final workflow',
        split: true,
        text: 'When the user enters or generates a sentence, the system synchronizes robotic gestures, digital facial cues, and phoneme display. Each recording is simultaneously captured, labeled, and organized into a structured training dataset.',
        media: [{ src: 'assets/projects/cueddata/web/story/final-workflow.jpg?v=2', ratio: '1860 / 1452', width: '520px', alt: 'Workflow: user send, Cued Speech processing, real-time synchronization of phoneme display, physical robot and digital face, unified output, automated data collection, recording, video file and metadata, organized dataset' }],
      },
      {
        heading: 'Test result',
        bars: {
          max: 100,
          valueWidth: '7.5em',
          rows: [
            { label: 'Recording pipeline completed', value: 100, display: '50 / 50 (100%)' },
            { label: 'Gesture–mouth synchronization', value: 84, display: '42 / 50 (84%)' },
            { label: 'Metadata generated correctly', value: 100, display: '50 / 50 (100%)' },
            { label: 'Unique sentence generation', value: 92, display: '46 / 50 (92%)' },
          ],
        },
        textAfter: '<span class="aside">Unsuccessful samples were primarily caused by timing delays between the physical robot and digital face, or repeated LLM-generated sentences.</span>',
      },

      {
        title: 'More from the process',
        label: 'Interface',
        columns: 2,
        mediaWidth: '820px',
        media: [
          { src: 'assets/projects/cueddata/web/production-page-demo.mp4?v=2', poster: 'assets/projects/cueddata/web/production-page-demo-poster.jpg?v=2', ratio: '16 / 9', caption: 'Production page demo' },
          { src: 'assets/projects/cueddata/web/data-page-demo.mp4?v=3', poster: 'assets/projects/cueddata/web/data-page-demo-poster.jpg?v=3', ratio: '16 / 9', caption: 'Data page demo' },
        ],
      },
      {
        columns: 'row',
        mediaWidth: '820px',
        media: [
          { src: 'assets/projects/cueddata/web/production-page.png', ratio: '2400 / 1264', caption: 'Production page interface' },
          { src: 'assets/projects/cueddata/web/data-page.png', ratio: '2400 / 1345', caption: 'Data page interface' },
        ],
      },
    ],
  },
  {
    slug: 'cuedkit',
    title: 'CuedKit',
    blurb: 'An easy, open-source robotic hand kit for education and research',
    tags: ['Robotics', 'Education', 'Open Source', 'Assistive Technology'],
    summary:
      'CuedKit is a low-cost robotic hand and arm kit that performs Mandarin Cued Speech. </br> </br> Anyone can order a kit from me, available at the cost of materials. It includes the printed hand and arm, the electronics and the face sheet, plus video assembly guides. </br> </br> Later, the user can also follow the course to play and learn.',
    meta: {
      Timeline: 'Aug – Oct 2026',
      Role: 'Designer & Developer',
      Position: 'Research Assistant to Prof. Li Liu at HKUST GZ',
      GitHub: { text: 'github.com/floracao111/cuedkit', href: 'https://github.com/floracao111/cuedkit' },
    },
    logo: 'assets/projects/cuedkit/web/cuedkit-logo.svg',
    logosOnCover: true, // also show the logo, small, on the homepage cover
    logos: [{ src: 'assets/projects/cueddata/web/hkustgz.png', alt: 'HKUST (Guangzhou)', height: 50, coverHeight: 20 }], // beside the title, same size as on CuedData's
    cover: { src: 'assets/projects/cuedkit/web/render2-cover.jpg', alt: 'CuedKit hand and arm beside its open kit box' }, // earlier: render1.jpg, and before that the Blender video cover-blender.mp4
    // earlier: render1-large.jpg alone; before that concept-2.jpg and finished-hand.jpg
    heroRow: true, // side by side at the same height
    hero: [
      { src: 'assets/projects/cuedkit/web/render2.jpg', ratio: '2209 / 1472', alt: 'CuedKit hand and arm beside its open kit box' },
      { src: 'assets/projects/cuedkit/web/render3.jpg', ratio: '2222 / 1481', alt: 'CuedKit hand in front of the face sheet, connected to a laptop', caption: '3D product renders' },
    ],
    sections: [
      {
        title: 'How it works',
        label: 'Step 1',
        heading: 'Order the kit',
        text: 'Order a kit for about 50 USD (~330 CNY) from the website. It is available at cost, with no profit. This is nearly 60% cheaper than my previous version with a prefabricated hand.',
      },
      {
        label: 'Step 2',
        heading: 'Receive the kit',
        text: 'The kit arrives with the printed hand and arm, the electronics, and a face sheet printed on A4 that marks where the arm points for each hand position.',
        mediaWidth: '54em', // as wide as the paragraph
        media: [
          { src: 'assets/projects/cuedkit/web/parts-list.jpg?v=2', ratio: '2000 / 548', alt: 'Parts list: hand, arm, electronics and the face sheet' },
        ],
      },
      {
        label: 'Step 3',
        heading: 'Follow guided assembly',
        text: 'The user follows the step-by-step video tutorials to assemble the hand and the arm.',
        columns: 'row', // the recording and the assembly render side by side, same height
        media: [
          { src: 'assets/projects/cuedkit/web/hand-assembly-page.mp4', poster: 'assets/projects/cuedkit/web/hand-assembly-page-poster.jpg', ratio: '1710 / 1696', caption: 'Hand assembly page' },
          { src: 'assets/projects/cuedkit/web/cuedkit-assembly.mp4', poster: 'assets/projects/cuedkit/web/cuedkit-assembly-poster.jpg', ratio: '1008 / 1512', alt: 'Render of the CuedKit arm being put together' },
        ],
      },
      {
        label: 'Step 4',
        heading: 'Learn through the course',
        text: [
          'Finally, the user connects the hand to the web course, which teaches Cued Speech in thirteen short lessons, from the 8 handshapes and 5 positions to full sentences.',
          'On the pinyin chart, tap any sound and watch the hand cue it. Later, learners build the cue themselves by picking the handshape and position.',
          '<a class="pop" href="https://floracao111.github.io/cuedkit/download.html" target="_blank" rel="noopener">Preview the course website here!</a>',
        ],
        columns: 'row',
        media: [
          { src: 'assets/projects/cuedkit/web/course-alphabet.jpg', ratio: '1000 / 1076', caption: 'Pinyin chart' },
          { src: 'assets/projects/cuedkit/web/course-lesson.jpg', ratio: '1400 / 876', caption: 'Lesson: tap and watch the hand' },
        ],
      },
      {
        title: 'Origin',
        text: [
          'While building <a href="cueddata">CuedData</a>, I needed a robotic hand. There were no open-source robotic hands that were easy to print or assemble, so I bought a prefabricated one online. It was not cheap, and it still was not dexterous enough to perform one of the handshapes (a peace sign). The more dexterous options were significantly more expensive.',
          'So I decided to build my own: simple to assemble, and just dexterous enough for Cued Speech. I designed it as an open-source kit available at cost, so others would not run into the same problem.',
        ],
      },
      {
        heading: 'Why a physical robot?',
        text: [
          'Physical teaching aids remain useful because they can be observed, manipulated, and revisited in real space. A robotic hand can sit on a desk, hold a Cued Speech shape, and be interacted with directly.',
          'Working with the Mandarin Cued Speech team at HKUST GZ, I understood they travel to special schools to teach students face-to-face rather than relying on video lessons.',
        ],
        stat: {
          value: '73%',
          text: 'of significant results favored physically present robots over virtual agents shown on a screen.',
          source: 'Li, International Journal of Human-Computer Studies, 2015',
        },
        statAfter: true, // the figure comes after the paragraphs
        // a small video nested beside this section's narrowed text, exactly as tall as it
        beside: { src: 'assets/projects/cuedkit/web/current.mp4', poster: 'assets/projects/cuedkit/web/current-poster.jpg', ratio: '9 / 16', alt: 'CuedKit cueing', short: true, tall: true, textWidth: '74%' },
      },
      {
        heading: 'Who’s it for?',
        text: [
          'Learners, educators and researchers.',
          'Today, learning often depends on specialized teachers and in-person instruction. CuedKit adds a reusable physical resource that can be used beyond the classroom.',
        ],
      },
      {
        heading: 'Where CuedKit sits',
        // one sentence per line, then the takeaway as its own paragraph, all before the table
        text: [
          'Yale OpenHand proved open-source hands can be research-level.<br>e-NABLE proved open-source 3D prints can reach real users in need.<br>Makeblock proved kits can be fun and educational.<br>Robotics labs proved robotic hands can demonstrate sign language.',
          'CuedKit brings them together in a low-cost, open-source robotic hand for Cued Speech and potentially other visual communication methods.',
        ],
        table: {
          columns: ['Open Source', 'Low Cost', 'Sign Language /<br>Cued Speech', 'Assemblable'],
          rows: [
            ['Yale OpenHand', true, false, false, true],
            ['e-NABLE', true, true, false, true],
            ['Makeblock', false, true, false, true],
            ['Robotics labs', false, false, true, false],
            ['CuedKit', true, true, true, true],
          ],
          highlight: 'CuedKit',
          tone: 'nude', // the colour of the printed hand (was 'pink')
        },
      },
      {
        heading: 'Design question',
        text: '<span class="big">How do I make an affordable & educational robot hand easily available for people?</span>',
      },
      {
        heading: 'Design principles',
        text: [
          '<b>Affordable</b><br>Available at cost, with no profit.<br>Print-in-place, fewer parts.<br>Factory-free production.',
          '<b>Educational</b><br>Learn through movements.<br>Structured lessons and quizzes.<br>Easy practice by typing and seeing every syllable cued.',
        ],
        textPair: true,
      },
      {
        title: 'Robotic hand iterations',
        text: [
          'My goal was to print as many parts in place as possible, so the hand is easy to print and quick to put together.',
          '<a href="cueddata">CuedData</a>’s prefabricated hand couldn’t move its index finger sideways, so it couldn’t form the 8th handshape. CuedKit gives the index finger its own servo.',
        ],
        columns: 3,
        media: [
          { src: 'assets/projects/cuedkit/web/index-rotate-blender.mp4', poster: 'assets/projects/cuedkit/web/index-rotate-blender-poster.jpg', ratio: '4 / 3', caption: 'Designing in Blender' },
          { src: 'assets/projects/cuedkit/web/iterations1.jpg', ratio: '4 / 3', caption: 'Iterations' },
          { src: 'assets/projects/cuedkit/web/index-open.jpg?v=2', ratio: '4 / 3', caption: 'Index finger open' },
          { src: 'assets/projects/cuedkit/web/hand2.mp4', poster: 'assets/projects/cuedkit/web/hand2-poster.jpg', ratio: '4 / 3', alt: 'The hand moving', caption: 'Hand inside' },
          { src: 'assets/projects/cuedkit/web/finished-hand.jpg', ratio: '4 / 3', alt: 'The finished hand and arm', caption: 'Finished hand, front' },
          { src: 'assets/projects/cuedkit/web/finished-hand-2.jpg', ratio: '4 / 3', alt: 'The finished hand and arm', caption: 'Finished hand, side' },
        ],
      },
      {
        text: 'Step-by-step guides like these are live on the website. See more in the next section.',
        columns: 3,
        media: [
          { src: 'assets/projects/cuedkit/web/tutorial1.mp4', poster: 'assets/projects/cuedkit/web/tutorial1-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/cuedkit/web/tutorial2.mp4', poster: 'assets/projects/cuedkit/web/tutorial2-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/cuedkit/web/tutorial4.mp4', poster: 'assets/projects/cuedkit/web/tutorial4-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        title: 'What’s next',
        text: [
          'CuedKit’s code and course are open source on <a href="https://github.com/floracao111/cuedkit" target="_blank" rel="noopener">GitHub</a>.',
          'I am developing original finger mechanics so the whole hand can be fully open source, free for anyone to download and print.',
          'The current finger mechanism is adapted from <a href="https://makerworld.com/en/models/1772809-overengineered-mechanical-hand-v2-4-fingers" target="_blank" rel="noopener">Overengineered Mechanical Hand V2</a>, a licensed design by <a href="https://makerworld.com/@user_940602127" target="_blank" rel="noopener">TLPOD on MakerWorld</a>.',
        ],
      },
    ],
  },
  {
    slug: 'vlm-inferential-privacy',
    title: 'Research: VLM Inferential Privacy Visualization',
    status: 'Under review', // bubble on the homepage cover

    blurb: 'Exploring design approaches for visualizing and addressing VLM inferential privacy risks.',
    tags: ['Inferential Privacy', 'Visual Modality', 'Vision-Language Model', 'Design', 'Visualization'],
    summary:
      'How can people see and control what AI infers from their surroundings? <br><br> With 13 HCI researchers we elicited a three-dimensional design space, instantiated it as six design options, and evaluated them through speed dating with 100 end users.',
    preface: 'This page provides a high level overview of ongoing research currently under review. The title and content have been adapted for portfolio presentation and do not reproduce the submitted paper.',
    meta: {
      Context: 'Research project supervised by Professor Xin Yi at Tsinghua University',
      Timeline: 'Jun – Sep 2026',
      Role: 'Research Assistant, design space elicitation (RQ1)',
      Status: 'Manuscript under review',
    },
    logosOnCover: true, // also show the logo, small, on the homepage cover
    logos: [{ src: 'assets/projects/vlm-inferential-privacy/web/tsinghua-university-logo-freelogovectors.net_.png', alt: 'Tsinghua University', height: 46 }],
    // the research's own lavender, from the Figma portfolio
    column: true,
    tone: '#8a7be0',
    toneSoft: '#f3f0fd',
    // Co-authors are left out on purpose while the paper is under review.
    cover: { src: 'assets/projects/vlm-inferential-privacy/web/inference-example.jpg', position: '60% 50%' },
    hero: {
      src: 'assets/projects/vlm-inferential-privacy/web/hero.jpg',
      ratio: '2400 / 1510',
      alt: 'A desk scene: a laptop, a mouse and a prescription bottle may reveal a person’s occupation, finances and health. The design intervention tells the user which objects are being analysed and lets them block it.',
      caption: 'Scenario: a person working from home, with everyday objects visible on the desk.',
    },
    sections: [
      {
        heading: 'Background',
        text: 'VLMs in AI glasses and phones see what users see. They can also infer what users never shared, like health, income, or location.',
        media: [{ src: 'assets/projects/vlm-inferential-privacy/web/illustration.png', ratio: '1589 / 804', width: '720px', alt: 'A person photographs a desk with a pill bottle; the AI infers a health condition, medication and routine.' }],
      },
      {
        heading: 'Related work',
        list: [
          { term: 'Inference risks', text: 'LLMs infer personal traits from text, and VLMs even more from images, video, and audio.' },
          { term: 'User perception', text: 'Users guess model inferences barely above chance, and rewording prompts rarely helps.' },
          { term: 'Awareness & control', text: 'Nutrition labels, PriviAware, and privacy sliders surface and limit direct data collection.' },
          { term: 'Privacy design spaces', text: 'Schaub et al. and Feng et al. map notices and choices by timing, channel, and modality.' },
        ],
      },
      {
        heading: 'Gap',
        list: [
          { term: 'Measured, not mitigated', text: 'Benchmarks show what models can infer, but existing mitigations stay manual and text-based.' },
          { term: 'Built for direct leakage', text: 'Notices, controls, and design spaces miss how harmless details add up to inferences.' },
        ],
      },
      {
        heading: 'Research question',
        text: '<span class="tone-big">How can we visualize and control VLM inferential privacy risks effectively across different contexts?</span>',
      },
      {
        heading: 'Research overview',
        cardCols: 3,
        cards: [
          { tag: 'RQ1', heading: 'Eliciting design space', text: 'What design space underpins the visualization and control of VLM inferential privacy risks?', steps: ['Organize workshop', 'Cluster features across designs', 'Elicit design space'] },
          { tag: 'RQ2', heading: 'Instantiated design options', text: 'What designs can visualize and enable control over VLM inferential privacy risks?', steps: ['Synthesize six design options', 'Draw storyboards', 'Build high-fidelity prototypes'] },
          { tag: 'RQ3', heading: 'Evaluation across UX aspects', text: 'How do users evaluate these designs across different user experience aspects?', steps: ['Run speed dating', 'Collect ratings and rankings', 'Identify seven design tensions'] },
        ],
      },

      {
        title: 'RQ1: Eliciting the design space',
        heading: 'Participants',
        figures: [
          { value: '13', label: 'HCI researchers' },
          { value: '4.2 yrs', label: 'avg. research experience' },
          { value: '6.5', label: 'avg. publications' },
        ],
        text: 'We asked each of the 13 participants to propose two designs, collected all 26, and analyzed them together to elicit the design space.',
      },
      {
        heading: 'Study design',
        split: true,
        list: [
          { term: 'Consent', text: 'Confidentiality and the right to withdraw.' },
          { term: 'Brief', text: 'A booklet with the definition and a reference example.' },
          { term: 'Design', text: 'Two or more designs each, on any device or modality.' },
        ],
        media: [{ src: 'assets/projects/vlm-inferential-privacy/web/ref-glasses.jpg', ratio: '1672 / 1044', caption: 'The booklet’s reference example: smart glasses flag a prescription bottle, and the user can ignore or block the inference.' }],
      },
      {
        heading: 'Collected designs (26 in total)',
        media: [{ src: 'assets/projects/vlm-inferential-privacy/web/collected.jpg', ratio: '1449 / 705', alt: 'Thumbnails of the collected designs from sessions P1 to P9' }],
      },
      {
        heading: 'Analysis',
        flow: [
          { heading: 'Extract', text: 'Extracting the core features of all 26 designs.' },
          { heading: 'Cluster', text: 'Similar features were grouped bottom-up.' },
          { heading: 'Refine', text: 'Groups were merged until distinct categories emerged.' },
          { heading: 'Derive', text: 'Categories became dimensions of the design space.' },
        ],
      },
      {
        heading: 'Design space',
        text: 'Clustering the designs bottom-up helped us derive 3 dimensions of the design space.',
        cardRows: [
          {
            lead: 'Visual anchor',
            cards: [
              { heading: 'Object', text: 'On the object itself.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-object.jpg', ratio: '584 / 328' } },
              { heading: 'Interface', text: 'In a separate panel.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-interface.jpg', ratio: '604 / 336', fit: 'contain' } },
            ],
          },
          {
            lead: 'Visual depth',
            cards: [
              { heading: 'Simple', text: 'Simple label or action.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-simple.jpg', ratio: '592 / 392' } },
              { heading: 'Complex', text: 'Evidence showing inference.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-complex.jpg', ratio: '688 / 372' } },
            ],
          },
          {
            lead: 'Timing',
            cards: [
              { heading: 'In-situ', text: 'During capture or use.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-insitu.jpg', ratio: '568 / 384' } },
              { heading: 'Post-situ', text: 'Afterward, periodic review.', media: { src: 'assets/projects/vlm-inferential-privacy/web/ds-postsitu.jpg', ratio: '648 / 380', fit: 'contain' } },
            ],
          },
        ],
      },

      {
        title: 'RQ2: Six instantiated design options',
        heading: 'From dimensions to designs',
        split: true, // paragraphs on the left, the figure on the right
        text: [
          'From the three dimensions elicited in RQ1, we mixed and matched options to create six designs, D1–D6.',
          'Each design takes one option from every dimension of the design space. Together, the six cover different mixes of where a cue sits, how much it explains, and when it appears. <span class="aside">(D4 sits between simple and complex, so the figure marks it as intermediate.)</span>',
        ],
        media: [{ src: 'assets/projects/vlm-inferential-privacy/web/sankey.png', ratio: '1269 / 1047', width: '460px', alt: 'How each design takes one option from visual anchor, visual depth and timing' }],
      },
      {
        heading: 'From designs to storyboards',
        text: 'We turned the design space into six designs (D1–D6), spanning panel-based, conversational, and in-situ interaction. Each was built as a storyboard and a high-fidelity prototype to test with people in speed dating for RQ3.',
        cards: [
          { tag: 'D1', heading: 'Central Risk List', text: 'After a walk past a clinic, your phone lists what AI guessed. You delete what’s too personal.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d1.jpg', ratio: '1881 / 515' } },
          { tag: 'D2', heading: 'Conversational Control', text: 'You ask for help at home, and the assistant shares what it inferred. You tell it what to forget.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d2.jpg', ratio: '1919 / 546' } },
          { tag: 'D3', heading: 'Marked Clues + Side Explanation', text: 'Your camera marks a pill box and a late-night clock, explains the risk, and you blur them.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d3.jpg', ratio: '1796 / 471' } },
          { tag: 'D4', heading: 'Step-by-Step Timeline', text: 'Your glasses piece days of moments into one guess. You tap the step that gave too much away.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d4.jpg', ratio: '1755 / 442' } },
          { tag: 'D5', heading: 'Contextual Lightweight Hint', text: 'Walking down the street, you spot small icons by risky things. Tap one, or simply keep going.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d5.jpg', ratio: '2038 / 549' } },
          { tag: 'D6', heading: 'In-place Risk Action', text: 'At your desk, a card opens right on the object. You protect it and watch the risk update.', media: { src: 'assets/projects/vlm-inferential-privacy/web/d6.jpg', ratio: '1889 / 585' } },
        ],
      },

      {
        title: 'RQ3: Speed dating with end users',
        heading: 'How do users evaluate these designs across different user experience aspects?',
        flow: ['Storyboard', 'Prototype', 'Privacy action', 'Rate 6 UX aspects', 'Rank the 3'],
        textAfter: 'Each of 100 Prolific users (U.S./U.K.) evaluated 3 random designs in counterbalanced order.',
      },
      {
        heading: 'Participants',
        figures: [
          { value: '100', label: 'participants' },
          { value: '54 / 46', label: 'male / female' },
          { value: '40.9', label: 'mean age' },
          { value: '76%', label: 'live in the U.K.' },
        ],
        bars: {
          caption: 'Final ranking: mean rank out of 3, lower is better',
          worst: 2.5, // bars measure the distance from a rank of 2.5, so the best design has the longest bar
          rows: [
            { label: 'D3 Marked Clues + Side Explanation', value: 1.68 },
            { label: 'D1 Central Risk List', value: 1.85 },
            { label: 'D4 Step-by-Step Timeline', value: 2.11 },
            { label: 'D5 Contextual Lightweight Hint', value: 2.13 },
            { label: 'D2 Conversational Control', value: 2.16 },
            { label: 'D6 In-place Risk Action', value: 2.21 },
          ],
        },
      },
      {
        heading: 'Findings',
        text: [
          'No significant differences among the six designs on any rating.',
          'D3 ranked best, followed by D1.',
          'Trust in automation predicted higher control, understanding, trust, and overall rating.',
          'Privacy concern predicted higher relevance and understanding.',
        ],
      },
      {
        heading: 'Seven design tensions',
        numbered: [
          'Spatial grounding vs. visual clutter',
          'Explanatory depth vs. operational efficiency',
          'Automated protection vs. user-adjustable criteria',
          'Immediate warnings vs. task interruption',
          'Centralized overview vs. in-image grounding',
          'Risk awareness vs. actionable protection',
          'Default protection vs. item-level review',
        ],
      },
      {
        heading: 'Discussion',
        text: [
          'Decouple perception from auditing: light in-situ cues now, explanations in a later review.',
          'Trust can backfire through automation bias or alert fatigue.',
          'Detect and sanitize on-device, before frames reach the cloud.',
        ],
      },
      {
        heading: 'Contribution',
        text: [
          'A design space for VLM inferential privacy, built around visual anchor, visual depth, and timing.',
          'Six representative designs, built as storyboards and high-fidelity prototypes, that give HCI practitioners ways to mitigate these risks.',
          'Empirical insights into the tensions among cognitive load, explanatory depth, and user agency, and how spatial grounding and trust shape users’ mental models.',
        ],
      },
    ],
  },
  {
    slug: 'literal-language-machine',
    title: 'Literal Language Machine (LLM)',
    blurb: 'Little worker picking out tokens all day',
    tags: ['Robotics', 'AI', 'Installation'],
    summary:
      'LLMs predict the next most probable token to create text. </br> </br> I imagined ChatGPT as a little factory worker who spends all day picking up tokens to create sentences. </br> </br> A literal “Language Machine”.',
    meta: {
      Year: '2024',
      Medium: 'Magnetic screwdriver, bolts and nuts, Arduino Uno, 3D prints, servo motors, OpenAI API',
    },
    cover: { src: 'assets/projects/literal-language-machine/web/cover.mp4?v=2', poster: 'assets/projects/literal-language-machine/web/cover-poster.jpg?v=2' },
    hero: { src: 'assets/projects/literal-language-machine/web/vid2.mp4', poster: 'assets/projects/literal-language-machine/web/vid2-poster.jpg' },
    sections: [
      {
        label: 'Concept & inspiration',
        text: 'LLMs create text by predicting the next most probable token. I imagined ChatGPT as a little factory worker who spends all day picking up tokens to build sentences.',
        columns: 'row',
        mediaWidth: '640px', // the call-centre photo is small, so keep the row modest
        media: [
          { src: 'assets/projects/literal-language-machine/web/inspiration-factory.jpg', ratio: '1286 / 856', alt: 'Factory workers sorting small red parts on a conveyor' },
          { src: 'assets/projects/literal-language-machine/web/inspiration-call-centre.jpg', ratio: '295 / 290', alt: 'A huge hall packed with rows of computer workstations' },
        ],
      },
      {
        label: 'Chatting with it',
        text: 'An OpenAI API powered interface lets the audience chat with the little worker and control the temperature setting.',
        columns: 2,
        media: [
          { src: 'assets/projects/literal-language-machine/web/chatting-with-bot-1.mp4', poster: 'assets/projects/literal-language-machine/web/chatting-with-bot-1-poster.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/literal-language-machine/web/webpage-screenshot.png', ratio: '4 / 3', fit: 'contain' },
        ],
        textBelow: 'Low temperature, the worker sounds sane, normal.',
      },
      {
        columns: 'row',
        textBelow: 'High temperature, the worker becomes disturbed, sentences break into random tokens.',
        media: [
          { src: 'assets/projects/literal-language-machine/web/chatting-with-bot-2.mp4', poster: 'assets/projects/literal-language-machine/web/chatting-with-bot-2-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/literal-language-machine/web/chatting-with-bot-result.mp4', poster: 'assets/projects/literal-language-machine/web/chatting-with-bot-result-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/literal-language-machine/web/high-temperature-output.jpg', ratio: '1350 / 1270', alt: 'A high-temperature answer: words, code and scripts jumbled into random tokens' },
        ],
      },
      {
        label: 'Working diagram',
        text: 'The website sends a question to GPT, and while it generates an answer, the arm moves to collect “tokens”.',
        flow: [
          { heading: 'Front end', text: 'Sends a question and the chosen temperature.' },
          { heading: 'Back end server', text: 'Asks GPT through the OpenAI API.' },
          { heading: 'Arduino', text: 'The robot arm works to collect “tokens”.' },
          { heading: 'Front end', text: 'GPT’s response comes back to the page.' },
        ],
      },
      {
        label: 'Fabrication',
        text: 'The arm is mostly 3D printed. I modeled its limbs to curve like bones, so it seems to hunch over its work.',
        columns: 3,
        media: [
          { src: 'assets/projects/literal-language-machine/web/process1.mp4', poster: 'assets/projects/literal-language-machine/web/process1-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/literal-language-machine/web/process2.mp4', poster: 'assets/projects/literal-language-machine/web/process2-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/literal-language-machine/web/process-3.mp4', poster: 'assets/projects/literal-language-machine/web/process-3-poster.jpg', ratio: '9 / 16' },
        ],
      },
      {
        columns: 1,
        media: [
          { src: 'assets/projects/literal-language-machine/web/process.png' },
        ],
      },
      // {
      //   columns: 1,
      //   media: [
      //     { src: 'assets/projects/literal-language-machine/web/vid1.mp4', poster: 'assets/projects/literal-language-machine/web/vid1-poster.jpg' },
      //   ],
      // },
    ],
  },

  {
    slug: 'asapoop',
    title: 'ASAPoop',
    blurb: "What if one day, you could order a toilet just like you order a ride?",
    tags: ['Interactive Game', 'Physical Computing', 'Alt Controller'],
    summary:
      'What if one day, you could order a toilet just like you order a ride? </br> ASAPoop is an interactive game where players ride a stationary bike to deliver mobile toilets in the city. Built with a bike and a toilet combined with Arduino and Unity, the game uses bike riding as an alt controller for a toilet delivery service.',
    meta: {
      Context: 'Parsons DT Core Studio, group project: “Alternative Controller”',
      Role: 'Concept, Arduino, Hardware Fabrication, Video',
      Year: '2025',
      Medium: 'Portable toilet, old bike, bike trainer, tachometer, bike bell, Arduino, motor, wood, 3D prints, Unity interactive game',
      Collaborators:
        'Jiazhen Luo: Concept, Arduino, Hardware Fabrication; Daniel Meng: Game Development; Mere Cui: Game Illustration',
      Professor: 'Sven Travis',
    },
    logo: 'assets/projects/asapoop/web/asapoop-logo.png',
    // school logo, small, top-right of the homepage cover only
    coverLogos: [{ src: 'assets/projects/asapoop/web/logo-parsons.png', alt: 'Parsons School of Design', coverHeight: 16 }],
    cover: { src: 'assets/projects/asapoop/web/cover.mp4', poster: 'assets/projects/asapoop/web/cover-poster.jpg' },
    hero: { embed: 'https://player.vimeo.com/video/1072852598?h=f3d234d2d4', alt: 'ASAPoop — project video' },
    sections: [
      {
        label: 'Concept & inspiration',
        text: 'Inspired by the real-world challenge of finding a toilet while out in the city, we imagined a service where mobile toilets could be delivered on demand, similar to a taxi or food delivery app.',
        columns: 'row',
        mediaWidth: '760px',
        media: [
          { src: 'assets/projects/asapoop/web/sign-1.jpg', ratio: '830 / 576', alt: 'Sign: No public restrooms, please don’t ask' },
          { src: 'assets/projects/asapoop/web/sign-2.jpg', ratio: '1248 / 692', alt: 'Sign: Notice, restroom for customers only' },
          { src: 'assets/projects/asapoop/web/sign-3.jpg', ratio: '948 / 492', alt: 'Sign: Restrooms for customer use only' },
        ],
      },
      {
        label: 'How to play',
        text: [
          'The player pedals the bike as the delivery driver. Speed comes from how fast you pedal. Ringing the bell clears pedestrians, but ringing too much causes a disturbance.',
          'The goal is to deliver the toilet in time, without breaking traffic rules.',
        ],
        columns: 3,
        media: [
          { src: 'assets/projects/asapoop/web/vid3.mp4', poster: 'assets/projects/asapoop/web/vid3-poster.jpg', ratio: '16 / 9', caption: 'Receive a request from a customer' },
          { src: 'assets/projects/asapoop/web/vid2.mp4', poster: 'assets/projects/asapoop/web/vid2-poster.jpg', ratio: '16 / 9', caption: 'Pedal to drive' },
          { src: 'assets/projects/asapoop/web/vid4.mp4', poster: 'assets/projects/asapoop/web/vid4-poster.jpg', ratio: '16 / 9', caption: 'Ring the bell at pedestrians' },
        ],
      },
      {
        label: 'Endings',
        columns: 3,
        media: [
          { src: 'assets/projects/asapoop/web/vid1.mp4', poster: 'assets/projects/asapoop/web/vid1-poster.jpg', ratio: '16 / 9', caption: 'Traffic violation or disturbance: arrested' },
          { src: 'assets/projects/asapoop/web/ending-late.jpg', ratio: '16 / 9', caption: 'Late: unsuccessful' },
          { src: 'assets/projects/asapoop/web/asapoop3.jpg', ratio: '16 / 9', caption: 'On time: successful, the toilet seat pops open' },
        ],
      },
      {
        label: 'How the system was built',
        text: 'We took an old bike, a bike trainer, a bell, a portable toilet and some electronics, and turned them into one game controller.',
        columns: 'row', // the two diagrams side by side at the same height
        media: [
          { src: 'assets/projects/asapoop/web/diagram-build.jpg', ratio: '1290 / 765', alt: 'The bike controller: bike bell and open circuit, Arduino tachometer, bike trainer, servo motor with hinges and linkage, reconstructed bike parts' },
          { src: 'assets/projects/asapoop/web/diagram-flow.jpg', ratio: '1535 / 750', alt: 'How a game runs: a request comes in, the tachometer and bell send real-time signals to Unity, and on success the toilet seat opens' },
        ],
      },
      {
        label: 'How we turned the bike into a controller',
        cardCols: 3,
        cards: [
          { heading: 'Tachometer', text: 'Menu: scroll<br>Game: speed', media: { src: 'assets/projects/asapoop/web/asapoop4.jpg', ratio: '16 / 9', alt: 'The tachometer reading the pedals' } },
          { heading: 'Bike bell', text: 'Menu: select<br>Game: ring at pedestrians', media: { src: 'assets/projects/asapoop/web/bell.jpg', ratio: '16 / 9', alt: 'The bike bell, wired as an open circuit' } },
          { heading: 'Motor', text: 'Success: pops up the toilet seat', media: { src: 'assets/projects/asapoop/web/seat-open.jpg', ratio: '16 / 9', alt: 'The servo lifting the toilet seat' } },
        ],
      },
      {
        label: 'Playtests',
        text: 'Playtests turned into a workout. The controller makes every move in the game a real physical one.',
        columns: 3,
        media: [
          { src: 'assets/projects/asapoop/web/real-player1.mp4', poster: 'assets/projects/asapoop/web/real-player1-poster.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/asapoop/web/real-plaer2.mp4', poster: 'assets/projects/asapoop/web/real-plaer2-poster.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/asapoop/web/real-player3.mp4', poster: 'assets/projects/asapoop/web/real-player3-poster.jpg', ratio: '3 / 4' },
        ],
      },
    ],
  },
  {
    slug: 'electric-noguchi',
    title: 'Electric Noguchi',
    blurb: 'Move light anywhere!',
    tags: ['Robotics', 'Design'],
    summary: 'Joystick-controlled Noguchi lamp. Move light anywhere!',
    meta: {
      Year: '2025',
      Medium: 'Lightbulb, Noguchi lampshade, 3D prints, aluminum profile, Arduino, servo motors, joystick',
    },
    cover: { src: 'assets/projects/electric-noguchi/web/cover.mp4?v=2', poster: 'assets/projects/electric-noguchi/web/cover-poster.jpg?v=2' },
    hero: false,
    sections: [
      {
        columns: 1,
        media: [{ src: 'assets/projects/electric-noguchi/web/video1.mp4', poster: 'assets/projects/electric-noguchi/web/video1-poster.jpg' }],
      },
      {
        columns: 2,
        media: [
          { src: 'assets/projects/electric-noguchi/web/img_1497.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/electric-noguchi/web/img_1493.jpg', ratio: '4 / 3' },
        ],
      },
      {
        columns: 2,
        media: [
          { src: 'assets/projects/electric-noguchi/web/img_1494.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/electric-noguchi/web/img_1498.jpg', ratio: '4 / 3' },
        ],
      },
    ],
  },
  {
    slug: 'stretch-a-sketch',
    title: 'Stretch a Sketch',
    blurb: 'Draw a line art, see it turn into pixel art',
    summary: 'Draw a line art. See it turn into pixel art!',
    tags: ['Hardware Hacking', 'Interactive Game', 'Generative AI'],
    meta: {
      Timeline: 'Oct – Dec 2026',
      Medium: 'TrimUI Brick Pro, Claude Sonnet 5.5, Oracle Cloud',
      Professor: 'David Carroll',
      GitHub: { text: 'github.com/floracao111/stretch-a-sketch', href: 'https://github.com/floracao111/stretch-a-sketch' },
    },
    cover: { src: 'assets/projects/stretch-a-sketch/web/cover.mp4?v=4', poster: 'assets/projects/stretch-a-sketch/web/cover-poster.jpg?v=4' },
    hero: { src: 'assets/projects/stretch-a-sketch/web/cover-vid.mp4?v=2', poster: 'assets/projects/stretch-a-sketch/web/cover-vid-poster.jpg?v=2', ratio: '16 / 9' },
    sections: [
      {
        heading: 'How to play',
        text: 'Draw one line with the two sticks, like an Etch A Sketch. About a minute later, Claude sends it back as 90s pixel art.',
        columns: 'row',
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/start.mp4', poster: 'assets/projects/stretch-a-sketch/web/start-poster.jpg', ratio: '958 / 1278', alt: 'Start', caption: 'Start' },
          { src: 'assets/projects/stretch-a-sketch/web/draw.mp4', poster: 'assets/projects/stretch-a-sketch/web/draw-poster.jpg', ratio: '948 / 1264', alt: 'Draw', caption: 'Draw' },
          { src: 'assets/projects/stretch-a-sketch/web/finish.mp4', poster: 'assets/projects/stretch-a-sketch/web/finish-poster.jpg', ratio: '944 / 1258', alt: 'Art arrives', caption: 'Art arrives' },
        ],
      },
      {
        heading: 'How Claude makes the art',
        text: [
          'Every drawing is two separate calls to Claude.',
          '<b>1. Recognize:</b> Claude looks at the sketch and decides what it is.',
          '<b>2. Draw:</b> Claude traces my line where I drew it and colors it in as 64 × 48 pixel art. It also gives it a name.',
        ],
      },
      {
        media: [{ src: 'assets/projects/stretch-a-sketch/web/big-picture.svg?v=2', ratio: '1000 / 380', alt: 'How a drawing travels: the Brick Pro sends your pen points to my cloud server, which asks Claude what it is, then asks Claude to draw it, checks the pixel art and sends it back as text' }],
      },
      {
        heading: 'The cloud server',
        text: [
          '<b>Why a server?</b> The Brick Pro has 1 GB RAM. It only handles the sketching and displaying. A small server on Oracle Cloud does the thinking.',
          '<b>Claude Code inside:</b> Claude Code runs on the server, only allowed to read a file, at low effort.',
          '<b>Built for weak Wi-Fi:</b> Tiny zipped uploads, automatic retries.',
        ],
      },
      {
        heading: 'Hacking the handheld',
        text: [
          '<b>Getting in:</b> USB - data mode, the handheld opens a root shell.',
          '<b>What I found inside:</b> A tiny Linux with a 4-core ARM chip. The screen and the sticks are plain files I can write to and read from.',
          '<b>How I build for it:</b> Every app is compiled on the server as one self-contained program.',
          '<b>How it shows up:</b> An app is just a folder on the SD card with a launcher and an icon.',
          '<b>Mapping the buttons:</b> I built a Button Test app to run on the device. It asks you to press every control one by one, and saves everything to the SD card.',
        ],
        columns: 2,
        mediaWidth: '54em', // as wide as the paragraphs above, not the full page
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/img_7394.jpg', ratio: '1 / 1', alt: 'Hacking the handheld' },
          { src: 'assets/projects/stretch-a-sketch/web/img_7395.jpg', ratio: '1 / 1', alt: 'Hacking the handheld' },
        ],
      },
      {
        heading: 'Sound',
        text: [
          '<b>Pencil on paper:</b> a scratching sound that gets louder the faster the pen moves.',
          '<b>Tick, click, whoosh, thud:</b> menus, pen down, send, delete.',
          '<b>The reveal:</b> a swelling rise, a boom and a chord as the art arrives.',
          '<b>Elevator music:</b> a cute eight-bar loop on the start screen and while the artist works.',
        ],
      },
      {
        heading: 'Early versions',
        text: 'Test sketches made by a script, colored in by Claude in different color schemes.',
        columns: 'row',
        mediaWidth: '54em', // as wide as the paragraphs
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/early/fish-sketch.png', ratio: '4 / 3', alt: 'Test sketch: fish' },
          { src: 'assets/projects/stretch-a-sketch/web/early/flower-sketch.png', ratio: '4 / 3', alt: 'Test sketch: flower' },
          { src: 'assets/projects/stretch-a-sketch/web/early/house-sketch.png', ratio: '4 / 3', alt: 'Test sketch: house' },
          { src: 'assets/projects/stretch-a-sketch/web/early/star-sketch.png', ratio: '4 / 3', alt: 'Test sketch: star' },
        ],
      },
      {
        columns: 'row',
        mediaWidth: '54em', // as wide as the paragraphs
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/early/fish-mono-art.png', ratio: '4 / 3', alt: 'Fish in the mono scheme', pixel: true },
          { src: 'assets/projects/stretch-a-sketch/web/early/flower-pastel-art.png', ratio: '4 / 3', alt: 'Flower in the pastel scheme', pixel: true },
          { src: 'assets/projects/stretch-a-sketch/web/early/house-synthwave-art.png', ratio: '4 / 3', alt: 'House in the synthwave scheme', pixel: true },
          { src: 'assets/projects/stretch-a-sketch/web/early/star-gameboy-art.png', ratio: '4 / 3', alt: 'Star in the Game Boy scheme', pixel: true },
        ],
      },
      {
        text: 'The laptop simulator, before the handheld worked.',
        columns: 'row',
        mediaWidth: '54em', // as wide as the paragraphs
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/early/web-tree-toxic.png', ratio: '1400 / 720', alt: 'The laptop simulator: a sketched tree and its pixel art' },
          { src: 'assets/projects/stretch-a-sketch/web/early/web-tree-gothic.png', ratio: '1400 / 706', alt: 'The same tree sketch in another color scheme' },
        ],
      },
      {
        text: 'The first loop on the handheld.',
        columns: 2,
        mediaWidth: '54em', // as wide as the paragraphs
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/early/apple-drawing.png', ratio: '1 / 1', alt: 'The Brick Pro showing a hand-drawn apple' },
          { src: 'assets/projects/stretch-a-sketch/web/early/apple-pixel-art.png', ratio: '1 / 1', alt: 'The same apple as pink pixel art on the Brick Pro' },
        ],
      },
      {
        heading: 'Gallery',
        columns: 3,
        media: [
          { src: 'assets/projects/stretch-a-sketch/web/early/4-gallery.jpg', ratio: '750 / 1000', alt: 'The gallery on the Brick Pro: twelve pixel-art pictures with their titles' },
        ],
      },
    ],
  },
  {
    slug: 'heated-machines',
    title: 'Heated Machines',
    blurb: 'Steel, heat and the human body',
    tags: ['Installation', 'Video'],
    // summary:
    //   'Steel and the human body are two powerful forces that shaped industrialization. This era saw human strength and labor driving the transformation of the world. This work reflects on how this period marked a shift in the Anthropocene, defined by the physical efforts of humanity.',
    meta: {
      Year: '2024',
      Medium: 'Stainless steel, synthetic hair, indoor heater, projection mapping',
    },
    cover: { src: 'assets/projects/heated-machines/web/heated2.jpg' },
    hero: false,
    sections: [
            {
        columns: 3,
        media: [
          { src: 'assets/projects/heated-machines/web/heated1.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/heated-machines/web/heated2.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/heated-machines/web/heated5.jpg', ratio: '4 / 3' },
        ],
      },
      
      {
        label: 'Ideation',
        text: [
          'Massive factories and the physical labor shaped an era of transformation. The raw strength and versatility of steel and the human body is magnetic.',
          'The projection combines black-and-white visuals of the human body and steel, distorted to highlight their shared strength and structure.',
        ],
        columns: 'row',
        media: [
          { src: 'assets/projects/heated-machines/web/inspo-photo-of-historical-labor.png', ratio: '1151 / 2400', alt: 'Inspiration: historical photos of factory labor', caption: 'Inspo' },
          { src: 'assets/projects/heated-machines/web/images-of-body-for-my-projection.png', ratio: '2400 / 1730', alt: 'Images of the body and steel used in the projection', caption: 'Projection images' },
        ],
      },
      {
        text: 'The heat immerses viewers in the intensity of industrialization as they approach.',
        columns: 3,
        media: [
          { src: 'assets/projects/heated-machines/web/img_0609.mp4', poster: 'assets/projects/heated-machines/web/img_0609-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/heated-machines/web/img_0612.mp4', poster: 'assets/projects/heated-machines/web/img_0612-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/heated-machines/web/img_0691.mp4', poster: 'assets/projects/heated-machines/web/img_0691-poster.jpg', ratio: '9 / 16' },
        ],
      },
    ],
  },
  {
    slug: 'light-senses-light',
    title: 'Light Senses Light',
    blurb: 'Light sculpture responding to other lights',
    tags: ['Installation', '3D Printing'],
    summary: 'Light sculpture responding to other lights.',
    meta: { Year: '2024', Medium: '3D prints, servo motors, Arduino' },
    cover: { src: 'assets/projects/light-senses-light/web/cover.mp4', poster: 'assets/projects/light-senses-light/web/cover-poster.jpg' },
    sections: [
      {
        columns: 3,
        media: [
          { src: 'assets/projects/light-senses-light/web/lamp1.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/light-senses-light/web/lamp2.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/light-senses-light/web/lamp4.jpg', ratio: '4 / 3' },
        ],
      },
    ],
  },
  {
    slug: 'cell',
    title: 'Cell',
    blurb: 'An android cell',
    tags: ['Installation'],
    summary: 'An android cell.',
    meta: { Year: '2024', Medium: 'Vinyl tubes, balloon, plastic globe, steel electrical box, water, hex nuts, resistors, water pump, Arduino' },
    cover: { src: 'assets/projects/cell/web/cover.mp4', poster: 'assets/projects/cell/web/cover-poster.jpg' },
    hero: { src: 'assets/projects/cell/web/cover-vid1.mp4', poster: 'assets/projects/cell/web/cover-vid1-poster.jpg' },
    sections: [
      {
        columns: 1,
        media: [
          { src: 'assets/projects/cell/web/vid2.mp4', poster: 'assets/projects/cell/web/vid2-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        columns: 3,
        media: [
          { src: 'assets/projects/cell/web/waterclock3.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/cell/web/waterclock2.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/cell/web/waterclock1.jpg-20-44-47-831.jpg', ratio: '3 / 4' },
        ],
      },
    ],
  },
  {
    slug: 'synapses',
    title: 'Synapses',
    blurb: 'How do memory and attention deteriorate',
    tags: ['Installation', '3D Environments', 'Projection Mapping'],
    summary:
      'How do memory and attention deteriorate over time in both the organic and artificial mind?',
    meta: {
      Year: '2024',
      Medium: 'Metal, plaster, wires, 3D environments, sound, projection mapping',
      Duration: '05:26',
      'My role': 'Fabrication, Unity 3D environment design',
      Collaborator: 'Ryan Elgin: metal fabrication, sound, projection mapping',
    },
    cover: { src: 'assets/projects/synapses/web/img_9723.jpg' },
    hero: { embed: 'https://player.vimeo.com/video/1019055871?h=f6af766b76', alt: 'Synapses — project video' },
    sections: [
      {
        columns: 2,
        media: [
          { src: 'assets/projects/synapses/web/img_9334.mp4', poster: 'assets/projects/synapses/web/img_9334-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/synapses/web/img_9329.mp4', poster: 'assets/projects/synapses/web/img_9329-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        label: '3D environments (Unity)',
        columns: 'row',
        media: [
          { src: 'assets/projects/synapses/web/img_9367.mp4', poster: 'assets/projects/synapses/web/img_9367-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/synapses/web/scene-1-and-pathway.mp4', poster: 'assets/projects/synapses/web/scene-1-and-pathway-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/synapses/web/messy-computer-scene.mp4', poster: 'assets/projects/synapses/web/messy-computer-scene-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        label: 'Projection mapping',
        columns: 'row',
        media: [
          { src: 'assets/projects/synapses/web/img_9490.mp4', poster: 'assets/projects/synapses/web/img_9490-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/synapses/web/img_9383.mp4', poster: 'assets/projects/synapses/web/img_9383-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/synapses/web/img_9394.mp4', poster: 'assets/projects/synapses/web/img_9394-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        columns: 2,
        media: [
          { src: 'assets/projects/synapses/web/untitled2.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/synapses/web/untitled1.jpg', ratio: '3 / 4' },
        ],
      },
    ],
  },
  {
    slug: 'housekeeping',
    title: 'Housekeeping',
    blurb: 'Melting, cleaning up',
    tags: ['Installation'],
    summary:
      'The rational self keeps things moving.</br> It sticks to the tasks and gets through the day, while a softer, messier part quietly melts underneath.',
    meta: {
      Year: '2025',
      Medium: 'Aluminum extrusions, servo motors, rubber gloves, sponges, ice, keyboard part, Arduino',
    },
    cover: { src: 'assets/projects/housekeeping/web/cover.mp4?v=2', poster: 'assets/projects/housekeeping/web/cover-poster.jpg?v=2' },
    hero: false,
    sections: [
      {
        columns: 2,
        media: [
          { src: 'assets/projects/housekeeping/web/keyboard1.mp4', poster: 'assets/projects/housekeeping/web/keyboard1-poster.jpg', ratio: '16 / 9' },
          { src: 'assets/projects/housekeeping/web/vid1.mp4', poster: 'assets/projects/housekeeping/web/vid1-poster.jpg', ratio: '16 / 9' },
        ],
      },
      {
        label: 'Process',
        columns: 2,
        media: [
          { src: 'assets/projects/housekeeping/web/casting1.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/housekeeping/web/casting2.jpg', ratio: '4 / 3' },
        ],
      },
      {
        columns: 2,
        media: [
          { src: 'assets/projects/housekeeping/web/img_9832.jpg', ratio: '4 / 3' },
          { src: 'assets/projects/housekeeping/web/keyboard.jpg', ratio: '4 / 3' },
        ],
      },
      {
        columns: 'row',
        media: [
          { src: 'assets/projects/housekeeping/web/img_9789.jpg', ratio: '3 / 4' },
          { src: 'assets/projects/housekeeping/web/img_9779.mp4', poster: 'assets/projects/housekeeping/web/img_9779-poster.jpg', ratio: '9 / 16' },
          { src: 'assets/projects/housekeeping/web/img_9839.jpg', ratio: '3 / 4' },
        ],
      },
    ],
  },
  {
    slug: 'tied',
    archived: true, // hidden from the site; delete this line to bring it back
    title: 'Tied',
    blurb: 'My Amazon shopping data',
    tags: ['Data', 'Installation'],
    summary:
      "Tied to consumption, I'm always moving, buying. </br> The faint hologram displays everything I purchased in the past three months. All of it playing an important yet temporary role in my life. The movement of the hair follows how long I spent shopping, according to the data Amazon collected.",
    meta: {
      Year: '2024',
      Medium: 'Acrylic, synthetic hair, fishing line, servo motors, Arduino, tablet',
    },
    cover: { src: 'assets/projects/tied/web/cover.mp4', poster: 'assets/projects/tied/web/cover-poster.jpg' },
    hero: { src: 'assets/projects/tied/web/vid1.mp4', poster: 'assets/projects/tied/web/vid1-poster.jpg' },
    sections: [
      {
        columns: 'row',
        media: [
          { src: 'assets/projects/tied/web/amazon1.png', ratio: '1582 / 1328', alt: 'Amazon order history' },
          { src: 'assets/projects/tied/web/amazon2.png', ratio: '1478 / 1412', alt: 'Amazon order history' },
          { src: 'assets/projects/tied/web/amazon3.png', ratio: '1656 / 1324', alt: 'Amazon order history' },
        ],
      },
      {
        columns: 1,
        media: [
          { src: 'assets/projects/tied/web/img_9157.mp4', poster: 'assets/projects/tied/web/img_9157-poster.jpg', ratio: '16 / 9' },
        ],
      },
    ],
  },
].filter((p) => !p.archived);
