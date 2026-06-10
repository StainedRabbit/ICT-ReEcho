const pdfPath = "assets/g9-g10-tle-ict-computer-programming.pdf";

const curriculumWeeks = [
  {
    week: "1",
    cluster: "Trends, careers, skills, and ergonomics",
    competencies: [
      "Discuss current trends, business/career opportunities, and skills needed in Computer Programming.",
      "Discuss computer ergonomics."
    ],
    activities: [
      "Programming Jobs Around Us",
      "My Future Programmer Self",
      "Spot the Risk! Ergonomics Detective",
      "Build a Healthy Workstation"
    ],
    evidence: "Career-skill match, career mini poster, ergonomic risk analysis, workstation demonstration.",
    planningFocus: "Context, relevance, safety, workplace readiness, health habits."
  },
  {
    week: "2",
    cluster: "HTML structure, elements, attributes, and editors",
    competencies: [
      "Distinguish HTML structure, elements, and attributes.",
      "Utilize an HTML editor in creating HTML documents."
    ],
    activities: [
      "Build the HTML Skeleton",
      "Fix the Broken Web Page",
      "My First Web Page",
      "Edit and Improve the Web Page"
    ],
    evidence: "Arranged HTML skeleton, corrected syntax errors, saved HTML file, browser preview.",
    planningFocus: "Acquisition of structure and syntax, guided correction, independent file creation."
  },
  {
    week: "3",
    cluster: "Headings, paragraphs, styles, and formatting",
    competencies: [
      "Apply heading, paragraph, styles, and formatting elements in an HTML document."
    ],
    activities: [
      "Design My Info Page",
      "Fix and Style the Web Page"
    ],
    evidence: "One-page information document, improved headings, organized paragraphs, formatted text.",
    planningFocus: "Text hierarchy, readable content, formatting choices, structure, and revision."
  },
  {
    week: "4",
    cluster: "Multimedia, lists, and tables",
    competencies: [
      "Embed multimedia elements in a webpage.",
      "Perform adding list in a webpage.",
      "Create a table in a webpage."
    ],
    activities: [
      "Add Media to My Web Page",
      "Multimedia Fix and Improve",
      "Create My List Page",
      "Fix and Organize the Lists",
      "Build My First Table",
      "Fix and Improve the Table"
    ],
    evidence: "Embedded image/audio/video, ordered and unordered lists, table with rows and columns, corrected media/list/table errors.",
    planningFocus: "Media purpose, file paths, list organization, table structure, and user-friendly presentation."
  },
  {
    week: "5",
    cluster: "HTML forms and links",
    competencies: [
      "Utilize HTML form, types, and elements in a webpage.",
      "Apply links to images, email, button, and text in a webpage."
    ],
    activities: [
      "Create a Simple Online Form",
      "Fix and Improve the Form",
      "Create a Linked Web Page",
      "Fix and Enhance Links"
    ],
    evidence: "Form with input types, corrected form tags, linked text/image/button/email, checked destinations.",
    planningFocus: "User input, hyperlink function, accessibility, correctness, safe linking."
  },
  {
    week: "6",
    cluster: "Website development",
    competencies: [
      "Develop a website."
    ],
    activities: [
      "Plan and Build Your Website",
      "Review and Improve Your Website"
    ],
    evidence: "At least two connected pages, navigation, headings, paragraphs, images, lists, links, revised structure.",
    planningFocus: "Project planning, page structure, navigation, testing, revision, and presentation."
  },
  {
    week: "7",
    cluster: "CSS syntax, selectors, colors, backgrounds, fonts, and text",
    competencies: [
      "Discuss syntax, selectors, and types of cascading style sheets.",
      "Apply CSS colors, backgrounds, fonts, and text into a webpage."
    ],
    activities: [
      "Style My Web Page",
      "Fix and Organize CSS",
      "Colorful Web Makeover",
      "Style Doctor Challenge"
    ],
    evidence: "CSS rules, corrected selectors, improved colors, backgrounds, fonts, and readable text design.",
    planningFocus: "CSS syntax, selector choice, readability, design purpose, and user experience."
  },
  {
    week: "8",
    cluster: "CSS borders, spacing, icons, links, lists, tables, animation, and transition",
    competencies: [
      "Apply CSS borders, margins, and paddings.",
      "Apply CSS icons, links, list, and tables.",
      "Apply CSS animation and transition in a webpage."
    ],
    activities: [
      "Box It Up!",
      "Spacing Master Challenge",
      "Link & Icon Adventure",
      "Stylish Lists & Tables",
      "Animate Your Page!",
      "Smooth Transition Challenge"
    ],
    evidence: "Styled boxes, improved spacing, styled links/icons/lists/tables, animation or transition effect.",
    planningFocus: "Visual grouping, spacing decisions, interactive effects, readability, and purposeful design."
  },
  {
    week: "9",
    cluster: "CSS box model, shadow, and transform",
    competencies: [
      "Utilize CSS box model in a webpage.",
      "Utilize CSS box shadow and transform in a webpage."
    ],
    activities: [
      "Box Model Makeover",
      "Perfectly Padded Page",
      "Shadow Play",
      "Transform It"
    ],
    evidence: "Improved margin/border/padding/content spacing, box-shadow effects, transform effects, explanation of visual changes.",
    planningFocus: "Box model reasoning, visual depth, movement, design testing, and explanation."
  },
  {
    week: "10",
    cluster: "Interactive website and performance tasks",
    competencies: [
      "Create an interactive website."
    ],
    activities: [
      "My Interactive World",
      "Interactive Website Makeover",
      "Individual Performance Task: My Dream Interactive Webpage",
      "Group Performance Task: Team Web Wizards"
    ],
    evidence: "Interactive webpage, improved user experience, multi-section website, final HTML/CSS files, presentation.",
    planningFocus: "Integration, performance evidence, collaboration, presentation, and reflection."
  }
];

const handoutMarkdown = `
| No. | Session/Part | Handout Number | Copy | Type | Title | URL | Open Link |
|-----|--------------|----------------|------|------|-------|-----|-----------|
| 1 | | TLE-ICT S2-3 HO6 | Digital | Sample | G9/G10 Topic2-CSS-Unit Diagram | https://docs.google.com/document/d/1POnHJnHnsagM3w2FtKy8gk6gZLHmTCNm/edit | Open |
| 2 | | TLE-ICT S2-3 HO7 | Digital | Fillable Template | Template-Unit Standards and Competencies Diagram | https://docs.google.com/document/d/188lpF9qIzgoYUB6Ooo57SUXE7vXiANRH/edit | Open |
| 3 | | TLE-ICT S2-3 HO8 | Digital | Material | Directory of Prompts per Session | https://docs.google.com/document/d/1NCF0ovL9Du1svVG0tf2GGxVByYuBddM0/edit | Open |
| 4 | | TLE-ICT S2-3 HO9 | Digital | Fillable Template | S2P1 Fillable Template Performance Table | https://docs.google.com/document/d/176knG6KEXAlFWV5ym8l6qn7_WuH0IkRd/edit | Open |
| 5 | | TLE-ICT S2-3 HO10 | Digital | Sample | G9/G10 Topic1-HTML-Performance Task Table | https://docs.google.com/document/d/1yDY1nu0zKNdw1z_mSeEa-rTuwt9OOIyv/edit | Open |
| 6 | | TLE-ICT S2-3 HO11 | Digital | Sample | G9/G10 Topic2-CSS- Performance Task Table | https://docs.google.com/document/d/14L7_X6fz1F9HauLc0fMxBxb4PP-obK3Q/edit | Open |
| 7 | | TLE-ICT S2-3 HO12 | Digital | Fillable Template | S2P2 Template-Expanded EQ Hook Enduring Understanding with Justification | https://docs.google.com/document/d/183vNIdu6JRJ5Or4jLm2TrHKC2Nak8lhb/edit | Open |
| 8 | | TLE-ICT S2-3 HO13 | Digital | Sample | G9/G10 Topic1-HTML Expanded EQ Hook Enduring Understanding with Justification | https://docs.google.com/document/d/1XtCqM2naf0Y3NRJROy74nVXM-abPW3GW/edit | Open |
| 9 | | TLE-ICT S2-3 HO14 | Digital | Sample | G9/G10 Topic2-CSS Expanded EQ Hook Enduring Understanding with Justification | https://docs.google.com/document/d/1eoQeKa05XiTtG6NAjBXXchDI6-78PKUl/edit | Open |
| 10 | | TLE-ICT S2-3 HO15 | Digital | Fillable Template | Template-Unit Curriculum Map | https://docs.google.com/document/d/1pElePqokq0_Z1CXj0jz7xNVPyfi3nw9a/edit | Open |
| 11 | | TLE-ICT S2-3 HO17 | Digital | Sample | G9/G10 Topic2-CSS-Unit Curriculum Map | https://docs.google.com/document/d/1bvlO_T7BVDIfbRhoUYuWvH6Sz9Fap7yD/edit | Open |
| 12 | | TLE-ICT S2-3 HO18 | Digital | Fillable Template | Template-Table of Unit Power and Supporting Competencies | https://docs.google.com/document/d/1LDa9hWgVDBUyyw0oTqrbuSI5s8NhTZge/edit | Open |
| 13 | | TLE-ICT S2-3 HO20 | Digital | Sample | G9/G10 Topic2-CSS-Table of Unit Power and Supporting Competencies | https://docs.google.com/document/d/1oWweS3fhuSzEnNdaKPrvPu9UPPXJTTuv/edit | Open |
| 14 | | TLE-ICT S2-3 HO21 | Digital | Fillable Template | Template-Unpacking Curriculum Standards and Learning Competencies Worksheet | https://docs.google.com/document/d/1huh1irTegQujTfAJzx9MZUHiLUnplxxo/edit | Open |
| 15 | | TLE-ICT S2-3 HO23 | Digital | Sample | G9/G10 Topic2-CSS-Unpacking Table | https://docs.google.com/document/d/15PFY_kDueIVP306M4XvIvSeMWUJKQwjf/edit | Open |
| 16 | | TLE-ICT Add'l S2-3 HO | Digital | Material | Directory of ChatGPT Prompts | https://docs.google.com/document/d/1md-830YUzrb1hbm2PHVeWRlqy7x97VfJ/edit | Open |
| 17 | | TLE-ICT S4 HO26 | Digital | Sample | G9/G10 Topic1-HTML Model Sample Output | https://docs.google.com/document/d/10Nrt78TD6sxUjDwtmcU3CIWOVGPbekAq/edit | Open |
| 18 | | TLE-ICT S4 HO27 | Digital | Sample | G9/G10 Topic2-CSS Model Sample Output | https://docs.google.com/document/d/14NpAPN5LYsPUJwrL0dwZoWB6vpsXgfZp/edit | Open |
| 19 | | TLE-ICT S4 HO28 | Digital | Sample | G9/G10 Topic1-HTML Think-Aloud Script | https://docs.google.com/document/d/1QTf368wSdzRcbwwZzTx0ByBQALRY7HZ6/edit | Open |
| 20 | | TLE-ICT S4 HO29 | Digital | Sample | G9/G10 Topic2-CSS Think-Aloud Script | https://docs.google.com/document/d/1xYbRj3Pe531IDbp3zklnX4-qMGYNLTL2/edit | Open |
| 21 | | TLE-ICT S4 HO30 | Digital | Fillable Template | S4P1 Template-Expanded Fillable Performance Task (More Criteria) | https://docs.google.com/document/d/1GpIMLtNxbmFsk_ic3yHSQScx2YcSQKAe/edit | Open |
| 22 | | TLE-ICT S4 HO31 | Digital | Sample | G9/G10 Topic1-HTML-Magic School Assignment Scaffolder | https://docs.google.com/document/d/1pJ6SZ5DCYvg2a5hgrY8-yMjlHny3aCEp/edit | Open |
| 23 | | TLE-ICT S4 HO32 | Digital | Sample | G9/G10 Topic2-CSS-Magic School Assignment Scaffolder | https://docs.google.com/document/d/140g3NpcfMh9kIMZe_ZvmJpX1WqcAFNxQ/edit | Open |
| 24 | | TLE-ICT S4 HO33 | Digital | Fillable Template | Template-Performance Task Playlist | https://docs.google.com/document/d/1lldz_cN2yC18qQs0NBD8nvNxQA9Fml12/edit | Open |
| 25 | | TLE-ICT S4 HO34 | Digital | Sample | G9/G10 Topic1-HTML Performance Task Playlist | https://docs.google.com/document/d/1HyqacZYu9W1eX0EF3nx74OFAUT8-OAys/edit | Open |
| 26 | | TLE-ICT S4 HO35 | Digital | Sample | G9/G10 Topic2-CSS Performance Task Playlist | https://docs.google.com/document/d/1TlmBRZAnjm-zYjK32rUcj0EF455BlGJ7/edit | Open |
| 27 | 5 | TLE-ICT S5 HO36 | Digital | Fillable Template | S5P1  Template-Student Response Evaluation | https://docs.google.com/document/d/1UL-MWZgub2TtonuIpBS3w_lrap0x3ib5/edit | Open |
| 28 | | TLE-ICT S5 HO37 | Digital | Sample | G9/G10 Topic1-HTML Student Response Evaluation | https://docs.google.com/document/d/1ocFI5AvwnXfn_8M3qpr-wAiRTt2_9plR/edit | Open |
| 29 | | TLE-ICT S5 HO38 | Digital | Sample | G9/G10 Topic2-CSS Student Response Evaluation | https://docs.google.com/document/d/1TgNZFH7PtIJJRyX2IZnu58F7aysNlcMy/edit | Open |
| 30 | | TLE-ICT S5 HO39 | Digital | Fillable Template | S5P2 Template-GRR Scaffold  (I Do) | https://docs.google.com/document/d/176SmDVZLESzd0UVTci1P2_JxvM2nijxj/edit | Open |
| 31 | | TLE-ICT S5 HO41 | Digital | Sample | G9/G10 Topic2-CSS GRR Scaffold (I Do) | https://docs.google.com/document/d/18dCC8H5JhrbLlZMvLIkeJSVA6TPu5Dzs/edit | Open |
| 32 | | TLE-ICT S5 HO42 | Digital | Fillable Template | S5P3 Template-GRR Scaffold (We Do Together) | https://docs.google.com/document/d/150D0lGaG7JfyH6YPinsSDntRxEmAvm8i/edit | Open |
| 33 | | TLE-ICT S5 HO44 | Digital | Sample | G9/G10 Topic2-CSS GRR Scaffold (We Do Together) | https://docs.google.com/document/d/1nLdE2id52zS3i7Q3TIG5BGtpwiK39i6B/edit | Open |
| 34 | | TLE-ICT S5 HO45 | Digital | Fillable Template | S5P4 Template-GRR Scaffold (You Do Together) | https://docs.google.com/document/d/1RuwxQtX7MKp51bFpce7elicFw59EAmgU/edit | Open |
| 35 | | TLE-ICT S5 HO47 | Digital | Sample | G9/G10 Topic2-CSS GRR Scaffold (You Do Together) | https://docs.google.com/document/d/1Yj7teG_EIaVsFBLECWw5jkjMdd62QeXY/edit | Open |
| 36 | | TLE-ICT S5 HO48 | Digital | Fillable Template | S5P5 Template-GRR Scaffold (You Do Alone) | https://docs.google.com/document/d/1nIXRIdRqI7gwhvCH_3xLtUEeQuZ1SpOd/edit | Open |
| 37 | | TLE-ICT S5 HO50 | Digital | Sample | G9/G10 Topic2-CSS GRR Scaffold (You Do Alone) | https://docs.google.com/document/d/1rOLOla2t37GsrtJ_jLvaXPdSx0FJH_KD/edit | Open |
| 38 | | TLE-ICT S6 HO53 | Digital | Fillable Template | S6P1 Template-Multiple Choice Quiz (MCQ) | https://docs.google.com/document/d/1ovv2tXtN2WlWPiLj3613E-68Rd7EQ72f/edit | Open |
| 39 | | TLE-ICT S6 HO54 | Digital | Sample | G9/G10 Topic1-HTML-MCQ Exercise Worksheet | https://docs.google.com/document/d/1dI1YkfCCvbyLG4zWkMBqNWEkgevJqmqu/edit | Open |
| 40 | | TLE-ICT S6 HO55 | Digital | Sample | G9/G10 Topic2-CSS-MCQ Exercise Worksheet | https://docs.google.com/document/d/1AZRWqotaGGnYj3V3mZ5KjTV3FfLTG8dj/edit | Open |
| 41 | | TLE-ICT S6 HO56 | Digital | Fillable Template | S6P2 Template-MCQ Item Review | https://docs.google.com/document/d/1ovv2tXtN2WlWPiLj3613E-68Rd7EQ72f/edit | Open |
| 42 | | TLE-ICT S6 HO57 | Digital | Sample | G9/G10 Topic1-HTML-MCQ Item Review | https://docs.google.com/document/d/13c1JL29MeoR9KAWy571sOL7waN_-HcCI/edit | Open |
| 43 | | TLE-ICT S6 HO58 | Digital | Sample | G9/G10 Topic2-CSS-MCQ Item Review | https://docs.google.com/document/d/15Qgqscz-sMHi1O5ap7LL7FMB4rG6Gn91/edit | Open |
| 44 | | TLE-ICT S6 HO59 | Digital | Fillable Template | S6P3 Template-Constructed Response: Making Comparisons | https://docs.google.com/document/d/1-ih5-BglcSbvcQIele_pCV9HioIys-FO/edit | Open |
| 45 | | TLE-ICT S6 HO60 | Digital | Sample | G9/G10 Topic1-HTML-Constructed Response: Making Comparisons | https://docs.google.com/document/d/1KiqXUPHmva9MzBwJKG0CT8OhAtWkh04z/edit | Open |
| 46 | | TLE-ICT S6 HO61 | Digital | Sample | G9/G10 Topic2-CSS-Constructed Response: Making Comparisons | https://docs.google.com/document/d/1rwhoUwICva_HEI1hGRaCF-PXyjOYMkYs/edit | Open |
| 47 | | TLE-ICT S6 HO62 | Digital | Fillable Template | S6P4 Template-Constructed Response: Agree/Disagree | https://docs.google.com/document/d/1d3ujPpUypiON39Wd9iLEprXfmPYB3mPo/edit | Open |
| 48 | | TLE-ICT S6 HO63 | Digital | Sample | G9/G10 Topic1-HTML-Constructed Response: Agree/Disagree | https://docs.google.com/document/d/1vErmUD8cfh4-lP_74PL9xjTZaxp8AoEZ/edit | Open |
| 49 | | TLE-ICT S6 HO64 | Digital | Sample | G9/G10 Topic2-CSS-Constructed Response: Agree/Disagree | https://docs.google.com/document/d/1kb3sntcfuFZzyAZc0kgJRtg1k2YI8Mhf/edit | Open |
| 50 | | TLE-ICT S6 HO65 | Digital | Fillable Template | S6P5 Template-Constructed Response: Error Analysis | https://docs.google.com/document/d/1JG6mRCXL0BlVHPaADxkm1fh8ninSM-lI/edit | Open |
| 51 | | TLE-ICT S6 HO66 | Digital | Sample | G9/G10 Topic1-HTML-Constructed Response: Error Analysis | https://docs.google.com/document/d/1izgojuGc7yaGebJy2kypHl9bFRK_V9gV/edit | Open |
| 52 | | TLE-ICT S6 HO67 | Digital | Sample | G9/G10 Topic2-CSS-Constructed Response: Error Analysis | https://docs.google.com/document/d/11QdkLGcgoGzkbwtrDmW4h2feSlSxEhQs/edit | Open |
| 53 | 7 | TLE-ICT S7 HO68 | Digital | Fillable Template | S7P1 Template-CER Sentence Choice Strategy | https://docs.google.com/document/d/16K9ZYzVaJXKvEHENod0oSnfArukvPZoY/edit | Open |
| 54 | | TLE-ICT S7 HO70 | Digital | Sample | G9/G10 Topic2-CSS-Sentence Choice CER Strategy | https://docs.google.com/document/d/1fv6DEJVr80KEo9BW_DndEzk-3R9ZvjS2/edit | Open |
| 55 | | TLE-ICT S7 HO71 | Digital | Fillable Template | S7P2 Template-Autogenerated Text, Analysis Question, CER Think-Aloud | https://docs.google.com/document/d/190W7mrQYXIKef8WQGIsI25tUJj8NfpnC/edit | Open |
| 56 | | TLE-ICT S7 HO73 | Digital | Sample | G9/G10 Topic2-CSS-Autogenerated Text, Analysis Question, CER Think-Aloud | https://docs.google.com/document/d/1uu3x0DpWIUDHt06FDyaSDQNN16zJ_OxE/edit | Open |
| 57 | | TLE-ICT S7 HO74 | Digital | Fillable Template | S7P3 Template-General CER Think-Aloud | https://docs.google.com/document/d/1AqS_47H1PPBL5Pik6tpO7QKuQfoB-b7i/edit | Open |
| 58 | | TLE-ICT S7 HO76 | Digital | Sample | G9/G10 Topic2-CSS-General CER Think Aloud | https://docs.google.com/document/d/1JDtQzHVlVOB6zLn2lXL7L3bC60-RMajQ/edit | Open |
| 59 | | TLE-ICT S7 HO79 | Digital | Sample | G9/G10 Topic2-CSS-AI Resistant Assessment (using Magic School) | https://docs.google.com/document/d/1H27E8lfSnveBqvvXf0DUqnRL9rhB9cis/edit | Open |
| 60 | | TLE-ICT S7 HO81 | Digital | Sample | G9/G10 Topic2-CSS-Sample AI-Assisted Feedback on Student’s Written Work | https://docs.google.com/document/d/1AdQhmUYTH0LGvrddnxWyCk2t05LCyr8P/edit | Open |
| 61 | 8 | TLE-ICT S8 HO82 | Digital | Fillable Template | Template-Learning Plan | https://docs.google.com/document/d/1gFgI5OHg-gpd0ki-U21yvUPjqdAkpCHf/edit | Open |
| 62 | | TLE-ICT S8 HO83 | Digital | Sample | G9/G10 Topic1-HTML-Map of Conceptual Change (MCC) | https://docs.google.com/document/d/1l-76XWRvDa90nTIWLXLnCW0AsBxS4Fkd/edit | Open |
| 63 | | TLE-ICT S8 HO84 | Digital | Sample | G9/G10 Topic2-CSS- Map of Conceptual Change (MCC) | https://docs.google.com/document/d/1GyjSV1JYN57ey6a8UR6KmeWS031l6gsq/edit | Open |
| 64 | | TLE-ICT S8 HO85 | Digital | Fillable Template | S8P1 Template-Values Integration | https://docs.google.com/document/d/1bF4kocS9jcQGejbumufyIn0gpT_JYP-A/edit | Open |
| 65 | | TLE-ICT S8 HO86 | Digital | Sample | G9/G10 Topic1-HTML- Authentic Values Integration | https://docs.google.com/document/d/1xLC0cLuCdXNXW27qQf85S2lDa1E8xFcu/edit | Open |
| 66 | | TLE-ICT S8 HO87 | Digital | Sample | G9/G10 Topic2-CSS- Authentic Values Integration | https://docs.google.com/document/d/1qMMwR8U--1Ekt8dHaTS7EDtPP52o7dAu/edit | Open |
| 67 | | TLE-ICT S8 HO88 | Digital | Sample | G9/G10 Topic1-HTML- Values Integration Song | https://docs.google.com/document/d/1ZFu0lhmytXctNy6KhWUznf1pW56ii5HC/edit | Open |
| 68 | | TLE-ICT S8 HO89 | Digital | Sample | G9/G10 Topic2-CSS- Values Integration Song | https://docs.google.com/document/d/1CSudXjKnZ7fUMD2RYcwpb0OW4_sANfRi/edit | Open |
`;

