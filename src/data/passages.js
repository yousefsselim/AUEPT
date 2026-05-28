import { vocabularyIndex } from './vocabulary.js'

const categories = [
  {
    category: 'Science',
    field: 'scientific research',
    topics: [
      ['Urban Heat Islands and City Design', 'urban heat islands', 'satellite temperature maps and neighborhood tree surveys'],
      ['Coral Reefs as Cooperative Systems', 'coral reef resilience', 'bleaching records and water chemistry logs'],
      ['Volcanic Soils and Island Agriculture', 'volcanic soil fertility', 'mineral analysis and crop records'],
      ['Ocean Currents and Climate Regulation', 'thermohaline circulation', 'temperature profiles and drifting sensor arrays'],
      ['Microplastics in Freshwater Systems', 'microplastic pollution', 'water samples and sediment cores'],
      ['Desert Plants and Water Conservation', 'plant adaptation to aridity', 'root depth measurements and seasonal growth records'],
      ['Magnetic Navigation in Migratory Species', 'biological navigation', 'tracking devices and magnetic field experiments'],
      ['The Chemistry of Atmospheric Aerosols', 'atmospheric aerosols', 'air samples and climate models'],
      ['Soil Microbes and Crop Productivity', 'soil microbial communities', 'field trials and DNA sequencing'],
      ['Glaciers as Climate Archives', 'glacial ice records', 'ice cores and trapped gas analysis'],
    ],
  },
  {
    category: 'Technology',
    field: 'technology studies',
    topics: [
      ['Precision Agriculture and Drone Imaging', 'precision farming', 'multispectral images and yield maps'],
      ['Renewable Energy and Electric Grid Stability', 'grid integration of renewable power', 'load forecasts and grid frequency data'],
      ['Artificial Intelligence in Medical Diagnosis', 'AI-assisted diagnosis', 'diagnostic accuracy studies and workflow observations'],
      ['Robotics in Warehouse Logistics', 'robotic logistics systems', 'sensor logs and productivity reports'],
      ['Cybersecurity and Human Behavior', 'cybersecurity awareness', 'incident reports and user behavior experiments'],
      ['Satellite Internet and Rural Access', 'satellite broadband access', 'coverage maps and household surveys'],
      ['Blockchain Beyond Digital Currency', 'distributed ledgers', 'transaction records and governance case studies'],
      ['Smart Homes and Energy Demand', 'smart home automation', 'meter readings and occupant surveys'],
      ['3D Printing in Product Design', 'additive manufacturing', 'prototype testing and material analysis'],
      ['Virtual Reality in Professional Training', 'immersive simulation', 'performance scores and usability studies'],
    ],
  },
  {
    category: 'Education',
    field: 'education research',
    topics: [
      ['Public Libraries in the Digital Age', 'the changing role of public libraries', 'visitor surveys and internet access statistics'],
      ['Online Learning and Student Autonomy', 'self-regulated online learning', 'login data and student reflection journals'],
      ['Feedback Timing and Academic Improvement', 'formative feedback', 'assignment revisions and classroom observations'],
      ['Peer Tutoring in University Courses', 'peer-assisted learning', 'course grades and interview data'],
      ['Reading Strategies for Academic Texts', 'strategic reading', 'eye-tracking records and comprehension tests'],
      ['Assessment Design and Student Motivation', 'assessment literacy', 'rubric analysis and motivation surveys'],
      ['Multilingual Classrooms and Inclusion', 'inclusive language instruction', 'classroom recordings and achievement data'],
      ['Laboratory Learning in Science Courses', 'inquiry-based laboratories', 'lab notebooks and concept inventories'],
      ['Digital Portfolios and Reflection', 'student portfolio assessment', 'portfolio entries and advisor feedback'],
      ['Attendance Patterns and Learning Outcomes', 'academic engagement', 'attendance logs and performance data'],
    ],
  },
  {
    category: 'History',
    field: 'historical analysis',
    topics: [
      ['The Printing Press and Knowledge Networks', 'the spread of printed books', 'book prices and printer ledgers'],
      ['Ancient Trade Routes and Cultural Exchange', 'long-distance trade networks', 'ceramic fragments and inscriptions'],
      ['Canal Building and Economic Change', 'canal transportation', 'shipping records and city tax accounts'],
      ['Coffeehouses and Public Debate', 'early public discussion spaces', 'pamphlets and police reports'],
      ['The History of Urban Sanitation', 'public sanitation reform', 'municipal records and mortality tables'],
      ['Maps and Imperial Administration', 'cartographic knowledge', 'survey maps and administrative letters'],
      ['Railways and Regional Integration', 'railway expansion', 'timetables and trade statistics'],
      ['Archive Preservation After Conflict', 'document preservation', 'archive inventories and oral testimony'],
      ['Agricultural Revolutions and Rural Life', 'agricultural mechanization', 'farm accounts and census data'],
      ['Maritime Navigation Before GPS', 'pre-modern navigation', 'ship logs and instrument collections'],
    ],
  },
  {
    category: 'Psychology',
    field: 'cognitive psychology',
    topics: [
      ['Sleep and the Consolidation of Memory', 'memory consolidation during sleep', 'recall tests and monitored sleep cycles'],
      ['Bilingualism and Cognitive Flexibility', 'bilingual cognitive control', 'task-switching experiments and language observations'],
      ['Attention in Distracting Environments', 'selective attention', 'reaction-time tests and classroom observations'],
      ['The Psychology of Habit Formation', 'habit development', 'longitudinal diaries and behavioral tracking'],
      ['Stress and Decision Making', 'stress effects on judgment', 'hormone measures and decision tasks'],
      ['Motivation and Long-Term Goals', 'goal-directed behavior', 'survey data and performance records'],
      ['Visual Perception and Context', 'contextual perception', 'laboratory illusions and response data'],
      ['Working Memory in Problem Solving', 'working memory capacity', 'span tests and reasoning tasks'],
      ['Emotion Regulation in Adolescence', 'emotion regulation strategies', 'interviews and physiological measures'],
      ['Metacognition and Exam Preparation', 'metacognitive monitoring', 'study logs and prediction accuracy'],
    ],
  },
  {
    category: 'Health',
    field: 'public health',
    topics: [
      ['Nutrition Labels and Consumer Choices', 'nutrition literacy', 'shopping experiments and survey responses'],
      ['Air Quality and Respiratory Health', 'air pollution exposure', 'hospital records and pollution monitors'],
      ['Exercise as Preventive Medicine', 'physical activity and disease prevention', 'clinical trials and activity trackers'],
      ['Telemedicine in Rural Communities', 'remote medical consultation', 'patient surveys and clinic records'],
      ['Vaccine Communication and Public Trust', 'health communication', 'message experiments and vaccination data'],
      ['Hospital Design and Patient Recovery', 'healing environments', 'patient outcomes and building observations'],
      ['Antibiotic Resistance in Communities', 'antibiotic resistance', 'laboratory cultures and prescription records'],
      ['Mental Health on University Campuses', 'student mental health support', 'counseling data and wellness surveys'],
      ['Sleep Hygiene and Academic Performance', 'sleep hygiene', 'sleep diaries and grade records'],
      ['Food Deserts and Community Health', 'healthy food access', 'store maps and neighborhood health statistics'],
    ],
  },
  {
    category: 'Environment',
    field: 'environmental policy',
    topics: [
      ['Water Markets and Resource Allocation', 'market-based water allocation', 'water price data and legal transfer records'],
      ['Forest Restoration After Wildfire', 'post-fire restoration', 'tree surveys and soil measurements'],
      ['Wetlands and Flood Protection', 'wetland flood control', 'flood maps and vegetation surveys'],
      ['Plastic Reduction Policies', 'single-use plastic regulation', 'waste audits and consumer surveys'],
      ['Urban Parks and Public Health', 'urban green space', 'park use counts and health surveys'],
      ['Coastal Planning and Sea-Level Rise', 'coastal adaptation', 'elevation models and property records'],
      ['Environmental Justice in Industrial Zones', 'environmental justice', 'pollution monitors and demographic data'],
      ['Sustainable Fisheries Management', 'fishery regulation', 'catch reports and population models'],
      ['Recycling Systems and Consumer Behavior', 'recycling participation', 'bin audits and household surveys'],
      ['Drought Planning in Semi-Arid Cities', 'urban drought resilience', 'water-use records and climate projections'],
    ],
  },
  {
    category: 'Space',
    field: 'space science',
    topics: [
      ['Mars Rovers and Geological Evidence', 'planetary geology', 'rover images and mineral readings'],
      ['Exoplanets and the Search for Habitability', 'exoplanet habitability', 'transit data and atmospheric spectra'],
      ['Space Telescopes and Deep Time', 'astronomical observation', 'infrared images and redshift measurements'],
      ['The Moon as a Scientific Archive', 'lunar surface history', 'rock samples and crater counts'],
      ['Solar Storms and Communication Systems', 'space weather', 'satellite records and magnetic field data'],
      ['Asteroids and Planetary Defense', 'near-Earth asteroid monitoring', 'orbital calculations and telescope surveys'],
      ['Microgravity and Human Physiology', 'human adaptation to microgravity', 'medical scans and astronaut reports'],
      ['Private Spaceflight and Regulation', 'commercial space activity', 'launch records and policy documents'],
      ['Radio Astronomy and Invisible Signals', 'radio wave observation', 'antenna data and signal processing'],
      ['Space Debris and Orbital Sustainability', 'orbital debris management', 'tracking data and collision models'],
    ],
  },
  {
    category: 'Business',
    field: 'business studies',
    topics: [
      ['Supply Chains and Regional Disruption', 'supply chain resilience', 'shipping data and inventory reports'],
      ['Entrepreneurship in Emerging Markets', 'small business formation', 'loan records and founder interviews'],
      ['Behavioral Pricing in Online Retail', 'digital pricing strategy', 'purchase data and pricing experiments'],
      ['Corporate Sustainability Reporting', 'sustainability disclosure', 'annual reports and investor surveys'],
      ['Remote Work and Organizational Culture', 'distributed work culture', 'employee surveys and productivity data'],
      ['Microfinance and Household Investment', 'microfinance programs', 'loan repayment records and household surveys'],
      ['Brand Trust After Product Failure', 'consumer trust recovery', 'sales records and customer interviews'],
      ['Automation and Labor Markets', 'workplace automation', 'employment data and firm case studies'],
      ['Tourism Economies After Crisis', 'tourism recovery', 'visitor statistics and business revenue reports'],
      ['Data Analytics in Retail Forecasting', 'demand forecasting', 'sales histories and predictive models'],
    ],
  },
  {
    category: 'Social Media',
    field: 'media studies',
    topics: [
      ['Social Media Algorithms and News Exposure', 'algorithmic news feeds', 'platform logs and user surveys'],
      ['Influencer Marketing and Consumer Trust', 'influencer credibility', 'engagement metrics and purchase surveys'],
      ['Online Communities and Identity', 'digital identity formation', 'forum posts and interview data'],
      ['Misinformation During Emergencies', 'online misinformation', 'content analysis and sharing patterns'],
      ['Short Videos and Attention Patterns', 'short-form media consumption', 'screen-time records and recall tests'],
      ['Digital Activism and Public Campaigns', 'hashtag activism', 'network maps and campaign archives'],
      ['Privacy Norms Among Teenagers', 'youth privacy practices', 'profile audits and focus groups'],
      ['Social Comparison and Well-Being', 'online social comparison', 'mood surveys and platform-use diaries'],
      ['Content Moderation and Free Expression', 'platform governance', 'policy documents and moderation records'],
      ['Educational Creators and Informal Learning', 'learning through social platforms', 'viewing analytics and learner interviews'],
    ],
  },
]

