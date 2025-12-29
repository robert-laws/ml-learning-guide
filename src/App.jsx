import { useMemo, useState } from "react";

const concepts = [
  {
    id: "supervised",
    title: "Supervised Learning",
    summary: "Models learn from labeled examples to predict known targets.",
    points: [
      "Training data pairs inputs with correct outputs.",
      "Common tasks: classification and regression.",
      "Performance is measured on held-out data.",
    ],
    check: {
      question: "Which example best fits supervised learning?",
      options: [
        "Grouping customers by similarity",
        "Predicting house prices from past sales",
        "Summarizing text without labels",
      ],
      answer: 1,
      rationale: "House prices are labeled targets, which is the hallmark of supervised learning.",
    },
  },
  {
    id: "unsupervised",
    title: "Unsupervised Learning",
    summary: "Finds structure in data without labeled outcomes.",
    points: [
      "Learns patterns, clusters, or latent structure.",
      "Useful for segmentation and discovery.",
      "Evaluation is often more qualitative.",
    ],
    check: {
      question: "Unsupervised learning is best described as:",
      options: [
        "Predicting labels from examples",
        "Discovering patterns without labeled targets",
        "Optimizing a model with rewards",
      ],
      answer: 1,
      rationale: "Unsupervised methods do not use labeled target outputs.",
    },
  },
  {
    id: "classification",
    title: "Classification",
    summary: "Assigns inputs to discrete categories.",
    points: [
      "Outputs are labels like spam/not spam.",
      "Models estimate probabilities for each class.",
      "Accuracy and precision/recall are common metrics.",
    ],
    check: {
      question: "Which is a classification task?",
      options: [
        "Predicting tomorrow's temperature",
        "Detecting fraudulent transactions",
        "Estimating delivery time in minutes",
      ],
      answer: 1,
      rationale: "Fraud detection typically outputs a class: fraud or not fraud.",
    },
  },
  {
    id: "regression",
    title: "Regression",
    summary: "Predicts continuous numeric values.",
    points: [
      "Outputs are numbers like cost or time.",
      "Often evaluated with mean error metrics.",
      "Can still include confidence intervals.",
    ],
    check: {
      question: "Regression is most appropriate for:",
      options: [
        "Ranking movie genres",
        "Estimating battery life in hours",
        "Grouping articles by topic",
      ],
      answer: 1,
      rationale: "Battery life in hours is a continuous numeric output.",
    },
  },
  {
    id: "overfitting",
    title: "Overfitting",
    summary: "A model learns noise instead of general patterns.",
    points: [
      "Performs well on training data but poorly on new data.",
      "Often caused by overly complex models.",
      "Regularization and more data can help.",
    ],
    check: {
      question: "A sign of overfitting is:",
      options: [
        "High training accuracy, low test accuracy",
        "Low training accuracy, high test accuracy",
        "Stable performance across all datasets",
      ],
      answer: 0,
      rationale: "Overfitting appears as a gap between training and test performance.",
    },
  },
  {
    id: "features",
    title: "Features & Labels",
    summary: "Features are inputs; labels are the targets to predict.",
    points: [
      "Features describe the example (age, clicks, pixels).",
      "Labels are the outcomes you want to predict.",
      "Feature quality often matters more than model choice.",
    ],
    check: {
      question: "In a spam filter, the label is:",
      options: ["Email length", "Sender domain", "Spam or not spam"],
      answer: 2,
      rationale: "The label is the outcome the model predicts.",
    },
  },
];

const scenarios = [
  {
    id: "scenario-1",
    prompt:
      "A hospital wants to estimate patient wait times based on recent arrivals and staffing. Which ML approach fits?",
    options: ["Classification", "Regression", "Clustering"],
    answer: 1,
    rationale:
      "Wait time is a continuous value, so regression is a natural fit.",
  },
  {
    id: "scenario-2",
    prompt:
      "A streaming service wants to group users into viewing taste segments without predefined labels.",
    options: ["Clustering", "Regression", "Classification"],
    answer: 0,
    rationale:
      "Grouping by similarity without labels is a clustering task.",
  },
];