const handouts = handoutMarkdown.trim().split(/\r?\n/)
  .filter((line) => /^\|\s*\d+/.test(line))
  .map((line) => {
    const [no, sessionPart, handoutNumber, copy, type, title, href] = line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());

    return {
      no: Number(no),
      sessionPart,
      handoutNumber,
      copy,
      type,
      title,
      href
    };
  });

const handoutByNo = new Map(handouts.map((handout) => [handout.no, handout]));

function getHandout(no) {
  return handoutByNo.get(no);
}

const workflowSpecs = [
  {
    title: "Unit Standards and Competencies Diagram",
    fillable: 2,
    samples: [1],
    materials: [],
    activity: "Study the unit diagram, then complete the standards and competencies diagram for the selected TLE-ICT topic."
  },
  {
    title: "Performance Table",
    fillable: 4,
    samples: [5, 6],
    materials: [],
    activity: "Compare the HTML and CSS performance task tables, then define the task evidence and criteria for the selected competency."
  },
  {
    title: "Expanded EQ Hook and Enduring Understanding",
    fillable: 7,
    samples: [8, 9],
    materials: [],
    activity: "Use the sample expanded EQ, hook, and enduring understanding to write a transferable planning anchor."
  },
  {
    title: "Unit Curriculum Map",
    fillable: 10,
    samples: [11],
    materials: [],
    activity: "Study the CSS unit curriculum map, then map the unit sequence, evidence, and learning flow."
  },
  {
    title: "Unit Power and Supporting Competencies",
    fillable: 12,
    samples: [13],
    materials: [],
    activity: "Identify the power competency and supporting competencies using the sample table as the model."
  },
  {
    title: "Unpacking Curriculum Standards and Learning Competencies",
    fillable: 14,
    samples: [15],
    materials: [],
    activity: "Unpack standards and competencies into the knowledge, skills, evidence, and learning focus needed for teaching."
  },
  {
    title: "Expanded Performance Task",
    fillable: 21,
    samples: [17, 18],
    materials: [],
    activity: "Use the HTML and CSS model outputs to complete the expanded performance task template with clear criteria."
  },
  {
    title: "Magic School Assignment Scaffolder",
    fillable: null,
    samples: [22, 23],
    materials: [],
    activity: "Use the HTML and CSS scaffolder samples as references for structuring AI-supported assignment scaffolding."
  },
  {
    title: "Performance Task Playlist",
    fillable: 24,
    samples: [25, 26],
    materials: [],
    activity: "Build a playlist of performance task supports after studying the HTML and CSS samples."
  },
  {
    title: "Student Response Evaluation",
    fillable: 27,
    samples: [28, 29],
    materials: [],
    activity: "Review sample student response evaluations, then complete the evaluation template for learner evidence."
  },
  {
    title: "GRR Scaffold: I Do",
    fillable: 30,
    samples: [31],
    materials: [],
    activity: "Plan the teacher modeling phase with a clear demonstration, think-aloud, and visible evidence."
  },
  {
    title: "GRR Scaffold: We Do Together",
    fillable: 32,
    samples: [33],
    materials: [],
    activity: "Plan guided whole-class practice that moves learners from model to shared action."
  },
  {
    title: "GRR Scaffold: You Do Together",
    fillable: 34,
    samples: [35],
    materials: [],
    activity: "Plan pair or group practice where learners collaborate using a checklist or shared evidence."
  },
  {
    title: "GRR Scaffold: You Do Alone",
    fillable: 36,
    samples: [37],
    materials: [],
    activity: "Plan independent learner performance and the evidence each learner must produce."
  },
  {
    title: "Multiple Choice Quiz",
    fillable: 38,
    samples: [39, 40],
    materials: [],
    activity: "Use the HTML and CSS MCQ worksheets to create or adapt a multiple-choice quiz."
  },
  {
    title: "MCQ Item Review",
    fillable: 41,
    samples: [42, 43],
    materials: [],
    activity: "Review MCQ items for alignment, clarity, answer quality, and distractor usefulness."
  },
  {
    title: "Constructed Response: Making Comparisons",
    fillable: 44,
    samples: [45, 46],
    materials: [],
    activity: "Design a constructed-response task that asks learners to compare and justify ICT choices."
  },
  {
    title: "Constructed Response: Agree/Disagree",
    fillable: 47,
    samples: [48, 49],
    materials: [],
    activity: "Design an agree/disagree constructed response with evidence, explanation, and reasoning."
  },
  {
    title: "Constructed Response: Error Analysis",
    fillable: 50,
    samples: [51, 52],
    materials: [],
    activity: "Design an error-analysis task where learners diagnose and correct ICT mistakes."
  },
  {
    title: "CER Sentence Choice Strategy",
    fillable: 53,
    samples: [54],
    materials: [],
    activity: "Use the CER sentence choice sample to support claim, evidence, and reasoning construction."
  },
  {
    title: "Autogenerated Text, Analysis Question, and CER Think-Aloud",
    fillable: 55,
    samples: [56],
    materials: [],
    activity: "Plan a CER think-aloud around autogenerated text and an analysis question."
  },
  {
    title: "General CER Think-Aloud",
    fillable: 57,
    samples: [58],
    materials: [],
    activity: "Use the general CER sample to model reasoning out loud before learners write independently."
  },
  {
    title: "Learning Plan",
    fillable: 61,
    samples: [62, 63],
    materials: [],
    activity: "Use the MCC samples as references while completing the final learning plan template."
  },
  {
    title: "Values Integration",
    fillable: 64,
    samples: [65, 66, 67, 68],
    materials: [],
    activity: "Plan values integration using authentic values samples and song-based examples."
  }
];