const vocabularyWords = [
  'adaptation',
  'allocation',
  'anecdote',
  'autonomy',
  'bias',
  'cognitive',
  'constraint',
  'ecological',
  'equity',
  'evidence',
  'inference',
  'infrastructure',
  'interpretation',
  'literacy',
  'mechanism',
  'monitoring',
  'offset',
  'precision',
  'resilience',
  'threshold',
]

const difficultyCycle = ['Easy', 'Medium', 'Hard', 'Medium', 'Easy']

const prompts = [
  {
    id: 'main',
    text: ({ concept }) => `What is the main purpose of the passage about ${concept}?`,
    correct: ({ implication }) => `To explain how ${implication}.`,
    distractors: ({ concept }) => [
      `To argue that ${concept} has no academic importance.`,
      `To provide a fictional story about ${concept}.`,
      `To list dates without explaining their significance.`,
    ],
    explanation: 'The passage develops a central academic issue with evidence, explanation, and a qualified conclusion.',
  },
  {
    id: 'evidence',
    text: ({ concept }) => `Which evidence is mentioned as useful for studying ${concept}?`,
    correct: ({ evidence }) => evidence,
    distractors: () => [
      'Unverified social media comments',
      'A single personal memory',
      'Advertisements written for tourists',
    ],
    explanation: 'The correct answer names the systematic evidence identified in the passage.',
  },
  {
    id: 'process',
    text: () => 'According to the passage, why is the issue complex?',
    correct: ({ process }) => process,
    distractors: () => [
      'It can be explained by one simple cause in every case.',
      'Researchers have no way to observe any relevant pattern.',
      'It is unrelated to institutions, behavior, or environment.',
    ],
    explanation: 'The passage stresses interaction among causes rather than a single isolated factor.',
  },
  {
    id: 'response',
    text: () => 'Which response best matches the practical recommendation in the passage?',
    correct: ({ response }) => response,
    distractors: () => [
      'Avoid collecting data until every question is already settled',
      'Apply one universal policy without considering local conditions',
      'Ignore costs, fairness, and long-term consequences',
    ],
    explanation: 'The correct response turns research findings into a realistic practice or policy.',
  },
  {
    id: 'tension',
    text: () => 'What limitation or tension does the author emphasize?',
    correct: ({ tension }) => tension,
    distractors: () => [
      'There is complete agreement about the correct solution.',
      'The evidence proves that social context is irrelevant.',
      'The subject has no connection to real communities.',
    ],
    explanation: 'AUEPT and TOEFL passages often test recognition of qualifications and limitations.',
  },
  {
    id: 'tone',
    text: () => 'Which phrase best describes the authors tone?',
    correct: () => 'Analytical and balanced',
    distractors: () => ['Mocking and hostile', 'Casual and humorous', 'Confused and uncertain'],
    explanation: 'The passage presents claims carefully and acknowledges complexity.',
  },
  {
    id: 'inference',
    text: ({ concept }) => `What can be inferred about future work on ${concept}?`,
    correct: ({ implication }) => `It should recognize that ${implication}.`,
    distractors: () => [
      'It should reject evidence in favor of tradition.',
      'It will not require cooperation among different groups.',
      'It should focus only on short-term convenience.',
    ],
    explanation: 'The inference follows from the broader conclusion of the passage.',
  },
  {
    id: 'vocab',
    text: () => 'In the passage, the word "offset" is closest in meaning to:',
    correct: () => 'counterbalance',
    distractors: () => ['decorate', 'postpone', 'separate'],
    explanation: 'In academic contexts, offset means to balance or reduce an effect.',
  },
]

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const getExamType = (index) => (index % 2 === 0 ? 'TOEFL' : 'AUEPT')