const quizQuestions = [
  {
    id: "q1",
    question: "Training data is used to:",
    options: [
      "Evaluate final performance",
      "Teach the model patterns",
      "Hide data from the model",
    ],
    answer: 1,
    rationale: "Training data is the learning material for the model.",
  },
  {
    id: "q2",
    question: "Validation data is primarily used to:",
    options: [
      "Tune model choices",
      "Label the dataset",
      "Replace the test set",
    ],
    answer: 0,
    rationale: "Validation data helps tune hyperparameters and model choices.",
  },
  {
    id: "q3",
    question: "A model that generalizes well should:",
    options: [
      "Perform similarly on training and test data",
      "Only memorize training data",
      "Ignore new data patterns",
    ],
    answer: 0,
    rationale: "Generalization means consistent performance on new data.",
  },
  {
    id: "q4",
    question: "Which is a good example of a feature?",
    options: ["Loan approved", "Number of late payments", "Customer churn"],
    answer: 1,
    rationale: "Features describe inputs; labels are outcomes like approval or churn.",
  },
  {
    id: "q5",
    question: "A confusion matrix is associated with:",
    options: ["Classification", "Regression", "Clustering"],
    answer: 0,
    rationale: "Confusion matrices summarize classification outcomes.",
  },
  {
    id: "q6",
    question: "Bias in ML most often refers to:",
    options: [
      "A model that never changes",
      "Systematic errors affecting certain groups",
      "Perfectly balanced data",
    ],
    answer: 1,
    rationale: "Bias refers to systematic errors that disadvantage groups.",
  },
];

const glossary = [
  {
    term: "Model",
    definition:
      "A mathematical representation that maps inputs to outputs based on learned patterns.",
    tags: ["model"],
  },
  {
    term: "Feature",
    definition: "An input variable used to make a prediction.",
    tags: ["data"],
  },
  {
    term: "Label",
    definition: "The outcome or target that the model learns to predict.",
    tags: ["data"],
  },
  {
    term: "Training",
    definition:
      "The process of fitting a model to data so it can learn patterns.",
    tags: ["process"],
  },
  {
    term: "Inference",
    definition: "Using a trained model to make predictions on new data.",
    tags: ["process"],
  },
  {
    term: "Overfitting",
    definition:
      "When a model learns noise in the training data and performs poorly on new data.",
    tags: ["risk"],
  },
  {
    term: "Bias",
    definition:
      "Systematic error that skews outcomes for certain groups or conditions.",
    tags: ["ethics"],
  },
  {
    term: "Evaluation Metric",
    definition:
      "A measure used to judge model quality, such as accuracy or mean error.",
    tags: ["process"],
  },
];

const totalProgressSteps =
  concepts.length + scenarios.length + quizQuestions.length;