const workflowLessons = {
  "Unit Standards and Competencies Diagram": {
    importance: "Before we write activities, before we plan assessments, before we touch a computer, we need to understand the standard. The standard gives us the broad learning destination. It tells us the big picture. But the competency gives us the specific action our learners must perform—the precise behavior or product that proves learning. Many teachers skip this step and jump straight to activities because activities feel more practical. But when you skip this step, your beautiful activities may not actually prove the competency. Your lesson becomes disconnected from the Budget of Work.",
    how: [
      "Read the content standard and performance standard together. These give context.",
      "Copy the exact learning competency from the Budget of Work. Don't paraphrase it.",
      "Underline the action verb. This verb is the power of the competency.",
      "Ask yourself: What must learners produce, explain, demonstrate, or improve? Be specific.",
      "Decide: Is this competency the right size for one lesson, or is it too big?"
    ],
    tips: [
      "Treat the diagram as a planning map, not just a pretty decoration.",
      "Use short phrases so the relationship between parts stays clear.",
      "If the competency feels too broad for one lesson, note the smaller lesson-sized focus beside it."
    ],
    pitfall: "Do not jump straight to activities before checking what the standard actually requires. This is the biggest mistake beginners make.",
    teacherCheck: "Can another teacher look at my diagram and immediately understand what learners are expected to learn and show? If the answer is yes, you're ready to move forward."
  },
  "Performance Table": {
    importance: "A performance table keeps you from planning activities that are fun but impossible to assess. It gives you clarity on what success looks like before learners even begin. It turns the abstract competency into concrete evidence. It answers the question every teacher asks: 'What will learners do, and how will I know it's good enough?' Here's the philosophy: If you cannot see it or check it in a learner's work, it's not a criterion. Criteria must be visible, checkable, and aligned to the competency.",
    how: [
      "First, study the HTML and CSS samples. Notice how task, criteria, and evidence are connected. They're not random.",
      "Second, name the learner output before writing criteria. What will learners submit? A completed webpage? A screenshot? A written explanation? Be specific.",
      "Third, make each criterion visible and checkable. 'Shows understanding of structure' is too vague. 'Uses semantic HTML tags and labels them correctly' is visible and checkable.",
      "Fourth, align the strongest criteria to the competency verb. If the verb is 'apply,' your criteria should ask learners to apply the skill, not just name it."
    ],
    tips: [
      "Use criteria that learners can understand before they start the task.",
      "Include correctness, completeness, readability, and responsible ICT practice when relevant.",
      "Keep the table focused on the task itself, not on unrelated classroom behaviors like participation or cooperation."
    ],
    pitfall: "Avoid vague criteria like 'creative' or 'good' unless you explain exactly what those words mean in the output. Vague criteria lead to unfair grading.",
    teacherCheck: "If I remove the competency from the page, would this performance table still clearly prove what learners were supposed to learn? If yes, it's strong enough."
  },
  "Expanded EQ Hook and Enduring Understanding": {
    importance: "Without this step, your lesson becomes purely procedural. Learn the steps. Do the activity. Finish the output. Move on. But with this step, the lesson becomes meaningful. Learners understand the purpose behind the steps. This step gives the lesson a thinking center. It answers the question: Why does this matter? Why should learners care? The hook catches attention. The essential question guides inquiry. The enduring understanding names the big idea learners should remember after the activity is long gone. Together, they transform a technical ICT lesson from 'follow the steps' into 'understand the purpose.'",
    how: [
      "First, study both HTML and CSS samples. See how the hook, EQ, and understanding support one topic.",
      "Second, write the enduring understanding as a statement about why the skill matters beyond one activity.",
      "Third, write the essential question as an open question. Learners should be able to discuss it at the start, during, and after the lesson. It invites reasoning, not just recall.",
      "Fourth, design a short hook that lets learners notice a real problem connected to the competency. It makes them curious."
    ],
    tips: [
      "Use 'How,' 'Why,' or 'In what way' for the essential question.",
      "Keep the hook short enough that it launches the lesson instead of taking over the lesson.",
      "Connect the hook to the exact learner output whenever possible."
    ],
    pitfall: "Do not write an essential question that only asks for a definition, such as 'What is CSS?' That's not an essential question; that's a recall question. True essential questions invite thinking and discussion.",
    teacherCheck: "Will this hook and question make learners think about purpose, quality, or responsible ICT use? If yes, you've done it right."
  },
  "Unit Curriculum Map": {
    importance: "A curriculum map is the skeleton of your unit. It shows the sequence. It shows how Lesson 1 prepares learners for Lesson 2, which prepares them for Lesson 3. Without it, you're teaching lessons; with it, you're building toward a unit performance. The principle is simple: Prerequisite learning comes before independent performance tasks. Knowledge comes before application.",
    how: [
      "First, use the sample curriculum map to see how topics, competencies, evidence, and assessment line up.",
      "Second, place prerequisite learning before tasks that require independent performance.",
      "Third, sequence activities from simple understanding to guided practice to transfer.",
      "Fourth, check that every major activity prepares learners for the unit evidence."
    ],
    tips: [
      "Map only what teachers can realistically teach in the available time.",
      "Group related skills instead of treating every small item as a separate lesson.",
      "Leave room for remediation after difficult technical skills."
    ],
    pitfall: "Do not map lessons only by topic order if the performance task requires a different learning sequence. Let the performance task drive the sequence, not the textbook or BOW order.",
    teacherCheck: "Does the map show a clear path from first exposure to final learner performance? If yes, you're ready to teach."
  },
  "Unit Power and Supporting Competencies": {
    importance: "If you treat all competencies as equal, your assessment becomes unfocused. You're measuring everything at once, which means you're measuring nothing well. But if you identify the power competency, you know exactly what to focus on. Think of it like this: In a recipe, some ingredients are the main ingredient. Others are supporting ingredients. You need both, but they play different roles.",
    how: [
      "First, read all related competencies in the unit before choosing the power competency.",
      "Second, look for the competency with the strongest final performance or product.",
      "Third, list supporting competencies that give learners the knowledge, syntax, or tool skills they need.",
      "Fourth, use supporting competencies during Acquisition and guided practice. Use the power competency during Transfer and assessment."
    ],
    tips: [
      "A power competency usually has a visible output or independent performance.",
      "Supporting competencies are still important; they just serve the larger target.",
      "If two competencies look equally strong, choose the one closest to the final evidence."
    ],
    pitfall: "Do not assess only the supporting knowledge when the power competency asks learners to create or apply. The assessment must match the power competency.",
    teacherCheck: "Can I explain why this competency deserves to drive the assessment? If I can explain it clearly, it's the right choice."
  },
  "Unpacking Curriculum Standards and Learning Competencies": {
    importance: "Curriculum language is often abstract. 'Apply CSS colors, backgrounds, fonts, and text' is broad. Unpacking asks: What does 'apply' mean? What do learners do first? What might they misunderstand? What's the final evidence? Unpacking reveals the action verb, content focus, prerequisites, thinking demand, and expected output. It is the bridge between curriculum language and classroom instruction.",
    how: [
      "First, copy the competency exactly before rewriting it in teacher notes.",
      "Second, identify the action verb, content focus, conditions, and expected evidence.",
      "Third, separate acquisition, meaning-making, and transfer demands.",
      "Fourth, list possible misconceptions or missing prerequisite skills before planning activities."
    ],
    tips: [
      "Use the sample unpacking table as a thinking model, not as text to copy.",
      "Ask: What must learners do independently by the end?",
      "Make sure every later activity answers something from the unpacking."
    ],
    pitfall: "Do not stop at vocabulary. Unpacking should end with clear evidence of learning. If all you have is a vocabulary list, you haven't unpacked deeply enough.",
    teacherCheck: "After unpacking, do I know what to teach first, what to discuss, and what learners must produce? If yes, you're ready to plan the lesson flow."
  },
  "Expanded Performance Task": {
    importance: "A well-designed performance task makes the learning target real. It's not abstract anymore. The learner knows: I'm building a website for a real audience. I'm writing code that will actually work. I'm creating something that matters. It has a real or realistic purpose, an audience or user beyond just the teacher, requires the competency to be applied (not just demonstrated), and is something learners could encounter outside the classroom.",
    how: [
      "First, study the model outputs first so the expected performance is concrete.",
      "Second, write the learner role, task, output, and audience in clear classroom language.",
      "Third, add criteria that match the required technical skills and user needs.",
      "Fourth, include process evidence such as drafts, screenshots, testing notes, or explanations."
    ],
    tips: [
      "Keep the task challenging but possible within available time and devices.",
      "Use the model output to clarify expectations before learners begin.",
      "Add criteria for readability, functionality, and responsible digital choices."
    ],
    pitfall: "Avoid making the task so broad that learners cannot finish or teachers cannot assess it consistently. If the task is too big, make it smaller.",
    teacherCheck: "Can learners tell exactly what to create, for whom, and how it will be judged? If they can answer all three questions, the task is clear."
  },
  "Magic School Assignment Scaffolder": {
    importance: "AI tools can generate suggestions, scaffold activities, and create drafts. But the teacher's job is to ensure the AI output stays aligned to the competency. The scaffold should support thinking, not replace it. AI supports planning; it should not replace teacher judgment.",
    how: [
      "First, study both HTML and CSS scaffolder samples to see how the task is broken down.",
      "Second, write the learning target before asking an AI tool to generate support.",
      "Third, add checkpoints where learners explain decisions, test outputs, or revise work.",
      "Fourth, use the scaffold to support learners without removing their responsibility."
    ],
    tips: [
      "Ask for teacher prompts, learner actions, and evidence at each stage.",
      "Keep AI-generated suggestions aligned to the competency and classroom context.",
      "Require learners to show process evidence so the teacher can see their thinking."
    ],
    pitfall: "Do not let the tool produce a task that is impressive but no longer aligned to the competency. If the scaffolder output doesn't serve the competency, don't use it.",
    teacherCheck: "Does the scaffold help learners think and practice, or does it simply give them an answer? If it helps them think, keep it. If it just gives answers, revise it."
  },
  "Performance Task Playlist": {
    importance: "When learners have a clear sequence of supports—first the overview, then the model, then practice, then checking—they can work more independently. They know what to do next without waiting for the teacher every five minutes. A playlist gives learners a sequence of models, guides, checks, and practice resources. It helps learners work more independently because they know what support to use at each stage.",
    how: [
      "First, review the HTML and CSS playlist samples to see how supports are sequenced.",
      "Second, list the resources learners need before, during, and after the performance task.",
      "Third, arrange supports from orientation to practice to final checking.",
      "Fourth, include at least one self-check or reflection before final submission."
    ],
    tips: [
      "Use short playlist titles so learners can scan quickly.",
      "Mix teacher support, peer support, and independent checking.",
      "Make sure every playlist item helps learners complete the same final task."
    ],
    pitfall: "Do not overload the playlist with resources learners do not actually need. Too many options is confusing.",
    teacherCheck: "Will this playlist help a learner know what to do next without waiting for the teacher each time? If yes, you've created good support."
  },
  "Student Response Evaluation": {
    importance: "Many teachers grade by feel. 'This seems good.' 'This looks weak.' But that's not fair to learners. Fair evaluation is evidence-based. You compare the work to the criteria. You identify what the learner understands and what they don't. The process is simple. Compare the learner response to the criteria one point at a time. Quote or point to evidence in the learner output. Identify what worked. Identify what didn't. Write feedback that names the next concrete action.",
    how: [
      "First, study the sample evaluations and identify what evidence the teacher used.",
      "Second, compare the learner response to the criteria one point at a time.",
      "Third, write feedback that names what worked and what to improve next.",
      "Fourth, use the evaluation to decide remediation, enrichment, or reteaching."
    ],
    tips: [
      "Quote or point to visible evidence in the learner output.",
      "Keep feedback specific enough that learners can act on it.",
      "Separate technical errors from misunderstanding of the task."
    ],
    pitfall: "Avoid giving only scores without explaining what the learner should keep, fix, or extend. A score alone is useless for learning.",
    teacherCheck: "Does my evaluation tell the learner the next concrete action? If they read it, would they know what to do differently?"
  },
  "GRR Scaffold: I Do": {
    importance: "In Computer Programming, learners see the final output and think 'I could never make that.' But when they watch the teacher think aloud while making it, they see the process. They see the decision-making. They see that it's not magic; it's a series of thoughtful choices. In the I Do phase, learners watch the teacher demonstrate the skill while explaining decisions aloud. The teacher is not just showing steps; the teacher is revealing how to think through the task. You don't just do the task silently. You narrate your thinking.",
    how: [
      "First, use the sample I Do scaffold to plan what the teacher will model.",
      "Second, name the exact skill or decision learners should watch for.",
      "Third, write a short think-aloud that explains why each step is done.",
      "Fourth, show one check or correction so learners see how experts monitor work."
    ],
    tips: [
      "Keep the model focused and short. Don't model too many things at once.",
      "Think aloud about decisions, not just procedures.",
      "Point to the success criteria while modeling."
    ],
    pitfall: "Do not model too many skills at once; learners may copy steps without understanding the target.",
    teacherCheck: "What should learners notice, say, or remember after watching my model? If you can answer that, your model is focused."
  },
  "GRR Scaffold: We Do Together": {
    importance: "Jumping straight from I Do to independent work is too big a leap. We Do is the bridge. It gives learners a chance to try with safety. If they make a mistake, the teacher catches it and corrects it immediately, while the whole class learns. In the We Do phase, the teacher and learners solve part of the task together. This is where the teacher checks understanding before learners move to pair or independent work. In I Do, the teacher does it. In We Do, the teacher and learners do it together. Learners make decisions. Learners contribute. Learners answer questions. The teacher guides but doesn't do all the thinking.",
    how: [
      "First, use the sample We Do scaffold to plan a shared practice task.",
      "Second, ask learners to contribute decisions, corrections, or explanations during the task.",
      "Third, pause at important points and ask why a choice is correct or useful.",
      "Fourth, use quick checks before moving to pair or group work."
    ],
    tips: [
      "Choose a task similar to the model but not identical.",
      "Let learners do some of the thinking before confirming the answer.",
      "Use board, projector, or shared screen evidence when possible."
    ],
    pitfall: "Avoid turning We Do into a second I Do where the teacher still does all the thinking. That defeats the purpose.",
    teacherCheck: "Did learners participate in the decisions, or did they only watch me continue the model? If learners participated, it was a successful We Do."
  },
  "GRR Scaffold: You Do Together": {
    importance: "When learners work in pairs, they're still supported—but the support comes from each other, not only the teacher. This is closer to independence. And while they're working together, the teacher can observe, identify problems, and plan what to do next. When two learners work together, they talk through problems. They explain their thinking to each other. They catch each other's mistakes. This peer teaching is powerful. Each learner is learning from the other while teaching the other. It builds confidence before independent work and gives teachers time to observe common problems.",
    how: [
      "First, use the sample scaffold to design a pair or group task with a clear output.",
      "Second, give learners a checklist or guide question so collaboration stays focused.",
      "Third, require each pair or group to explain one decision or correction.",
      "Fourth, observe patterns in errors and use them for quick feedback."
    ],
    tips: [
      "Assign roles when groups tend to let one learner do all the work. For example, one person types, one person checks the criteria.",
      "Use small tasks so collaboration stays active.",
      "Ask groups to compare their work with the sample or criteria."
    ],
    pitfall: "Do not assume group work means all learners understand; require individual accountability inside the group task.",
    teacherCheck: "What evidence shows that each learner contributed thinking, not just presence? Require learners to explain their work."
  },
  "GRR Scaffold: You Do Alone": {
    importance: "Everything before this was support. Support is good. But eventually, learners must show what they can do on their own. This is where you find out if the learning is real. After modeling and guided practice, learners must show what they can do on their own. This phase helps the teacher judge actual mastery instead of group dependence. The learner completes the task without step-by-step guidance. The learner can explain their choices. The learner's output matches the success criteria. Most importantly, if you looked at this same learner's work six months from now, they could probably still do it. The learning stuck.",
    how: [
      "First, use the sample scaffold to define the independent output and evidence.",
      "Second, give learners the criteria before they work independently.",
      "Third, limit teacher help to prompts that guide thinking rather than giving answers.",
      "Fourth, collect output plus process evidence such as screenshots, notes, or explanations."
    ],
    tips: [
      "Keep the independent task aligned to what was modeled and practiced.",
      "Include a self-check before submission.",
      "Use learner explanations to confirm understanding behind the output."
    ],
    pitfall: "Do not make the independent task much harder than the guided practice unless enrichment is the goal.",
    teacherCheck: "Can this output show what the learner can do without peer or teacher assistance? If yes, it's valid evidence."
  },
  "Multiple Choice Quiz": {
    importance: "MCQs are not just for testing. They're for diagnosing. A well-written MCQ can reveal exactly what a learner understands and what they misunderstand. The wrong answers learners choose tell you a story. Good MCQs can test understanding of syntax, purpose, and correct use before performance tasks. A good MCQ is not just a memory question; it can reveal whether learners understand terms, syntax, purpose, and common mistakes. It is useful before or after performance work when designed carefully. Each item asks about one clear idea or skill, not multiple things at once. The correct answer is defensible—a teacher can explain why it's correct. The wrong answers are plausible—they're mistakes learners might actually make, not silly choices. The items match the competency, not just trivia.",
    how: [
      "First, study the HTML and CSS worksheet samples to see item structure and difficulty.",
      "Second, write each item around one clear idea or skill.",
      "Third, make the correct answer defensible and the distractors plausible.",
      "Fourth, match items to the competency, not just to trivia."
    ],
    tips: [
      "Use common learner errors as distractors.",
      "Avoid clue words that make the answer too obvious.",
      "Mix recall, interpretation, and application items."
    ],
    pitfall: "Do not use MCQs as the only assessment when the competency requires creating or applying. MCQs test knowledge; they don't test the full competency.",
    teacherCheck: "Does each item reveal something useful about what learners understand or misunderstand? If yes, it's a good item."
  },
  "MCQ Item Review": {
    importance: "Even experienced teachers can write a confusing MCQ without realizing it. Maybe the wording is ambiguous. Maybe the correct answer is too obvious because of a clue word. Maybe two answers could be correct depending on how you read it. Item review catches these problems before learners take the quiz. Reviewing MCQ items improves fairness and quality. It helps teachers remove confusing wording, weak distractors, and items that don't match the learning target. Item review checks whether the question is clear, aligned, fair, and useful.",
    how: [
      "First, compare each item against the competency and lesson focus.",
      "Second, check that the stem asks a complete and clear question.",
      "Third, review whether each option is parallel and plausible.",
      "Fourth, revise items that test reading tricks instead of ICT understanding."
    ],
    tips: [
      "Ask what misconception each wrong option represents.",
      "Keep technical terms accurate and consistent across all items.",
      "Use item review before giving the quiz, not only after."
    ],
    pitfall: "Avoid keeping an item just because it looks difficult. Difficulty should come from thinking, not confusion.",
    teacherCheck: "Would a learner who understands the lesson have a fair chance of choosing the correct answer? If a confused learner would also get it right by guessing, revise the item."
  },
  "Constructed Response: Making Comparisons": {
    importance: "When you ask 'Compare these two HTML documents,' you're asking for reasoning. The learner must say why one is better, which requires understanding. You can't guess your way through a comparison question. Comparison tasks help learners explain differences, not only name facts. In ICT, comparing outputs or code choices can reveal whether learners understand quality, function, and purpose. The learner states a claim about which is better. The learner cites evidence from the items being compared. The learner explains why the evidence matters. This is reasoning.",
    how: [
      "First, use the sample responses to see how comparison requires evidence.",
      "Second, choose two outputs, options, or approaches that are meaningfully different.",
      "Third, ask learners to state a claim, cite evidence, and explain the comparison.",
      "Fourth, provide criteria for a complete comparison response."
    ],
    tips: [
      "Use side-by-side examples when possible so learners can see the comparison clearly.",
      "Require learners to explain which option is better for a specific purpose.",
      "Accept different answers if the evidence and reasoning are strong."
    ],
    pitfall: "Do not ask learners to compare if the two items have no meaningful difference related to the competency.",
    teacherCheck: "Does the prompt require learners to justify their comparison with evidence? If yes, it's a strong question."
  },
  "Constructed Response: Agree/Disagree": {
    importance: "When learners disagree with a statement, they must defend their disagreement with reasoning. They can't just say 'I disagree.' They must explain why they disagree. That's higher-order thinking. Agree or disagree prompts help learners practice evidence-based reasoning about ICT decisions. The important part is not the position alone, but the explanation that supports it. You make a statement. The learner chooses agree or disagree. The learner explains why. That's it. Simple but powerful.",
    how: [
      "First, study the samples to see how a position is supported by explanation.",
      "Second, write a statement that can be reasonably agreed or disagreed with.",
      "Third, ask learners to choose a position and support it with evidence.",
      "Fourth, require an explanation that connects the evidence to the ICT concept."
    ],
    tips: [
      "Use statements that invite reasoning, not obvious true or false answers.",
      "Let learners disagree if their reasoning is valid. You're grading the reasoning, not the position.",
      "Add sentence starters for learners who struggle with written explanation. 'I agree because...' or 'I disagree because...'"
    ],
    pitfall: "Avoid grading based on whether learners agree with the teacher. Grade the evidence and reasoning.",
    teacherCheck: "Can learners support either position using lesson evidence or criteria? If yes, it's a fair question."
  },
  "Constructed Response: Error Analysis": {
    importance: "Professional programmers spend half their time debugging code—finding and fixing errors. So why do we penalize learners for making mistakes? Error analysis teaches the real skill: finding the problem and fixing it. This is especially important in programming and web design because mistakes are part of the work process. Learners identify the error. Learners explain why it's a problem. Learners propose a correction. That's error analysis. Error analysis asks learners to find a problem, explain why it is wrong, and correct it.",
    how: [
      "First, use the samples to see how errors are presented and explained.",
      "Second, choose an error that connects directly to the competency.",
      "Third, ask learners to identify the error, explain why it is a problem, and propose a correction.",
      "Fourth, include a follow-up question about how to prevent the same error."
    ],
    tips: [
      "Use realistic learner mistakes from code, layout, links, or formatting.",
      "Keep the error focused so learners can analyze deeply.",
      "Let learners test or preview the corrected version when possible."
    ],
    pitfall: "Do not only ask learners to fix the error. Require them to explain why the fix works. The explanation is the evidence of learning.",
    teacherCheck: "Does the task reveal both technical accuracy and learner reasoning? If yes, it's powerful."
  },
  "CER Sentence Choice Strategy": {
    importance: "Learners understand the concept. But explaining it in writing is hard. That's where CER comes in. CER stands for Claim, Evidence, Reasoning. Many learners can do the task but can't explain why they did it that way. CER gives them a structure. It makes reasoning explicit. It's like scaffolding for writing. Sentence choices help learners see which statements are strong, weak, relevant, or unsupported. It gives structure to learners who need help explaining their thinking. Claim: The statement of what you believe. Evidence: The facts or examples that support your claim. Reasoning: The explanation of why the evidence supports the claim.",
    how: [
      "First, study the CER sample and identify which sentences function as claim, evidence, and reasoning.",
      "Second, give learners sentence choices that vary in strength and relevance.",
      "Third, ask learners to select, arrange, and justify the best CER sequence.",
      "Fourth, discuss why some sentences are weaker even if they sound related."
    ],
    tips: [
      "Use ICT examples from learner outputs, screenshots, or code snippets.",
      "Make evidence specific, not just opinion.",
      "Have learners revise weak reasoning into stronger reasoning."
    ],
    pitfall: "Do not let learners treat CER as a formula without checking whether the evidence actually supports the claim. The connection between evidence and reasoning must be logical.",
    teacherCheck: "Can learners explain why their chosen evidence proves the claim? If yes, their CER is strong."
  },
  "Autogenerated Text, Analysis Question, and CER Think-Aloud": {
    importance: "AI tools generate text. Learners read it and think it's perfect. But is it? In a world with AI, the ability to question and verify is more important than the ability to memorize. Learners need to read AI-generated text critically. This is a survival skill. Learners should not accept AI or autogenerated writing without checking evidence and reasoning. The teacher models how to question the text, select evidence, and build a stronger CER response. The teacher reads AI-generated text aloud. The teacher asks questions: Is this accurate? Does the evidence support the claim? What's missing? Where could there be bias? The teacher shows the thinking process.",
    how: [
      "First, use the sample to see how an analysis question guides the think-aloud.",
      "Second, choose autogenerated text that connects to the lesson competency or output.",
      "Third, model how to check claims, locate evidence, and question weak reasoning.",
      "Fourth, ask learners to build a CER response after hearing the think-aloud."
    ],
    tips: [
      "Use generated text as material for thinking, not as final truth.",
      "Point out uncertainty, missing evidence, or vague wording.",
      "Connect the analysis to responsible AI and ICT practice."
    ],
    pitfall: "Do not present AI-generated text as automatically correct or automatically wrong. Teach learners to evaluate it.",
    teacherCheck: "Does my think-aloud show how to question and verify the text? If yes, learners will learn to do the same."
  },
  "General CER Think-Aloud": {
    importance: "Writing is hard. Reasoning aloud first makes it easier. When learners hear the teacher thinking through a CER, they hear the process. Later, they can use the same process for their own writing. A CER think-aloud makes reasoning visible before learners write on their own. It shows how a teacher moves from question to claim, evidence, and explanation. It makes the thinking process visible so learners can imitate it. 'This question asks why this design is better. Let me think. My claim is that semantic HTML structure is better than just divs. Why? Evidence: Semantic tags help screen readers understand the page structure. Wait, that's reasoning, not just evidence. Let me refocus. My evidence is that semantic tags are used in the sample. My reasoning is that this helps accessibility.'",
    how: [
      "First, study the sample and identify the thinking moves the teacher says aloud.",
      "Second, choose one focused question connected to the lesson output.",
      "Third, model how to form a claim and select evidence.",
      "Fourth, explain how the evidence supports the claim instead of just naming it."
    ],
    tips: [
      "Keep the think-aloud short and clear.",
      "Use simple language learners can imitate.",
      "After modeling, let learners try the same reasoning pattern with a new example."
    ],
    pitfall: "Avoid writing the full answer for learners. Model the thinking process they should use.",
    teacherCheck: "Did I make the invisible reasoning steps visible enough for learners to copy the process? If yes, they'll be able to write their own CER."
  },
  "Learning Plan": {
    importance: "We've completed all the planning. We've done the analysis. We've designed the tasks. We've planned the scaffolding. We've designed the assessments. Now we put it all together into one coherent lesson plan. A learning plan should not be a collection of unrelated activities. It should show a clear path from competency to instruction, practice, assessment, values, and reflection. It should show alignment from competency to activities, assessment, values, and reflection. The learning plan gathers the important planning decisions into a teachable sequence.",
    how: [
      "First, study the MCC samples to understand how conceptual change can support the plan.",
      "Second, use the completed workflow outputs as source notes for the learning plan.",
      "Third, write objectives, activities, assessment, and reflection around the same competency.",
      "Fourth, check that each part of the plan prepares learners for the final evidence."
    ],
    tips: [
      "Do not rewrite everything from scratch. Synthesize the outputs already completed.",
      "Keep the learning plan practical for the actual classroom context.",
      "Use the assessment evidence to check whether the activities are enough."
    ],
    pitfall: "Avoid combining good activities that do not point to the same learning target.",
    teacherCheck: "If I teach this plan, will the learner evidence show the selected competency? If yes, your plan is aligned."
  },
  "Values Integration": {
    importance: "Computer Programming is not just about making code work. It's about making code that's responsible, safe, accessible, and respects users. This step ensures those values are part of the lesson, not an afterthought. Values integration connects ICT skills to responsible choices, user care, safety, collaboration, and integrity. It helps learners see that digital work affects real people. Values integration is not an extra speech at the end of the lesson. It should appear naturally in the task, criteria, discussion, or reflection so learners see how technical choices affect users and communities. Accuracy and correctness: Make sure your code does what it's supposed to do. Responsibility and accountability: Think about the consequences of your code. Safety: Keep users safe from errors, broken links, or dangerous actions. Accessibility: Make sure your output works for all users, including those with disabilities. Respect for users: Think about the user's experience, not just your design preferences.",
    how: [
      "First, study the authentic values and song samples to see different ways values can enter the lesson.",
      "Second, choose a value that naturally fits the task. Don't force it.",
      "Third, place the value inside discussion, criteria, reflection, or output revision.",
      "Fourth, ask learners to explain how their output shows the value in action."
    ],
    tips: [
      "Make values concrete by linking them to visible decisions in the output.",
      "Use short reflection questions rather than long moral lectures.",
      "Let values support technical quality, not replace it."
    ],
    pitfall: "Do not force a value that feels disconnected from the ICT task.",
    teacherCheck: "Can learners point to a real choice in their work that shows the value? If yes, values integration is genuine."
  }
};