const getMinutes = (difficulty) => {
  if (difficulty === 'Hard') return 22
  if (difficulty === 'Medium') return 19
  return 16
}

const makeTopic = ([title, concept, evidence], group, index) => {
  const difficulty = difficultyCycle[index % difficultyCycle.length]
  const settingByCategory = {
    Science: 'field stations, laboratories, and urban monitoring sites',
    Technology: 'workplaces, test facilities, and connected digital systems',
    Education: 'schools, universities, and online learning environments',
    History: 'archives, port cities, and historical communities',
    Psychology: 'laboratories, classrooms, and everyday decision settings',
    Health: 'clinics, neighborhoods, and public health agencies',
    Environment: 'watersheds, coastal regions, and city planning offices',
    Space: 'observatories, mission control rooms, and orbital research programs',
    Business: 'firms, markets, and regional economic networks',
    'Social Media': 'platform communities, news feeds, and digital campaigns',
  }
  const responseByDifficulty = {
    Easy: 'clear public guidance, regular monitoring, and practical classroom or community action',
    Medium: 'targeted policy, careful data interpretation, and cooperation among institutions',
    Hard: 'long-term modeling, ethical oversight, and adaptive strategies that can be revised as new evidence appears',
  }

  return {
    category: group.category,
    concept,
    difficulty,
    evidence,
    examType: getExamType(index),
    field: group.field,
    id: slugify(`${group.category}-${title}`),
    implication: `${concept} should be studied as a connection between evidence, social context, and long-term consequences`,
    minutes: getMinutes(difficulty),
    process: `${concept} develops through interacting causes, so small changes in behavior, technology, or environment can produce wider effects`,
    response: responseByDifficulty[difficulty],
    setting: settingByCategory[group.category],
    tension: 'the most efficient solution is not always the fairest or easiest one to implement',
    title,
  }
}