export default function App() {
  const [openConceptId, setOpenConceptId] = useState(concepts[0].id);
  const [conceptAnswers, setConceptAnswers] = useState({});
  const [scenarioAnswers, setScenarioAnswers] = useState({});
  const [quizAnswers, setQuizAnswers] = useState({});
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [glossaryTag, setGlossaryTag] = useState("all");

  const completedConcepts = Object.keys(conceptAnswers).length;
  const completedScenarios = Object.keys(scenarioAnswers).length;
  const completedQuiz = Object.keys(quizAnswers).length;
  const progressCount =
    completedConcepts + completedScenarios + completedQuiz;
  const progressPercent = Math.round(
    (progressCount / totalProgressSteps) * 100
  );

  const tags = useMemo(() => {
    const unique = new Set();
    glossary.forEach((entry) => entry.tags.forEach((tag) => unique.add(tag)));
    return ["all", ...Array.from(unique)];
  }, []);

  const filteredGlossary = useMemo(() => {
    return glossary.filter((entry) => {
      const matchesTag = glossaryTag === "all" || entry.tags.includes(glossaryTag);
      const matchesQuery = entry.term
        .toLowerCase()
        .includes(glossaryQuery.toLowerCase());
      return matchesTag && matchesQuery;
    });
  }, [glossaryQuery, glossaryTag]);

  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="brand">ML Learning Guide</div>
          <div className="nav-links">
            <a href="#concepts">Concepts</a>
            <a href="#visuals">Visuals</a>
            <a href="#scenarios">Scenario Lab</a>
            <a href="#quiz">Knowledge Check</a>
            <a href="#glossary">Glossary</a>
          </div>
        </nav>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Friendly academic guide</p>
            <h1>Learn Machine Learning in context, then prove it.</h1>
            <p className="lead">
              A clear, student-first introduction to ML in AI. Short lessons, visual
              explainers, and instant feedback help you build real understanding.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="#concepts">
                Start learning
              </a>
              <a className="btn ghost" href="#quiz">
                Jump to quiz
              </a>
            </div>
            <div className="progress">
              <div className="progress-label">
                Progress: {progressPercent}% ({progressCount}/{totalProgressSteps})
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
          <div className="hero-card reveal">
            <h3>What you will do</h3>
            <ul>
              <li>Learn key terms in plain, precise language</li>
              <li>Practice with scenarios and instant feedback</li>
              <li>Build intuition for how ML decisions are made</li>
            </ul>
            <div className="callout">
              <strong>Myth:</strong> ML is magic.<br />
              <strong>Fact:</strong> ML is structured pattern discovery with measurable limits.
            </div>
          </div>
        </div>
      </header>

      <section className="section contrast" id="concepts">
        <div className="section-head">
          <div>
            <p className="eyebrow">Core Concepts</p>
            <h2>Micro-lessons with instant checks</h2>
          </div>
          <p className="section-lead">
            Open a card, skim the essentials, then answer a quick question to lock
            in understanding.
          </p>
        </div>
        <div className="concept-grid">
          {concepts.map((concept, index) => {
            const isOpen = openConceptId === concept.id;
            const selected = conceptAnswers[concept.id];
            return (
              <article
                key={concept.id}
                className={`concept-card ${isOpen ? "open" : ""} reveal`}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <header>
                  <button
                    type="button"
                    onClick={() => setOpenConceptId(concept.id)}
                  >
                    <h3>{concept.title}</h3>
                    <p>{concept.summary}</p>
                  </button>
                </header>
                {isOpen && (
                  <div className="concept-body">
                    <ul>
                      {concept.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <div className="check">
                      <p className="check-question">{concept.check.question}</p>
                      <div className="options">
                        {concept.check.options.map((option, optionIndex) => (
                          <button
                            key={option}
                            type="button"
                            className={`option ${
                              selected === optionIndex ? "selected" : ""
                            }`}
                            onClick={() =>
                              setConceptAnswers((prev) => ({
                                ...prev,
                                [concept.id]: optionIndex,
                              }))
                            }
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      {selected !== undefined && (
                        <p className="feedback">
                          {selected === concept.check.answer
                            ? "Correct. "
                            : "Not quite. "}
                          {concept.check.rationale}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" id="visuals">
        <div className="section-head">
          <div>
            <p className="eyebrow">Visual Explainers</p>
            <h2>See the mechanics</h2>
          </div>
          <p className="section-lead">
            These diagrams clarify what happens during training, inference, and
            model evaluation.
          </p>
        </div>
        <div className="visual-grid">
          <div className="visual-card reveal" style={{ animationDelay: "0.08s" }}>
            <h3>Training vs Inference</h3>
            <div className="diagram training">
              <div className="node">Data</div>
              <div className="arrow" />
              <div className="node">Model learns</div>
              <div className="arrow" />
              <div className="node">Predictions</div>
            </div>
            <p>
              Training adjusts model parameters. Inference applies the model to new
              inputs.
            </p>
          </div>
          <div className="visual-card reveal" style={{ animationDelay: "0.16s" }}>
            <h3>Features vs Labels</h3>
            <div className="diagram features">
              <div className="chip">Feature: age</div>
              <div className="chip">Feature: clicks</div>
              <div className="chip">Feature: time</div>
              <div className="chip emphasis">Label: purchase</div>
            </div>
            <p>
              Features describe the input, while labels represent the outcome you
              want to predict.
            </p>
          </div>
          <div className="visual-card reveal" style={{ animationDelay: "0.24s" }}>
            <h3>Overfitting</h3>
            <div className="diagram overfit">
              <div className="curve smooth" />
              <div className="curve jagged" />
            </div>
            <p>
              The jagged curve fits every training point but fails to generalize.
            </p>
          </div>
        </div>
      </section>

      <section className="section contrast" id="scenarios">
        <div className="section-head">
          <div>
            <p className="eyebrow">Scenario Lab</p>
            <h2>Apply your understanding</h2>
          </div>
          <p className="section-lead">
            Choose the best ML approach. Get immediate feedback and explanation.
          </p>
        </div>
        <div className="scenario-grid">
          {scenarios.map((scenario, index) => {
            const selection = scenarioAnswers[scenario.id];
            return (
              <article
                key={scenario.id}
                className="scenario-card reveal"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p>{scenario.prompt}</p>
                <div className="options">
                  {scenario.options.map((option, optionIndex) => (
                    <button
                      key={option}
                      type="button"
                      className={`option ${
                        selection === optionIndex ? "selected" : ""
                      }`}
                      onClick={() =>
                        setScenarioAnswers((prev) => ({
                          ...prev,
                          [scenario.id]: optionIndex,
                        }))
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {selection !== undefined && (
                  <p className="feedback">
                    {selection === scenario.answer ? "Correct. " : "Not quite. "}
                    {scenario.rationale}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="section" id="quiz">
        <div className="section-head">
          <div>
            <p className="eyebrow">Knowledge Check</p>
            <h2>Quick assessment</h2>
          </div>
          <p className="section-lead">
            Six short questions to confirm your understanding across the key
            concepts.
          </p>
        </div>
        <div className="quiz">
          {quizQuestions.map((question, index) => {
            const selection = quizAnswers[question.id];
            return (
              <div key={question.id} className="quiz-item reveal">
                <p className="check-question">
                  {index + 1}. {question.question}
                </p>
                <div className="options">
                  {question.options.map((option, optionIndex) => (
                    <button
                      key={option}
                      type="button"
                      className={`option ${
                        selection === optionIndex ? "selected" : ""
                      }`}
                      onClick={() =>
                        setQuizAnswers((prev) => ({
                          ...prev,
                          [question.id]: optionIndex,
                        }))
                      }
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {selection !== undefined && (
                  <p className="feedback">
                    {selection === question.answer
                      ? "Correct. "
                      : "Not quite. "}
                    {question.rationale}
                  </p>
                )}
              </div>
            );
          })}
          <div className="quiz-score">
            Score: {
              Object.keys(quizAnswers).filter(
                (key) => quizAnswers[key] ===
                  quizQuestions.find((q) => q.id === key).answer
              ).length
            }/{quizQuestions.length}
          </div>
        </div>
      </section>

      <section className="section contrast" id="glossary">
        <div className="section-head">
          <div>
            <p className="eyebrow">Glossary</p>
            <h2>Searchable definitions</h2>
          </div>
          <p className="section-lead">
            Filter by topic or search for a term to reinforce vocabulary.
          </p>
        </div>
        <div className="glossary-controls">
          <input
            type="text"
            placeholder="Search terms"
            value={glossaryQuery}
            onChange={(event) => setGlossaryQuery(event.target.value)}
          />
          <select
            value={glossaryTag}
            onChange={(event) => setGlossaryTag(event.target.value)}
          >
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
        <div className="glossary-grid">
          {filteredGlossary.map((entry) => (
            <article key={entry.term} className="glossary-card reveal">
              <h3>{entry.term}</h3>
              <p>{entry.definition}</p>
              <div className="tag-row">
                {entry.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <h3>Keep learning</h3>
          <p>
            Recommended next steps: explore practical ML projects, ethical AI
            discussions, and real-world case studies.
          </p>
        </div>
        <div className="footer-links">
          <a href="#concepts">Review concepts</a>
          <a href="#quiz">Retake quiz</a>
        </div>
      </footer>
    </div>
  );
}