const workflowLessonTypes = {
  "Unit Standards and Competencies Diagram": "Curriculum Alignment",
  "Performance Table": "Performance Assessment",
  "Expanded EQ Hook and Enduring Understanding": "Understanding & Engagement",
  "Unit Curriculum Map": "Curriculum Mapping",
  "Unit Power and Supporting Competencies": "Curriculum Prioritization",
  "Unpacking Curriculum Standards and Learning Competencies": "Competency Unpacking",
  "Expanded Performance Task": "Performance Task Design",
  "Magic School Assignment Scaffolder": "AI-Assisted Scaffolding",
  "Performance Task Playlist": "Learner Support",
  "Student Response Evaluation": "Feedback & Evaluation",
  "GRR Scaffold: I Do": "Teacher Modeling",
  "GRR Scaffold: We Do Together": "Guided Practice",
  "GRR Scaffold: You Do Together": "Collaborative Practice",
  "GRR Scaffold: You Do Alone": "Independent Practice",
  "Multiple Choice Quiz": "Knowledge Check",
  "MCQ Item Review": "Assessment Quality Review",
  "Constructed Response: Making Comparisons": "Constructed Response",
  "Constructed Response: Agree/Disagree": "Argumentation",
  "Constructed Response: Error Analysis": "Error Analysis",
  "CER Sentence Choice Strategy": "CER Writing Support",
  "Autogenerated Text, Analysis Question, and CER Think-Aloud": "AI Text Analysis",
  "General CER Think-Aloud": "Reasoning Model",
  "Learning Plan": "Lesson Planning",
  "Values Integration": "Values Integration"
};

const workflowTeacherLessons = {
  "Unit Standards and Competencies Diagram": "This step teaches the teacher how to read the curriculum as a connected whole. The standard gives the broad learning destination. It tells us the big picture. But the competency gives us the specific action our learners must perform—the precise behavior or product that proves learning. Before we write activities, before we plan assessments, before we touch a computer, we need to understand the standard. Many teachers skip this step and jump straight to activities because activities feel more practical. But when you skip this step, your beautiful activities may not actually prove the competency. Your lesson becomes disconnected from the Budget of Work. That's what we're preventing right now. When teachers diagram the standard and competency together, they see whether a lesson idea is truly aligned before spending weeks writing it.",
  "Performance Table": "This step teaches the teacher how to translate a competency into visible evidence. A performance table keeps you from planning activities that are fun but impossible to assess. It gives you clarity on what success looks like before learners even begin. It turns the abstract competency into concrete evidence. It answers the question every teacher asks: 'What will learners do, and how will I know it's good enough?' Here's the philosophy: If you cannot see it or check it in a learner's work, it's not a criterion. Criteria must be visible, checkable, and aligned to the competency.",
  "Expanded EQ Hook and Enduring Understanding": "This step teaches the teacher how to give the lesson a thinking purpose. Without this step, your lesson becomes purely procedural. Learn the steps. Do the activity. Finish the output. Move on. But with this step, the lesson becomes meaningful. Learners understand the purpose behind the steps. The hook catches attention. The essential question guides inquiry. The enduring understanding names the big idea learners should remember after the activity is long gone. Together, they transform a technical ICT lesson from 'follow the steps' into 'understand the purpose.'",
  "Unit Curriculum Map": "This step teaches the teacher how to arrange lessons across time. A curriculum map is the skeleton of your unit. It shows the sequence. It shows how Lesson 1 prepares learners for Lesson 2, which prepares them for Lesson 3. Without it, you're teaching lessons; with it, you're building toward a unit performance. The principle is simple: Prerequisite learning comes before independent performance tasks. Knowledge comes before application.",
  "Unit Power and Supporting Competencies": "This step teaches the teacher how to decide what matters most in a unit. If you treat all competencies as equal, your assessment becomes unfocused. You're measuring everything at once, which means you're measuring nothing well. But if you identify the power competency, you know exactly what to focus on. Think of it like this: In a recipe, some ingredients are the main ingredient. Others are supporting ingredients. You need both, but they play different roles. A power competency is the main performance target. Supporting competencies prepare learners for that target.",
  "Unpacking Curriculum Standards and Learning Competencies": "This step teaches the teacher how to break a curriculum sentence into teachable parts. Unpacking turns curriculum language into teachable parts. Curriculum language is often abstract. 'Apply CSS colors, backgrounds, fonts, and text' is broad. Unpacking asks: What does 'apply' mean? What do learners do first? What might they misunderstand? What's the final evidence? Unpacking reveals the action verb, content focus, prerequisites, thinking demand, and expected output. It is the bridge between curriculum language and classroom instruction.",
  "Expanded Performance Task": "This step teaches the teacher how to design an authentic task that proves learning. A well-designed performance task makes the learning target real. It's not abstract anymore. The learner knows: I'm building a website for a real audience. I'm writing code that will actually work. I'm creating something that matters. It has a real or realistic purpose, an audience or user beyond just the teacher, requires the competency to be applied (not just demonstrated), and is something learners could encounter outside the classroom.",
  "Magic School Assignment Scaffolder": "This step teaches the teacher how to use AI-assisted tools responsibly for assignment design. AI tools can generate suggestions, scaffold activities, and create drafts. But the teacher's job is to ensure the AI output stays aligned to the competency. The scaffold should support thinking, not replace it. The teacher still controls the competency, criteria, and evidence, while the tool can help generate scaffolds or task wording. The key lesson is that AI supports planning; it should not replace teacher judgment.",
  "Performance Task Playlist": "This step teaches the teacher how to organize support materials around a task. When learners have a clear sequence of supports—first the overview, then the model, then practice, then checking—they can work more independently. They know what to do next without waiting for the teacher every five minutes. A playlist gives learners a sequence of models, guides, checks, and practice resources. It helps learners work more independently because they know what support to use at each stage.",
  "Student Response Evaluation": "This step teaches the teacher how to read learner work using evidence. Many teachers grade by feel. 'This seems good.' 'This looks weak.' But that's not fair to learners. Fair evaluation is evidence-based. You compare the work to the criteria. You identify what the learner understands and what they don't. The process is simple. Compare the learner response to the criteria one point at a time. Quote or point to evidence in the learner output. Identify what worked. Identify what didn't. Write feedback that names the next concrete action.",
  "GRR Scaffold: I Do": "This step teaches the teacher how to model expert thinking. In Computer Programming, learners see the final output and think 'I could never make that.' But when they watch the teacher think aloud while making it, they see the process. They see the decision-making. They see that it's not magic; it's a series of thoughtful choices. In the I Do phase, learners watch the teacher demonstrate the skill while explaining decisions aloud. The teacher is not just showing steps; the teacher is revealing how to think through the task. You narrate your thinking.",
  "GRR Scaffold: We Do Together": "This step teaches the teacher how to guide learners while still keeping the class actively involved. Jumping straight from I Do to independent work is too big a leap. We Do is the bridge. It gives learners a chance to try with safety. If they make a mistake, the teacher catches it and corrects it immediately, while the whole class learns. In the We Do phase, the teacher and learners solve part of the task together. This is where the teacher checks understanding before learners move to pair or independent work. In I Do, the teacher does it. In We Do, the teacher and learners do it together.",
  "GRR Scaffold: You Do Together": "This step teaches the teacher how to use collaboration as a bridge to independence. When learners work in pairs, they're still supported—but the support comes from each other, not only the teacher. This is closer to independence. And while they're working together, the teacher can observe, identify problems, and plan what to do next. When two learners work together, they talk through problems. They explain their thinking to each other. They catch each other's mistakes. This peer teaching is powerful. Each learner is learning from the other while teaching the other.",
  "GRR Scaffold: You Do Alone": "This step teaches the teacher how to collect independent evidence. Everything before this was support. Support is good. But eventually, learners must show what they can do on their own. This is where you find out if the learning is real. After modeling and guided practice, learners must show what they can do on their own. This phase helps the teacher judge actual mastery instead of group dependence. The learner completes the task without step-by-step guidance. The learner can explain their choices. The learner's output matches the success criteria.",
  "Multiple Choice Quiz": "This step teaches the teacher how to check understanding efficiently. MCQs are not just for testing. They're for diagnosing. A well-written MCQ can reveal exactly what a learner understands and what they misunderstand. The wrong answers learners choose tell you a story. A good MCQ is not just a memory question; it can reveal whether learners understand terms, syntax, purpose, and common mistakes. It is useful before or after performance work when designed carefully. Each item asks about one clear idea or skill. The correct answer is defensible. The wrong answers are plausible—they're mistakes learners might actually make.",
  "MCQ Item Review": "This step teaches the teacher how to improve the quality of test questions. Even experienced teachers can write a confusing MCQ without realizing it. Maybe the wording is ambiguous. Maybe the correct answer is too obvious because of a clue word. Maybe two answers could be correct depending on how you read it. Item review catches these problems before learners take the quiz. Item review checks whether the question is clear, aligned, fair, and useful. It helps remove confusing wording and weak distractors before learners take the quiz.",
  "Constructed Response: Making Comparisons": "This step teaches the teacher how to ask learners to explain differences with evidence. When you ask 'Compare these two HTML documents,' you're asking for reasoning. The learner must say why one is better, which requires understanding. You can't guess your way through a comparison question. Comparison tasks help learners explain differences, not only name facts. In ICT, comparing outputs or code choices can reveal whether learners understand quality, function, and purpose. The learner states a claim about which is better. The learner cites evidence from the items being compared. The learner explains why the evidence matters. This is reasoning.",
  "Constructed Response: Agree/Disagree": "This step teaches the teacher how to make learners defend a position. When learners disagree with a statement, they must defend their disagreement with reasoning. They can't just say 'I disagree.' They must explain why they disagree. That's higher-order thinking. Agree or disagree prompts help learners practice evidence-based reasoning about ICT decisions. The important part is not the position alone, but the explanation that supports it. You make a statement. The learner chooses agree or disagree. The learner explains why. That's it. Simple but powerful.",
  "Constructed Response: Error Analysis": "This step teaches the teacher how to turn mistakes into learning. Professional programmers spend half their time debugging code—finding and fixing errors. So why do we penalize learners for making mistakes? Error analysis teaches the real skill: finding the problem and fixing it. This is especially useful in programming and web design because mistakes are part of the work process. Learners identify the error. Learners explain why it's a problem. Learners propose a correction. That's error analysis.",
  "CER Sentence Choice Strategy": "This step teaches the teacher how to support learners in writing claims, evidence, and reasoning. Learners understand the concept. But explaining it in writing is hard. That's where CER comes in. Many learners can do the task but can't explain why they did it that way. CER gives them a structure. It makes reasoning explicit. It's like scaffolding for writing. Sentence choices help learners see which statements are strong, weak, relevant, or unsupported. It gives structure to learners who need help explaining their thinking.",
  "Autogenerated Text, Analysis Question, and CER Think-Aloud": "This step teaches the teacher how to help learners evaluate generated text. AI tools generate text. Learners read it and think it's perfect. But is it? In a world with AI, the ability to question and verify is more important than the ability to memorize. Learners need to read AI-generated text critically. This is a survival skill. Learners should not accept AI or autogenerated writing without checking evidence and reasoning. The teacher models how to question the text, select evidence, and build a stronger CER response.",
  "General CER Think-Aloud": "This step teaches the teacher how to model reasoning before asking learners to write. Writing is hard. Reasoning aloud first makes it easier. When learners hear the teacher thinking through a CER, they hear the process. Later, they can use the same process for their own writing. A CER think-aloud makes reasoning visible before learners write on their own. It shows how a teacher moves from question to claim, evidence, and explanation. It makes the thinking process visible so learners can imitate it.",
  "Learning Plan": "This step teaches the teacher how to combine planning pieces into one teachable lesson. We've completed all the planning. We've done the analysis. We've designed the tasks. We've planned the scaffolding. We've designed the assessments. Now we put it all together into one coherent lesson plan. A learning plan should not be a collection of unrelated activities. It should show a clear path from competency to instruction, practice, assessment, values, and reflection.",
  "Values Integration": "This step teaches the teacher how to connect ICT skills with responsible behavior. Computer Programming is not just about making code work. It's about making code that's responsible, safe, accessible, and respects users. This step ensures those values are part of the lesson, not an afterthought. Values integration connects ICT skills to responsible choices, user care, safety, collaboration, and integrity. It helps learners see that digital work affects real people. Values integration is not an extra speech at the end of the lesson. It should appear naturally in the task, criteria, discussion, or reflection so learners see how technical choices affect users and communities."
};