const baseTopics = categories.flatMap((group) =>
  group.topics.map((topic, index) => makeTopic(topic, group, index)),
)

const makeParagraphs = (topic, number) => [
  `${topic.field[0].toUpperCase()}${topic.field.slice(1)} has increasingly focused on ${topic.concept} because the issue connects academic knowledge with decisions made in real communities. In ${topic.setting}, researchers have found that the subject cannot be understood through a single observation or a simple cause. Instead, it requires attention to physical conditions, human behavior, and institutions that decide which problems receive priority.`,
  `A major body of evidence comes from ${topic.evidence}. These sources are valuable because they allow scholars to compare patterns across time and across locations. When a pattern appears repeatedly, researchers can move beyond anecdote and ask why it occurs. This movement from measurement to interpretation is central to AUEPT and TOEFL-style reading, where students must distinguish a claim from the evidence used to support it.`,
  `The key mechanism is that ${topic.process}. This process does not operate in isolation. It interacts with economic choices, public expectations, and environmental constraints. For that reason, the most persuasive studies avoid extreme conclusions. They explain how a process usually works while still recognizing that local circumstances may alter the outcome.`,
  `Practical responses have therefore centered on ${topic.response}. Such responses are useful because they translate research into action. However, the passage also stresses a continuing tension: ${topic.tension}. This limitation does not make the research weak. Rather, it shows why decisions based on evidence must still be adjusted for equity, cost, and long-term effects.`,
  `The broader lesson of Passage ${number} is that ${topic.implication}. Students should notice how the author develops a balanced argument: first introducing the issue, then presenting evidence, then explaining a process, and finally qualifying the conclusion. This structure is common in academic exams because it tests detail recognition, inference, vocabulary, and overall purpose.`,
]