function resolveHandoutList(numbers) {
  return numbers.map(getHandout).filter(Boolean);
}

const handoutWorkflow = workflowSpecs.map((item) => {
  const fillable = item.fillable ? getHandout(item.fillable) : null;
  const samples = resolveHandoutList(item.samples);
  const materials = resolveHandoutList(item.materials);

  return {
    ...item,
    fillable,
    samples,
    materials,
    lessonType: workflowLessonTypes[item.title] || "Lesson Review",
    teacherLesson: workflowTeacherLessons[item.title],
    lesson: workflowLessons[item.title],
    purpose: item.activity,
    output: fillable
      ? `Completed ${fillable.title}`
      : `Study notes from ${samples.map((sample) => sample.title).join(" and ")}`
  };
});

const workflowHandoutNos = new Set(
  handoutWorkflow.flatMap((item) => [
    item.fillable?.no,
    ...item.samples.map((sample) => sample.no),
    ...item.materials.map((material) => material.no)
  ]).filter(Boolean)
);

const handoutTemplateCards = handouts
  .filter((handout) => handout.type === "Fillable Template")
  .map((handout) => ({
    title: handout.title,
    description: `${handout.handoutNumber} - ${handout.type}`,
    href: handout.href
  }));

const handoutResourceCards = [
  {
    title: "Computer Programming BOW PDF",
    description: "Download the source Budget of Work used in this hub.",
    href: pdfPath,
    download: true
  },
  ...handouts
    .filter((handout) => handout.type === "Material" || (handout.type === "Sample" && !workflowHandoutNos.has(handout.no)))
    .map((handout) => ({
      title: handout.title,
      description: `${handout.handoutNumber} - ${handout.type}`,
      href: handout.href
    }))
];

const workflowSteps = [
  {
    title: "Analyze Standards & Competencies",
    purpose: "Read the performance standard, content standard, and target competency before designing activities.",
    output: "Selected standard and competency with key action verbs marked.",
    lesson: {
      meaning: "This first step is about understanding what the curriculum is really asking before planning any activity. A standard gives the big target, while a competency gives the specific learner action for a lesson or group of lessons.",
      why: "Beginners often jump straight to activities. This can make the lesson fun but misaligned. Analyzing the standard first keeps the lesson connected to the Budget of Work and the expected learner performance.",
      how: [
        "Read the performance standard and content standard.",
        "Copy the exact learning competency from the BOW.",
        "Underline the action verb such as discuss, distinguish, apply, utilize, develop, or create.",
        "Ask what learners must produce, explain, demonstrate, or improve.",
        "Decide if the competency is small enough for one lesson or needs to be split."
      ],
      avoid: "Do not plan an activity just because it looks engaging. Make sure the activity proves the competency.",
      produce: "A selected competency with the action verb, topic, expected learner evidence, and lesson-sized focus identified."
    },
    prompt: "Analyze this TLE-ICT Computer Programming competency. Identify the action verb, expected learner performance, prerequisite knowledge, and possible evidence of learning: [paste competency]."
  },
  {
    title: "Identify Power & Supporting Competencies",
    purpose: "Decide which competency carries the main performance and which competencies support it.",
    output: "Power competency and supporting competency list.",
    lesson: {
      meaning: "A power competency is the main competency that should drive the lesson or unit output. Supporting competencies are smaller skills or knowledge areas learners need so they can succeed in the power competency.",
      why: "This helps teachers avoid treating all competencies as equal. Some competencies prepare learners, while others become the main performance evidence.",
      how: [
        "List the related competencies from the BOW.",
        "Find the competency with the strongest performance verb or final output.",
        "Mark prerequisite competencies as supporting.",
        "Use supporting competencies during Acquisition and guided practice.",
        "Use the power competency for Transfer and assessment."
      ],
      avoid: "Do not assess only the supporting knowledge if the power competency requires a product or performance.",
      produce: "One power competency, supporting competencies, and a short explanation of why each was classified that way."
    },
    prompt: "From these competencies, identify the power competency and supporting competencies. Explain why each one is power or supporting: [paste competency list]."
  },
  {
    title: "Unpack the Competency through A-M-T",
    purpose: "Translate the competency into Acquisition, Making Meaning, and Transfer so the lesson has a clear learning path.",
    output: "A-M-T unpacking table with needed inputs, thinking tasks, and transfer evidence.",
    lesson: {
      meaning: "A-M-T means Acquisition, Making Meaning, and Transfer. It helps teachers unpack a competency into what learners first need to acquire, what they need to understand deeply, and what they must apply independently.",
      why: "This makes lesson planning easier for beginners because it turns one curriculum sentence into a learning sequence: input, thinking, and performance.",
      how: [
        "Acquisition: list facts, terms, concepts, procedures, tools, or syntax learners need first.",
        "Making Meaning: write questions, comparisons, or error-analysis tasks that help learners explain why the skill matters.",
        "Transfer: define the authentic task or output where learners apply the competency independently.",
        "Add evidence that proves the transfer task was completed well.",
        "Check if Acquisition and Making Meaning prepare learners for Transfer."
      ],
      avoid: "Do not stop at listing knowledge. A-M-T should end with a transfer task that shows the competency in action.",
      produce: "An A-M-T unpacking table that can guide objectives, activities, scaffolding, and assessment."
    },
    prompt: "Unpack this TLE-ICT Computer Programming competency through A-M-T. Identify Acquisition, Making Meaning, Transfer, and evidence of learning. Keep it practical for Grade 9/10 teachers: [paste competency]."
  },
  {
    title: "Create Enduring Understanding",
    purpose: "Write the big idea learners should remember beyond the activity.",
    output: "One enduring understanding statement.",
    lesson: {
      meaning: "Enduring Understanding is the big idea learners should keep even after the lesson is over. It explains why the skill matters beyond completing a task.",
      why: "It prevents the lesson from becoming mechanical. Learners should understand the purpose behind the skill, not only follow steps.",
      how: [
        "Look at the competency and ask what big idea it teaches.",
        "Connect the skill to real use, safety, quality, or responsibility.",
        "Write it as a statement, not a question.",
        "Make it transferable to another task or situation.",
        "Keep it short and meaningful."
      ],
      avoid: "Do not write a topic title as the enduring understanding. It should express an idea.",
      produce: "One statement beginning with a clear idea such as, Learners understand that..."
    },
    prompt: "Create an enduring understanding for this competency. It should be transferable, meaningful, and connected to responsible ICT practice: [paste competency]."
  },
  {
    title: "Create Essential Question",
    purpose: "Frame the lesson with a question that invites thinking and discussion.",
    output: "One open-ended essential question.",
    lesson: {
      meaning: "An Essential Question is an open-ended question that guides inquiry. It cannot be answered by a simple yes or no.",
      why: "It gives the lesson a thinking focus. It helps learners discuss purpose, quality, and responsible choices.",
      how: [
        "Start with How, Why, or In what way.",
        "Connect the question to the enduring understanding.",
        "Make sure it fits the learner output.",
        "Avoid asking only for definitions.",
        "Use it during discussion and reflection."
      ],
      avoid: "Do not ask a question that only checks memory, such as What is HTML?",
      produce: "One broad but lesson-connected question that learners can return to during reflection."
    },
    prompt: "Generate 3 essential questions for this TLE-ICT competency. Make them open-ended and suitable for Grade 9/10 learners: [paste competency]."
  },
  {
    title: "Design Hook",
    purpose: "Prepare a short opening activity that connects the lesson to real classroom or workplace use.",
    output: "Motivation or hook activity.",
    lesson: {
      meaning: "The hook is the opening activity that gets attention and connects the lesson to a real need or problem.",
      why: "A good hook helps learners see why the lesson matters before the teacher explains the technical skill.",
      how: [
        "Show a real or realistic problem connected to the competency.",
        "Ask learners to notice, compare, or predict.",
        "Keep it short, usually 3 to 5 minutes.",
        "Use a screenshot, scenario, broken sample, or question.",
        "Connect the learner responses to the lesson target."
      ],
      avoid: "Do not make the hook too long or unrelated to the competency.",
      produce: "A short opening activity with one guide question."
    },
    prompt: "Suggest a 5-minute hook for this lesson. It should activate prior knowledge and connect to real ICT use: [paste competency/topic]."
  },
  {
    title: "Define Evidence of Learning & Success Criteria",
    purpose: "Clarify what learners will submit, demonstrate, or explain.",
    output: "Evidence statement and 3-5 success criteria.",
    lesson: {
      meaning: "Evidence of learning is the proof that learners met the competency. Success criteria describe what makes the evidence acceptable or strong.",
      why: "Without clear evidence and criteria, teachers may not know if the learner truly learned or only participated.",
      how: [
        "Name the product, performance, explanation, or reflection learners will submit.",
        "Write criteria that are visible and checkable.",
        "Use the competency verb as your guide.",
        "Include correctness, completeness, clarity, and responsible practice when relevant.",
        "Share the criteria before learners begin the task."
      ],
      avoid: "Do not use vague criteria like good, creative, or nice without explaining what they mean.",
      produce: "One evidence statement and 3 to 5 success criteria."
    },
    prompt: "For this competency, propose evidence of learning and 5 clear success criteria aligned with the expected performance: [paste competency]."
  },
  {
    title: "Plan Acquisition",
    purpose: "Name the facts, terms, concepts, procedures, and tool skills learners need first.",
    output: "Acquisition notes and quick check.",
    lesson: {
      meaning: "Acquisition is the part where learners receive the basic knowledge, vocabulary, procedure, or tool demonstration they need before practice.",
      why: "Learners cannot perform well if they do not have the needed terms, steps, or examples. Acquisition gives them a starting point.",
      how: [
        "List key terms and procedures.",
        "Prepare a short teacher explanation or demonstration.",
        "Show one simple model.",
        "Ask one quick check question.",
        "Move to practice before the explanation becomes too long."
      ],
      avoid: "Do not turn Acquisition into the whole lesson. It should prepare learners for meaning-making and transfer.",
      produce: "Short teacher input, key terms, model, and quick check."
    },
    prompt: "Create the Acquisition part of an AMT plan for this competency. Include key terms, teacher input, demo, and a quick check: [paste competency]."
  },
  {
    title: "Plan Making Meaning",
    purpose: "Design questions, comparisons, error analysis, or discussion that helps learners reason.",
    output: "Meaning-making questions and activity.",
    lesson: {
      meaning: "Making Meaning is where learners think about why something works, why errors happen, or what makes an output effective.",
      why: "This step moves learners beyond copying. It develops reasoning, explanation, and conceptual understanding.",
      how: [
        "Prepare a question that requires explanation.",
        "Use comparison, error analysis, or a fix-and-improve task.",
        "Ask learners to justify their answer.",
        "Connect answers to the essential question.",
        "Let learners discuss before giving the final explanation."
      ],
      avoid: "Do not only ask learners to repeat definitions. Make them reason from evidence.",
      produce: "Two to three guide questions or one meaning-making task."
    },
    prompt: "Create the Making Meaning part of an AMT plan. Include guiding questions, possible misconceptions, and one error-analysis task: [paste competency]."
  },
  {
    title: "Plan Transfer",
    purpose: "Design the authentic task where learners apply the competency independently.",
    output: "Transfer task with audience, product, and criteria.",
    lesson: {
      meaning: "Transfer is the independent application of learning. Learners use what they acquired and understood to complete a meaningful task.",
      why: "Transfer shows if learners can use the competency beyond guided examples.",
      how: [
        "Design a task connected to a real or realistic purpose.",
        "Name the learner output or product.",
        "State the audience or user when possible.",
        "Connect the task to success criteria.",
        "Require explanation or reflection to show thinking."
      ],
      avoid: "Do not make the transfer task too large for the available time.",
      produce: "One authentic task with product, audience, purpose, and evidence."
    },
    prompt: "Create a Transfer task for this competency. Include learner role, product/output, authentic context, and assessment evidence: [paste competency]."
  },
  {
    title: "Prepare Model Output & Think-Aloud",
    purpose: "Prepare what the teacher will show and what thinking process will be modeled.",
    output: "Model output notes and think-aloud script.",
    lesson: {
      meaning: "A model output shows learners what a successful or partially successful output looks like. A think-aloud shows the teacher's thinking while creating or checking it.",
      why: "Beginners need to see both the product and the decision-making process. This makes invisible thinking visible.",
      how: [
        "Prepare a simple model output related to the competency.",
        "Label the parts that connect to success criteria.",
        "Write what you will say while checking or improving the model.",
        "Include one mistake or decision point if helpful.",
        "Use the model during I Do."
      ],
      avoid: "Do not show only a perfect output without explaining how it was made or checked.",
      produce: "A model output description and short think-aloud script."
    },
    prompt: "Create a teacher model output description and think-aloud script for this TLE-ICT lesson: [paste competency and task]."
  },
  {
    title: "Build GRR Scaffolding",
    purpose: "Plan I Do, We Do, You Do Together, and You Do Alone.",
    output: "Four-part GRR procedure.",
    lesson: {
      meaning: "GRR means Gradual Release of Responsibility. The teacher slowly moves responsibility from teacher modeling to learner independence.",
      why: "Computer Programming can be difficult because learners handle concepts, syntax, tools, and outputs at the same time. GRR gives support before independence.",
      how: [
        "I Do: teacher models and thinks aloud.",
        "We Do: class practices with teacher guidance.",
        "You Do Together: pairs or groups practice and check.",
        "You Do Alone: each learner produces independent evidence.",
        "Make sure each phase prepares for the next."
      ],
      avoid: "Do not jump from explanation straight to independent output if learners still need guided practice.",
      produce: "A four-part procedure with teacher action, learner action, and evidence."
    },
    prompt: "Design a GRR flow for this competency: I Do, We Do, You Do Together, You Do Alone. Include teacher action, learner action, and evidence per phase: [paste competency]."
  },
  {
    title: "Anticipate Misconceptions & Conceptual Change",
    purpose: "Predict learner errors and plan how to correct them.",
    output: "Misconception list and correction strategy.",
    lesson: {
      meaning: "A misconception is a wrong idea learners may believe. Conceptual change is the process of helping them replace the wrong idea with a better one.",
      why: "Planning for misconceptions helps teachers respond calmly and effectively instead of only marking answers wrong.",
      how: [
        "Predict common errors or wrong beliefs.",
        "Prepare a sample that reveals the misconception.",
        "Ask learners to compare before and after evidence.",
        "Use questions that guide learners to notice the issue.",
        "Connect the correction to the concept or rule."
      ],
      avoid: "Do not only tell learners they are wrong. Help them see why the corrected idea works better.",
      produce: "A misconception list and correction strategy."
    },
    prompt: "List likely misconceptions for this Computer Programming competency and suggest conceptual change strategies or correction prompts: [paste competency]."
  },
  {
    title: "Integrate Values",
    purpose: "Connect the lesson to safety, responsibility, collaboration, accessibility, or user care.",
    output: "Values integration point and reflection question.",
    lesson: {
      meaning: "Values integration connects the technical skill to responsible behavior, safe practice, and care for others.",
      why: "TLE-ICT is not only about making outputs. Learners should also practice safety, responsibility, honesty, accessibility, and respect for users.",
      how: [
        "Find the value naturally connected to the task.",
        "Place it inside the activity or reflection, not as an unrelated add-on.",
        "Use short questions that make learners explain choices.",
        "Connect values to evidence, such as safer content or better readability.",
        "Keep the reflection simple and concrete."
      ],
      avoid: "Do not force a value that does not connect to the task.",
      produce: "One values integration point and one reflection question."
    },
    prompt: "Suggest natural values integration for this TLE-ICT lesson. Include safety/responsibility and one reflection question: [paste competency/task]."
  },
  {
    title: "Design Assessment & AI-Responsive Evidence",
    purpose: "Make the task authentic and require visible process evidence.",
    output: "Assessment plan with AI-responsive evidence.",
    lesson: {
      meaning: "Assessment checks if learners met the competency. AI-responsive evidence requires process and explanation so the teacher can see learner thinking.",
      why: "If learners only submit a final answer, it may be hard to know how they made it. Process evidence makes assessment more authentic.",
      how: [
        "Match assessment to the competency verb.",
        "List the output or performance evidence.",
        "Add process evidence such as draft, screenshot, checklist, or oral explanation.",
        "Write success criteria.",
        "Include reflection or teacher observation when possible."
      ],
      avoid: "Do not rely only on a final product if the process matters.",
      produce: "Assessment evidence, success criteria, and AI-responsive process evidence."
    },
    prompt: "Create an assessment plan for this competency with success criteria and AI-responsive evidence such as draft, screenshot, oral explanation, or version comparison: [paste competency]."
  },
  {
    title: "Provide Feedback, Remediation & Enrichment",
    purpose: "Plan what happens when learners need support or are ready for extension.",
    output: "Feedback sentence frames, remediation, and enrichment.",
    lesson: {
      meaning: "Feedback tells learners what worked, what needs improvement, and what to do next. Remediation supports learners who struggled. Enrichment extends learning for those ready for more.",
      why: "A lesson plan should not end at assessment. Teachers need a plan for different learner needs.",
      how: [
        "Prepare one feedback sentence frame.",
        "Plan a simpler support task for learners who struggle.",
        "Plan a challenge task for learners who finish early.",
        "Base remediation on common misconceptions.",
        "Base enrichment on deeper transfer or improved quality."
      ],
      avoid: "Do not give feedback that is too general, such as very good or try harder.",
      produce: "Feedback frame, remediation task, and enrichment task."
    },
    prompt: "Create feedback, remediation, and enrichment suggestions for this lesson. Keep them specific and doable in a TLE-ICT classroom: [paste competency/task]."
  },
  {
    title: "Write the Lesson Plan",
    purpose: "Combine objectives, AMT, GRR, assessment, values, and reflection into one plan.",
    output: "MATATAG/DepEd-aligned lesson plan draft.",
    lesson: {
      meaning: "This step combines all planning parts into one coherent lesson plan that can be taught.",
      why: "A complete plan shows alignment. The competency, objectives, activities, assessment, and reflection should all point in the same direction.",
      how: [
        "Copy the selected competency.",
        "Add objectives based on the A-M-T unpacking.",
        "Write the AMT flow.",
        "Write the GRR procedure.",
        "Add assessment, values integration, remediation, enrichment, and reflection."
      ],
      avoid: "Do not write disconnected activities that do not lead to the assessment evidence.",
      produce: "A complete lesson plan draft ready for review or submission."
    },
    prompt: "Using the information below, write a complete lesson plan with objectives, materials, AMT, GRR, assessment, values integration, and reflection: [paste planning notes]."
  },
  {
    title: "Teacher Reflection & Continuous Improvement",
    purpose: "Review what worked, what needs revision, and what evidence should inform the next lesson.",
    output: "Teacher reflection and improvement note.",
    lesson: {
      meaning: "Teacher reflection is the process of reviewing lesson evidence and deciding how to improve the next lesson.",
      why: "Continuous improvement helps teachers respond to learner needs, misconceptions, pacing issues, and assessment results.",
      how: [
        "Review learner outputs and common errors.",
        "Check if the evidence matched the objective.",
        "Identify which activity helped most.",
        "Note what confused learners.",
        "Write one concrete adjustment for next time."
      ],
      avoid: "Do not reflect only on whether the lesson was finished. Reflect on evidence of learning.",
      produce: "A short teacher reflection with next-step improvement."
    },
    prompt: "Create teacher reflection questions after teaching this lesson. Focus on learner evidence, misconceptions, pacing, assessment, and improvement: [paste lesson summary]."
  }
];

const templateCards = [
  {
    title: "Competency Unpacking Template",
    description: "Use this to copy a competency and identify what learners need to acquire, make meaning of, and transfer.",
    href: "https://docs.google.com/document/d/1huh1irTegQujTfAJzx9MZUHiLUnplxxo/edit"
  },
  {
    title: "EU/EQ Template",
    description: "Draft enduring understanding, essential question, and lesson hook.",
    href: "https://docs.google.com/document/d/183vNIdu6JRJ5Or4jLm2TrHKC2Nak8lhb/edit"
  },
  {
    title: "AMT Planning Template",
    description: "Plan Acquisition, Making Meaning, and Transfer for the selected competency.",
    href: "https://docs.google.com/document/d/1v0buzGRQnbYWMsqkwZxLMF_kJStf0FXK/edit"
  },
  {
    title: "GRR Scaffolding Template",
    description: "Prepare I Do, We Do, You Do Together, and You Do Alone.",
    href: "https://docs.google.com/document/d/176SmDVZLESzd0UVTci1P2_JxvM2nijxj/edit"
  },
  {
    title: "Assessment Alignment Template",
    description: "Align objectives, activities, evidence, success criteria, and feedback.",
    href: "https://docs.google.com/document/d/1TavyVJnm-QG_DWDKWBzNMp0XR6WcapA-/edit"
  },
  {
    title: "AI-Responsive Evidence Template",
    description: "Plan process evidence, authenticity checks, reflection, and responsible AI use.",
    href: "https://docs.google.com/document/d/1k9rMtJkas6En01p2LLgF8vQT_JlXPzX9/edit"
  },
  {
    title: "Lesson Plan Template",
    description: "Combine the planning pieces into a classroom-ready lesson plan.",
    href: "https://docs.google.com/document/d/1gFgI5OHg-gpd0ki-U21yvUPjqdAkpCHf/edit"
  }
];

const sampleLinkTable = [
  { title: "G9/G10 Topic2-CSS-Unit Diagram", url: "https://docs.google.com/document/d/1POnHJnHnsagM3w2FtKy8gk6gZLHmTCNm/edit" },
  { title: "G9/G10 Topic1-HTML-Performance Task Table", url: "https://docs.google.com/document/d/1yDY1nu0zKNdw1z_mSeEa-rTuwt9OOIyv/edit" },
  { title: "G9/G10 Topic2-CSS- Performance Task Table", url: "https://docs.google.com/document/d/14L7_X6fz1F9HauLc0fMxBxb4PP-obK3Q/edit" },
  { title: "G9/G10 Topic1-HTML Expanded EQ Hook Enduring Understanding with Justification", url: "https://docs.google.com/document/d/1XtCqM2naf0Y3NRJROy74nVXM-abPW3GW/edit" },
  { title: "G9/G10 Topic2-CSS Expanded EQ Hook Enduring Understanding with Justification", url: "https://docs.google.com/document/d/1eoQeKa05XiTtG6NAjBXXchDI6-78PKUl/edit" },
  { title: "G9/G10 Topic2-CSS-Unit Curriculum Map", url: "https://docs.google.com/document/d/1bvlO_T7BVDIfbRhoUYuWvH6Sz9Fap7yD/edit" },
  { title: "G9/G10 Topic2-CSS-Table of Unit Power and Supporting Competencies", url: "https://docs.google.com/document/d/1oWweS3fhuSzEnNdaKPrvPu9UPPXJTTuv/edit" },
  { title: "G9/G10 Topic2-CSS-Unpacking Table", url: "https://docs.google.com/document/d/15PFY_kDueIVP306M4XvIvSeMWUJKQwjf/edit" },
  { title: "G9/G10 Topic1-HTML Model Sample Output", url: "https://docs.google.com/document/d/10Nrt78TD6sxUjDwtmcU3CIWOVGPbekAq/edit" },
  { title: "G9/G10 Topic2-CSS Model Sample Output", url: "https://docs.google.com/document/d/14NpAPN5LYsPUJwrL0dwZoWB6vpsXgfZp/edit" },
  { title: "G9/G10 Topic1-HTML Think-Aloud Script", url: "https://docs.google.com/document/d/1QTf368wSdzRcbwwZzTx0ByBQALRY7HZ6/edit" },
  { title: "G9/G10 Topic2-CSS Think-Aloud Script", url: "https://docs.google.com/document/d/1xYbRj3Pe531IDbp3zklnX4-qMGYNLTL2/edit" },
  { title: "G9/G10 Topic1-HTML-Magic School Assignment Scaffolder", url: "https://docs.google.com/document/d/1pJ6SZ5DCYvg2a5hgrY8-yMjlHny3aCEp/edit" },
  { title: "G9/G10 Topic2-CSS-Magic School Assignment Scaffolder", url: "https://docs.google.com/document/d/140g3NpcfMh9kIMZe_ZvmJpX1WqcAFNxQ/edit" },
  { title: "G9/G10 Topic1-HTML Performance Task Playlist", url: "https://docs.google.com/document/d/1HyqacZYu9W1eX0EF3nx74OFAUT8-OAys/edit" },
  { title: "G9/G10 Topic2-CSS Performance Task Playlist", url: "https://docs.google.com/document/d/1TlmBRZAnjm-zYjK32rUcj0EF455BlGJ7/edit" },
  { title: "G9/G10 Topic1-HTML Student Response Evaluation", url: "https://docs.google.com/document/d/1ocFI5AvwnXfn_8M3qpr-wAiRTt2_9plR/edit" },
  { title: "G9/G10 Topic2-CSS Student Response Evaluation", url: "https://docs.google.com/document/d/1TgNZFH7PtIJJRyX2IZnu58F7aysNlcMy/edit" },
  { title: "G9/G10 Topic2-CSS GRR Scaffold (I Do)", url: "https://docs.google.com/document/d/18dCC8H5JhrbLlZMvLIkeJSVA6TPu5Dzs/edit" },
  { title: "G9/G10 Topic2-CSS GRR Scaffold (We Do Together)", url: "https://docs.google.com/document/d/1nLdE2id52zS3i7Q3TIG5BGtpwiK39i6B/edit" },
  { title: "G9/G10 Topic2-CSS GRR Scaffold (You Do Together)", url: "https://docs.google.com/document/d/1Yj7teG_EIaVsFBLECWw5jkjMdd62QeXY/edit" },
  { title: "G9/G10 Topic2-CSS GRR Scaffold (You Do Alone)", url: "https://docs.google.com/document/d/1rOLOla2t37GsrtJ_jLvaXPdSx0FJH_KD/edit" },
  { title: "G9/G10 Topic1-HTML-MCQ Exercise Worksheet", url: "https://docs.google.com/document/d/1dI1YkfCCvbyLG4zWkMBqNWEkgevJqmqu/edit" },
  { title: "G9/G10 Topic2-CSS-MCQ Exercise Worksheet", url: "https://docs.google.com/document/d/1AZRWqotaGGnYj3V3mZ5KjTV3FfLTG8dj/edit" },
  { title: "G9/G10 Topic1-HTML-MCQ Item Review", url: "https://docs.google.com/document/d/13c1JL29MeoR9KAWy571sOL7waN_-HcCI/edit" },
  { title: "G9/G10 Topic2-CSS-MCQ Item Review", url: "https://docs.google.com/document/d/15Qgqscz-sMHi1O5ap7LL7FMB4rG6Gn91/edit" },
  { title: "G9/G10 Topic1-HTML-Constructed Response: Making Comparisons", url: "https://docs.google.com/document/d/1KiqXUPHmva9MzBwJKG0CT8OhAtWkh04z/edit" },
  { title: "G9/G10 Topic2-CSS-Constructed Response: Making Comparisons", url: "https://docs.google.com/document/d/1rwhoUwICva_HEI1hGRaCF-PXyjOYMkYs/edit" },
  { title: "G9/G10 Topic1-HTML-Constructed Response: Agree/Disagree", url: "https://docs.google.com/document/d/1vErmUD8cfh4-lP_74PL9xjTZaxp8AoEZ/edit" },
  { title: "G9/G10 Topic2-CSS-Constructed Response: Agree/Disagree", url: "https://docs.google.com/document/d/1kb3sntcfuFZzyAZc0kgJRtg1k2YI8Mhf/edit" },
  { title: "G9/G10 Topic1-HTML-Constructed Response: Error Analysis", url: "https://docs.google.com/document/d/1izgojuGc7yaGebJy2kypHl9bFRK_V9gV/edit" },
  { title: "G9/G10 Topic2-CSS-Constructed Response: Error Analysis", url: "https://docs.google.com/document/d/11QdkLGcgoGzkbwtrDmW4h2feSlSxEhQs/edit" },
  { title: "G9/G10 Topic2-CSS-Sentence Choice CER Strategy", url: "https://docs.google.com/document/d/1fv6DEJVr80KEo9BW_DndEzk-3R9ZvjS2/edit" },
  { title: "G9/G10 Topic2-CSS-Autogenerated Text, Analysis Question, CER Think-Aloud", url: "https://docs.google.com/document/d/1uu3x0DpWIUDHt06FDyaSDQNN16zJ_OxE/edit" },
  { title: "G9/G10 Topic2-CSS-General CER Think Aloud", url: "https://docs.google.com/document/d/1JDtQzHVlVOB6zLn2lXL7L3bC60-RMajQ/edit" },
  { title: "G9/G10 Topic2-CSS-AI Resistant Assessment (using Magic School)", url: "https://docs.google.com/document/d/1H27E8lfSnveBqvvXf0DUqnRL9rhB9cis/edit" },
  { title: "G9/G10 Topic2-CSS-Sample AI-Assisted Feedback on Student's Written Work", url: "https://docs.google.com/document/d/1AdQhmUYTH0LGvrddnxWyCk2t05LCyr8P/edit" },
  { title: "G9/G10 Topic1-HTML-Map of Conceptual Change (MCC)", url: "https://docs.google.com/document/d/1l-76XWRvDa90nTIWLXLnCW0AsBxS4Fkd/edit" },
  { title: "G9/G10 Topic2-CSS- Map of Conceptual Change (MCC)", url: "https://docs.google.com/document/d/1GyjSV1JYN57ey6a8UR6KmeWS031l6gsq/edit" },
  { title: "G9/G10 Topic1-HTML- Authentic Values Integration", url: "https://docs.google.com/document/d/1xLC0cLuCdXNXW27qQf85S2lDa1E8xFcu/edit" },
  { title: "G9/G10 Topic2-CSS- Authentic Values Integration", url: "https://docs.google.com/document/d/1qMMwR8U--1Ekt8dHaTS7EDtPP52o7dAu/edit" },
  { title: "G9/G10 Topic1-HTML- Values Integration Song", url: "https://docs.google.com/document/d/1ZFu0lhmytXctNy6KhWUznf1pW56ii5HC/edit" },
  { title: "G9/G10 Topic2-CSS- Values Integration Song", url: "https://docs.google.com/document/d/1CSudXjKnZ7fUMD2RYcwpb0OW4_sANfRi/edit" }
];