const makeQuestions = (topic) =>
  prompts.map((prompt) => {
    const correctText = prompt.correct(topic)
    const options = [correctText, ...prompt.distractors(topic)].map((text, index) => ({
      id: `${prompt.id}-${index}`,
      text,
    }))

    return {
      correctOptionId: `${prompt.id}-0`,
      explanation: prompt.explanation,
      id: `${topic.id}-${prompt.id}`,
      options,
      prompt: prompt.text(topic),
    }
  })

const makeVocabulary = (index) =>
  vocabularyWords
    .slice(index % 10, (index % 10) + 6)
    .map((word) => vocabularyIndex[word])
    .filter(Boolean)

export const passages = baseTopics.map((topic, index) => {
  const passageNumber = index + 1
  const paragraphs = makeParagraphs(topic, passageNumber)

  return {
    ...topic,
    passageNumber,
    paragraphs,
    questions: makeQuestions(topic),
    summary: `Passage ${passageNumber}: a ${topic.difficulty.toLowerCase()} ${topic.examType} reading in ${topic.category.toLowerCase()} about ${topic.concept}.`,
    topic: topic.concept,
    vocabulary: makeVocabulary(index),
    wordCount: paragraphs.join(' ').split(/\s+/).length,
  }
})

export const passageCategories = categories.map((group) => group.category)
export const difficultyFilters = ['Easy', 'Medium', 'Hard']