const sampleLinksByTitle = new Map(sampleLinkTable.map((item) => [item.title, item.url]));

function normalizeResourceTitle(title) {
  return title
    .replace(/â€™/g, "'")
    .replace(/[’]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/-\s+/g, "-")
    .trim();
}

const normalizedSampleLinksByTitle = new Map(
  sampleLinkTable.map((item) => [normalizeResourceTitle(item.title), item.url])
);

function getSampleHref(resource) {
  return sampleLinksByTitle.get(resource.sample)
    || normalizedSampleLinksByTitle.get(normalizeResourceTitle(resource.sample))
    || resource.sampleHref;
}

function isReadyLink(href) {
  return href && !href.includes("PASTE_");
}

const stepPracticeResources = [
  {
    step: 1,
    focus: "Analyze standards and competencies",
    fillable: "Template-Unit Standards and Competencies Diagram",
    sample: "G9/G10 Topic2-CSS-Unit Diagram",
    activity: "Teachers copy one BOW competency, study the sample unit diagram, then complete the standards and competencies diagram for their selected topic.",
    href: "https://docs.google.com/document/d/188lpF9qIzgoYUB6Ooo57SUXE7vXiANRH/edit",
    sampleHref: "https://docs.google.com/document/d/1POnHJnHnsagM3w2FtKy8gk6gZLHmTCNm/edit"
  },
  {
    step: 2,
    focus: "Identify power and supporting competencies",
    fillable: "Template-Table of Unit Power and Supporting Competencies",
    sample: "G9/G10 Topic2-CSS-Table of Unit Power and Supporting Competencies",
    activity: "Teachers compare the sample table, identify the power competency, and list supporting competencies from the BOW.",
    href: "https://docs.google.com/document/d/1LDa9hWgVDBUyyw0oTqrbuSI5s8NhTZge/edit",
    sampleHref: "https://docs.google.com/document/d/1oWweS3fhuSzEnNdaKPrvPu9UPPXJTTuv/edit"
  },
  {
    step: 3,
    focus: "Unpack the competency through A-M-T",
    fillable: "Template-Unpacking Curriculum Standards and Learning Competencies Worksheet",
    sample: "G9/G10 Topic2-CSS-Unpacking Table",
    activity: "Teachers study the sample unpacking table, then convert their selected competency into Acquisition, Making Meaning, Transfer, and evidence.",
    href: "https://docs.google.com/document/d/1huh1irTegQujTfAJzx9MZUHiLUnplxxo/edit",
    sampleHref: "https://docs.google.com/document/d/15PFY_KDueIVP306M4XvIvSeMWUJKQwjf/edit"
  },
  {
    step: 4,
    focus: "Create enduring understanding",
    fillable: "S2P2 Template-Expanded EQ Hook Enduring Understanding with Justification",
    sample: "G9/G10 Topic1-HTML Expanded EQ Hook Enduring Understanding with Justification",
    activity: "Teachers review the sample enduring understanding and write one transferable big idea for their chosen competency.",
    href: "https://docs.google.com/document/d/183vNIdu6JRJ5Or4jLm2TrHKC2Nak8lhb/edit",
    sampleHref: "https://docs.google.com/document/d/1XTcqM2naf0Y3NRJROY74nVXM-abPW3GW/edit"
  },
  {
    step: 5,
    focus: "Create essential question",
    fillable: "S2P2 Template-Expanded EQ Hook Enduring Understanding with Justification",
    sample: "G9/G10 Topic1-HTML Expanded EQ Hook Enduring Understanding with Justification",
    activity: "Teachers study the sample EQ, then create an open-ended essential question that points to understanding and transfer.",
    href: "https://docs.google.com/document/d/183vNIdu6JRJ5Or4jLm2TrHKC2Nak8lhb/edit",
    sampleHref: "https://docs.google.com/document/d/1XTcqM2naf0Y3NRJROY74nVXM-abPW3GW/edit"
  },
  {
    step: 6,
    focus: "Design hook",
    fillable: "S2P2 Template-Expanded EQ Hook Enduring Understanding with Justification",
    sample: "G9/G10 Topic1-HTML Expanded EQ Hook Enduring Understanding with Justification",
    activity: "Teachers use the sample hook as a model, then design a short opening task that connects the competency to real ICT use.",
    href: "https://docs.google.com/document/d/183vNIdu6JRJ5Or4jLm2TrHKC2Nak8lhb/edit",
    sampleHref: "https://docs.google.com/document/d/1XTcqM2naf0Y3NRJROY74nVXM-abPW3GW/edit"
  },
  {
    step: 7,
    focus: "Define evidence and success criteria",
    fillable: "S2P1 Fillable Template Performance Table",
    sample: "G9/G10 Topic1-HTML-Performance Task Table",
    activity: "Teachers examine the sample performance table, then define evidence of learning and success criteria for their competency.",
    href: "https://docs.google.com/document/d/176knG6KEXAlFWV5ym8l6qn7_WuH0IkRd/edit",
    sampleHref: "https://docs.google.com/document/d/1yDY1nu0zKNdw1z_msEeEa-rTuw9O0lyv/edit"
  },
  {
    step: 8,
    focus: "Plan Acquisition",
    fillable: "AMT Learning Goals Chart",
    sample: "G9/G10 Topic2-CSS-Unpacking Table",
    activity: "Teachers study the Acquisition part of the unpacking table, then identify the first terms, concepts, tool skills, procedures, and quick checks learners need.",
    href: "https://docs.google.com/document/d/1v0buzGRQnbYWMsqkwZxLMF_kJStf0FXK/edit",
    sampleHref: "https://docs.google.com/document/d/1ONt78TD6sxUjDwtmcU3CIWOVGPbekAq/edit"
  },
  {
    step: 9,
    focus: "Plan Making Meaning",
    fillable: "AMT Learning Goals Chart",
    sample: "G9/G10 Topic1-HTML Think-Aloud Script",
    activity: "Teachers plan questions, comparison, or error analysis that helps learners explain why the skill matters.",
    href: "https://docs.google.com/document/d/1v0buzGRQnbYWMsqkwZxLMF_kJStf0FXK/edit",
    sampleHref: "https://docs.google.com/document/d/1QTf368wSdzRcbwwZzTx0ByBQALRY7HZ6/edit"
  },
  {
    step: 10,
    focus: "Plan Transfer",
    fillable: "S4P1 Template-Expanded Fillable Performance Task (More Criteria)",
    sample: "G9/G10 Topic1-HTML-Magic School Assignment Scaffolder",
    activity: "Teachers design the independent transfer task and make sure the learner output proves the selected competency.",
    href: "https://docs.google.com/document/d/1GpIMLtNxbmFsk_ic3yHSQScx2YcSQKAe/edit",
    sampleHref: "https://docs.google.com/document/d/1pJ6SZ5DCYvg2a5hgrY8-yMjIHny3aCEp/edit"
  },
  {
    step: 11,
    focus: "Prepare model output and think-aloud",
    fillable: "Template-Performance Task Playlist",
    sample: "G9/G10 Topic1-HTML Performance Task Playlist",
    activity: "Teachers prepare model output notes and a think-aloud sequence that shows teacher decision-making.",
    href: "https://docs.google.com/document/d/1lldz_cN2yC18qQs0NBD8nvNxQA9Fml12/edit",
    sampleHref: "https://docs.google.com/document/d/1HyqacZYu9W1eX0EF3nx74OFAUT8-OAys/edit"
  },
  {
    step: 12,
    focus: "Build GRR scaffolding",
    fillable: "S5P2 Template-GRR Scaffold (I Do)",
    sample: "G9/G10 Topic2-CSS GRR Scaffold (I Do)",
    activity: "Teachers study the GRR sample, then complete I Do, We Do, You Do Together, and You Do Alone for the selected competency.",
    href: "https://docs.google.com/document/d/176SmDVZLESzd0UVTci1P2_JxvM2nijxj/edit",
    sampleHref: "https://docs.google.com/document/d/18dCC8H5JhrbLIZMvLlkeJSVA6TPu5Dzs/edit"
  },
  {
    step: 13,
    focus: "Anticipate misconceptions and conceptual change",
    fillable: "Template-Learning Plan",
    sample: "G9/G10 Topic1-HTML-Map of Conceptual Change (MCC)",
    activity: "Teachers identify likely misconceptions, then plan prompts or activities that move learners toward the correct concept.",
    href: "https://docs.google.com/document/d/1gFgI5OHg-gpd0ki-U21yvUPjqdAkpCHf/edit",
    sampleHref: "https://docs.google.com/document/d/1l-76XWRvDa90nTIWLXLnCWOAsBxS4Fkd/edit"
  },
  {
    step: 14,
    focus: "Integrate values",
    fillable: "S8P1 Template-Values Integration",
    sample: "G9/G10 Topic1-HTML- Authentic Values Integration",
    activity: "Teachers review the sample values integration, then connect the technical skill to safety, responsibility, accessibility, or care for users.",
    href: "https://docs.google.com/document/d/1bF4kocS9jcQGejbumufyIn0gpT_JYP-A/edit",
    sampleHref: "https://docs.google.com/document/d/1xLCoCLuCdXNXW27qQf85S2IDa1E8xFcu/edit"
  },
  {
    step: 15,
    focus: "Design assessment and AI-responsive evidence",
    fillable: "Activity 1-Assessment Alignment Exercise Worksheet / Activity 2-Classroom Assessment Matrix",
    sample: "G9/G10 Topic2-CSS-AI Resistant Assessment (using Magic School)",
    activity: "Teachers align assessment evidence with the competency and add process evidence that shows learner thinking.",
    href: "https://docs.google.com/document/d/1TavyVJnm-QG_DWDKWBzNMp0XR6WcapA-/edit",
    sampleHref: "https://docs.google.com/document/d/1H27E8IfSnveBqvvXf0DUqnRL9rnB9cis/edit"
  },
  {
    step: 16,
    focus: "Provide feedback, remediation, and enrichment",
    fillable: "S5P1 Template-Student Response Evaluation",
    sample: "G9/G10 Topic2-CSS-Sample AI-Assisted Feedback on Student's Written Work",
    activity: "Teachers study sample feedback, then write feedback, remediation, and enrichment actions for different learner needs.",
    href: "https://docs.google.com/document/d/1UL-MWZgub2TtonuIpBS3w_lrap0x3ib5/edit",
    sampleHref: "https://docs.google.com/document/d/1AdQhmUYTTHOLGvrddnxWyCk2t05LCyr8P/edit"
  },
  {
    step: 17,
    focus: "Write the lesson plan",
    fillable: "Template-Learning Plan",
    sample: "Writeshop Evaluation Tool / PEAC CAI Instrument",
    activity: "Teachers combine all completed pieces into the final learning plan and check it against the evaluation tool.",
    href: "https://docs.google.com/document/d/1gFgI5OHg-gpd0ki-U21yvUPjqdAkpCHf/edit",
    sampleHref: "PASTE_WRITESHOP_EVALUATION_TOOL_LINK_HERE"
  },
  {
    step: 18,
    focus: "Teacher reflection and continuous improvement",
    fillable: "Writeshop Evaluation Tool",
    sample: "PEAC CAI Instrument",
    activity: "Teachers review the lesson plan, reflect on alignment, and identify one improvement before classroom use.",
    href: "https://docs.google.com/document/d/1-2TYJixR5p2NHrjdBe1nAhWJZ2LZ5n2U/edit",
    sampleHref: "PASTE_PEAC_CAI_INSTRUMENT_LINK_HERE"
  }
];

const resourceCards = [
  {
    title: "Computer Programming BOW PDF",
    description: "Download the source Budget of Work used in this hub.",
    href: pdfPath,
    download: true
  },
  {
    title: "Handout Workflow Checklist",
    description: "Use the workflow section as a checklist while planning.",
    href: "#workflow"
  },
  {
    title: "Budget of Work Cards",
    description: "Review the actual week-by-week competencies and activities.",
    href: "#bow"
  },
];

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const workflowGrid = document.querySelector("#workflowGrid");
const bowGrid = document.querySelector("#bowGrid");
const resourceGrid = document.querySelector("#resourceGrid");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  })[character]);
}

function linkAttributes(item) {
  const download = item.download ? " download" : "";
  const external = item.href.startsWith("http") || item.href.includes("GOOGLE_FORM") || item.href.includes("LINK_HERE");
  const target = external ? " target=\"_blank\" rel=\"noopener noreferrer\"" : "";
  return `href="${item.href}"${download}${target}`;
}

function getHandoutActionLabel(handout) {
  if (handout.type === "Fillable Template") return "Open Fillable";
  if (handout.type === "Material") return "Open Material";
  if (/Topic1-HTML/i.test(handout.title)) return "Open HTML Sample";
  if (/Topic2-CSS/i.test(handout.title)) return "Open CSS Sample";
  return "Open Sample";
}

function renderHandoutReference(handout, label) {
  return `
    <div class="handout-link-card">
      <span>${label}</span>
      <strong>${escapeHtml(handout.handoutNumber)}</strong>
      <p>${escapeHtml(handout.title)}</p>
      <a class="btn ${handout.type === "Fillable Template" ? "primary" : "secondary"}" ${linkAttributes({ href: handout.href })}>${getHandoutActionLabel(handout)}</a>
    </div>
  `;
}

function renderLessonList(items, type = "ol") {
  const tag = type === "ul" ? "ul" : "ol";
  return `<${tag}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</${tag}>`;
}

function renderWorkflowLesson(step) {
  const lesson = step.lesson;

  return `
   
    <div class="teacher-review-lesson">
      <h4>Teacher review lesson</h4>
      <p>${escapeHtml(step.teacherLesson)}</p>
    </div>
    <dl>
      <div>
        <dt>Why this matters</dt>
        <dd>${escapeHtml(lesson.importance)}</dd>
      </div>
    </dl>
    <h4>How to do it</h4>
    ${renderLessonList(lesson.how)}
    <h4>Tips</h4>
    ${renderLessonList(lesson.tips, "ul")}
    <div class="lesson-note">
      <strong>Common pitfall:</strong>
      <p>${escapeHtml(lesson.pitfall)}</p>
    </div>
    <div class="lesson-note teacher-check-note">
      <strong>Teacher check:</strong>
      <p>${escapeHtml(lesson.teacherCheck)}</p>
    </div>
  `;
}

function formatPromptList(items) {
  return items.map((item) => `- ${item}`).join("\n");
}

function buildHandoutPrompt(step) {
  const fillable = step.fillable
    ? `${step.fillable.handoutNumber}: ${step.fillable.title}`
    : "No fillable template for this task; study the sample resources.";
  const samples = step.samples.length
    ? step.samples.map((sample) => `- ${sample.handoutNumber}: ${sample.title}`).join("\n")
    : "- No sample handout listed.";
  const materials = step.materials.length
    ? `\nSupporting materials:\n${step.materials.map((material) => `- ${material.handoutNumber}: ${material.title}`).join("\n")}`
    : "";
  const lesson = step.lesson
    ? `

Lesson context:
Teacher review lesson:
${step.teacherLesson}

Why this matters:
${step.lesson.importance}

How to approach it:
${formatPromptList(step.lesson.how)}

Teacher tips:
${formatPromptList(step.lesson.tips)}

Common pitfall:
${step.lesson.pitfall}

Teacher check:
${step.lesson.teacherCheck}`
    : "";

  return `Act as a DepEd/MATATAG-aligned TLE-ICT lesson planning coach.

Workflow task:
${step.title}

Lesson type / review focus:
${step.lessonType}

What I need to do:
${step.activity}

Fillable/template:
${fillable}

Samples to study:
${samples}${materials}${lesson}

Help me complete this task for a Grade 9/10 TLE-ICT Computer Programming lesson. Keep the output teacher-ready, aligned to the competency, and practical for a real classroom.`;
}

function renderDynamicCounts() {
  document.querySelectorAll("[data-workflow-count]").forEach((node) => {
    node.textContent = handoutWorkflow.length;
  });

  document.querySelectorAll("[data-resource-count]").forEach((node) => {
    node.textContent = handoutResourceCards.length;
  });
}

const workflowWeekMap = [1, 1, 1, 2, 2, 2, 3, 4, 4, 5, 5, 5, 6, 0, 9, 6, 7, 9];

function getWorkflowExample(step, index) {
  const week = curriculumWeeks[workflowWeekMap[index]];
  const competency = week.competencies.join(" ");
  const activity = week.activities.slice(0, 2).join(" / ");
  const example = {
    label: `BOW Week ${week.week}: ${week.cluster}`,
    competency,
    activity,
    context: `Grade 9/10 TLE-ICT learners work on "${activity}" as suggested in the BOW. The teacher wants to convert the competency into an aligned lesson plan part.`,
    power: week.competencies[week.competencies.length - 1],
    supporting: week.competencies.length > 1 ? week.competencies.slice(0, -1).join(" ") : "Previous BOW competencies and prerequisite skills support this performance.",
    evidence: week.evidence,
    acquisition: week.planningFocus,
    meaning: `Learners explain how the task in Week ${week.week} shows correct, safe, and purposeful Computer Programming practice.`,
    transfer: `Learners complete a focused output from "${activity}" and explain how it meets the competency.`,
    model: `A teacher-prepared sample output for "${activity}" with labels, visible success criteria, and a short explanation.`,
    misconception: "Learners may focus on finishing the product without explaining why their choices are correct, safe, or useful.",
    values: "Accuracy, responsibility, user care, safe ICT practice, and willingness to revise based on evidence.",
    aiEvidence: "Learner draft, screenshot or photo evidence, teacher observation, short explanation, and revised final output."
  };

  return {
    ...example,
    input: `Competency: ${competency}
Suggested activity: ${activity}
Classroom context: ${example.context}`,
    prompt: buildProfessionalPrompt(step, example),
    result: getWorkflowSampleResult(step.title, example)
  };
}

function getPracticeResource(index) {
  return stepPracticeResources[index];
}

function buildProfessionalPrompt(step, example) {
  return `Act as a professional DepEd/MATATAG-aligned TLE-ICT lesson planning coach.

Planning step:
${step.title}

Purpose of this step:
${step.purpose}

Required output:
${step.output}

Use this BOW-based context:
Competency: ${example.competency}
Suggested activity: ${example.activity}
Classroom context: ${example.context}

Task:
Help me complete this planning step with a clear, teacher-ready output. Make the answer specific to Grade 9/10 TLE-ICT Computer Programming and aligned with the Budget of Work.

Requirements:
1. Use the competency exactly as the planning anchor.
2. Separate teacher thinking from learner evidence when helpful.
3. Keep the output practical for a real classroom with limited time and possible limited devices.
4. Include safety, values, or responsible ICT practice when relevant.
5. Avoid generic advice. Give concrete wording I can place in a lesson plan.
6. If the competency is too broad, suggest a smaller lesson-sized focus.
7. End with a short "Teacher check" question I can use to verify alignment.

Expected format:
- Planning decision
- Teacher-ready output
- Evidence or success criteria
- Safety/values or AI-responsive note, if applicable
- Teacher check question`;
}

function getWorkflowSampleResult(stepTitle, example) {
  switch (stepTitle) {
    case "Analyze Standards & Competencies":
      return `Sample Result:
Action verb/s: ${example.competency.includes(";") ? "Distinguish / utilize or discuss / apply" : "Create"}
Main teaching focus: ${example.power}
Supporting focus: ${example.supporting}
Prerequisite learning: ${example.acquisition}
Evidence to look for: ${example.evidence}
Teacher decision: This competency can be unpacked into a focused lesson if the output is limited and the evidence is clearly defined.`;

    case "Identify Power & Supporting Competencies":
      return `Sample Result:
Power competency: ${example.power}
Why it is power: This is the main performance learners must demonstrate and the clearest basis for assessment.
Supporting competency/ies: ${example.supporting}
Why supporting: These provide the knowledge, tool use, and prerequisite skills learners need before completing the main performance.
Planning implication: Teach the supporting competency during Acquisition and guided practice, then use the power competency for Transfer and assessment.`;

    case "Unpack the Competency through A-M-T":
      return `Sample Result:
Acquisition: ${example.acquisition}
Making Meaning: ${example.meaning}
Transfer: ${example.transfer}
Evidence: ${example.evidence}
Teacher note: Add safety or values during the meaning-making and reflection parts, especially: ${example.values}`;

    case "Create Enduring Understanding":
      return `Sample Result:
Enduring Understanding:
Learners understand that ${example.power.toLowerCase()} is not only a technical skill; it helps them create clearer, safer, and more responsible digital outputs for real users.

Why it works:
It connects skill, purpose, quality, and responsible ICT practice beyond one activity.`;

    case "Create Essential Question":
      return `Sample Result:
Essential Question:
How can we use ${example.power.toLowerCase()} to create a clearer, safer, and more useful web output for our intended users?

Supporting questions:
1. What makes the output correct?
2. What makes it understandable to users?
3. What responsible choices should we make while creating it?`;

    case "Design Hook":
      return `Sample Result:
Hook:
Show learners two quick examples: one weak output and one improved output related to "${example.activity}." Ask: Which one would be easier for a user to understand, and why?

Teacher move:
Let learners identify visible problems first before introducing the lesson target.

Expected learner response:
Learners notice errors, confusing design, missing structure, or poor usability.`;

    case "Define Evidence of Learning & Success Criteria":
      return `Sample Result:
Evidence of Learning:
${example.evidence}

Success Criteria:
1. Output matches the selected competency.
2. Required parts are complete and functional.
3. Learner can explain at least two decisions or corrections.
4. Output is readable, organized, and appropriate for users.
5. Safety or responsible use is observed where applicable.`;

    case "Plan Acquisition":
      return `Sample Result:
Acquisition Plan:
Key terms/procedures: ${example.acquisition}
Teacher input: Briefly explain the terms, show one model, and demonstrate the first step.
Quick check: Ask learners to identify or explain one required part before practice.
Do not overload: Keep direct teaching short so learners can move into guided practice.`;

    case "Plan Making Meaning":
      return `Sample Result:
Making Meaning Plan:
Guiding question: ${example.meaning}
Error analysis: Present a weak or incorrect sample from "${example.activity}" and ask learners what must be fixed.
Pair discussion: Which change improves correctness, readability, or user experience the most?
Expected understanding: Learners explain why the skill matters, not only how to copy the procedure.`;

    case "Plan Transfer":
      return `Sample Result:
Transfer Task:
${example.transfer}

Authentic context:
Learners complete the task for a clear user, audience, or purpose.

Evidence:
${example.evidence}

Success condition:
The learner can complete the output independently and explain the choices made.`;

    case "Prepare Model Output & Think-Aloud":
      return `Sample Result:
Model Output:
${example.model}

Think-Aloud Script:
"I am checking the competency first. I need my output to show ${example.power.toLowerCase()}. I will point out the required parts, test if they work, and explain why each choice improves the page for users."

Teacher reminder:
Model the thinking process, not only the finished answer.`;

    case "Build GRR Scaffolding":
      return `Sample Result:
I Do: Teacher models ${example.model.toLowerCase()}
We Do: Class analyzes or improves a sample from "${example.activity}."
You Do Together: Pairs complete a similar task and use a checklist.
You Do Alone: Each learner produces independent evidence: ${example.evidence}
Teacher support: Prepare hints for ${example.misconception.toLowerCase()}`;

    case "Anticipate Misconceptions & Conceptual Change":
      return `Sample Result:
Likely Misconception:
${example.misconception}

Conceptual Change Move:
Show a before-and-after sample and ask learners to explain why the corrected version works better.

Teacher Prompt:
"What did we think before? What does the evidence show now? What rule or principle should we remember?"`;

    case "Integrate Values":
      return `Sample Result:
Values Integration:
${example.values}

Where to integrate:
During Making Meaning and reflection, not as a disconnected add-on.

Reflection Question:
How does your output show responsibility, care for users, or safe ICT practice?`;

    case "Design Assessment & AI-Responsive Evidence":
      return `Sample Result:
Assessment Evidence:
${example.evidence}

AI-Responsive / Authentic Evidence:
${example.aiEvidence}

Why it is stronger:
The learner must show process, testing, explanation, and improvement. The final answer alone is not enough.`;

    case "Provide Feedback, Remediation & Enrichment":
      return `Sample Result:
Feedback:
"Your output shows the required skill. Improve it by explaining one decision and checking one possible error."

Remediation:
Give a partially completed sample and a short checklist focused on ${example.misconception.toLowerCase()}

Enrichment:
Ask learners to improve usability, accessibility, or design quality beyond the minimum requirement.`;

    case "Write the Lesson Plan":
      return `Sample Result:
Lesson Plan Core:
Competency: ${example.competency}
Objective: Learners will complete evidence related to ${example.power.toLowerCase()}
Acquisition: ${example.acquisition}
Making Meaning: ${example.meaning}
Transfer: ${example.transfer}
Assessment: ${example.evidence}
Values/Safety: ${example.values}`;

    case "Teacher Reflection & Continuous Improvement":
      return `Sample Result:
Teacher Reflection:
1. Which evidence showed that learners met the competency?
2. Which misconception appeared most often? ${example.misconception}
3. Which part of the scaffolding needs more time?
4. What learner output should be used as next lesson evidence?
5. What will I revise before teaching this lesson again?`;

    default:
      return `Sample Result:
Competency: ${example.competency}
Activity: ${example.activity}
Output: ${example.evidence}
Planning focus: Use the competency, activity, and classroom context to create an aligned, practical TLE-ICT lesson.`;
  }
}

function renderWorkflow() {
  workflowGrid.innerHTML = handoutWorkflow.map((step, index) => {
    const sampleCards = step.samples
      .map((sample) => renderHandoutReference(sample, /Topic1-HTML/i.test(sample.title)
        ? "HTML Sample to Study"
        : /Topic2-CSS/i.test(sample.title)
          ? "CSS Sample to Study"
          : "Sample to Study"))
      .join("");
    const fillableCard = step.fillable
      ? renderHandoutReference(step.fillable, "Fillable / Template")
      : "";
    const materialCards = step.materials
      .map((material) => renderHandoutReference(material, "Supporting Material"))
      .join("");

    return `
      <article class="workflow-card">
        <div class="step-meta">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <p>Step ${index + 1} of ${handoutWorkflow.length}</p>
        </div>
        <span class="lesson-type-badge">${escapeHtml(step.lessonType)}</span>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.purpose)}</p>
        <strong>Output:</strong>
        <p>${escapeHtml(step.output)}</p>
        <details class="step-lesson" ${index === 0 ? "open" : ""}>
          <summary>Step lesson: ${escapeHtml(step.lessonType)}</summary>
          ${renderWorkflowLesson(step)}
        </details>
        <details class="step-practice" ${index === 0 ? "open" : ""}>
          <summary>Open the matched handouts</summary>
          <div class="practice-card compact">
            <h4>${escapeHtml(step.title)}</h4>
            <div class="handout-link-grid">
              ${sampleCards}
              ${fillableCard}
              ${materialCards}
            </div>
          </div>
        </details>
        <details class="professional-prompt">
          <summary>Professional AI prompt</summary>
          <pre><code>${escapeHtml(buildHandoutPrompt(step))}</code></pre>
          <button class="mini-btn copy-step" type="button" data-step="${index}">Copy Professional Prompt</button>
        </details>
      </article>
    `;
  }).join("");
}

function renderBow() {
  bowGrid.innerHTML = curriculumWeeks.map((item) => `
    <article class="bow-card">
      <div class="week-header">
        <span>Week ${item.week}</span>
        <h3>${item.cluster}</h3>
      </div>
      <h4>Learning Competency</h4>
      <ul>${item.competencies.map((competency) => `<li>${competency}</li>`).join("")}</ul>
      <h4>Suggested Activities</h4>
      <p>${item.activities.join(", ")}</p>
      <h4>Evidence of Learning</h4>
      <p>${item.evidence}</p>
      <h4>Planning Focus</h4>
      <p>${item.planningFocus}</p>
    </article>
  `).join("");
}

function renderResources() {
  resourceGrid.innerHTML = handoutResourceCards.map((item) => `
    <article class="resource-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <a class="btn secondary" ${linkAttributes(item)}>${item.download ? "Download" : "Open"}</a>
    </article>
  `).join("");
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  const selection = document.getSelection();
  const selectedRange = selection && selection.rangeCount > 0
    ? selection.getRangeAt(0)
    : null;

  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.width = "1px";
  textarea.style.height = "1px";
  textarea.style.opacity = "0";

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);

  if (selectedRange && selection) {
    selection.removeAllRanges();
    selection.addRange(selectedRange);
  }

  return copied;
}

function showCopyFeedback(button, copied) {
  if (!button) return;

  const originalLabel = button.dataset.originalLabel || button.textContent;
  button.dataset.originalLabel = originalLabel;
  button.textContent = copied ? "Copied" : "Copy Failed";
  button.disabled = true;

  window.clearTimeout(button.copyTimer);
  button.copyTimer = window.setTimeout(() => {
    button.textContent = originalLabel;
    button.disabled = false;
  }, 1600);
}

async function copyText(text, button) {
  let copied = false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    copied = copyTextFallback(text);
  }

  showCopyFeedback(button, copied);
}

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

workflowGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".copy-step");
  if (button) {
    const index = Number(button.dataset.step);
    copyText(buildHandoutPrompt(handoutWorkflow[index]), button);
  }
});

const sections = [...document.querySelectorAll("main section[id]")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach((section) => observer.observe(section));

renderDynamicCounts();
renderWorkflow();
renderBow();
renderResources();
